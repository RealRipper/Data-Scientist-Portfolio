from fastapi import FastAPI, APIRouter, HTTPException, Request
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
from collections import defaultdict, deque
import time

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="Ankit Singh Portfolio API")
api_router = APIRouter(prefix="/api")

# ------------------------------
# Simple in-memory rate limiter
# ------------------------------
RATE_LIMIT_WINDOW_SECONDS = 60
RATE_LIMIT_MAX_REQUESTS = 5
_ip_hits: dict = defaultdict(deque)


def _rate_limit_check(ip: str) -> bool:
    now = time.time()
    window_start = now - RATE_LIMIT_WINDOW_SECONDS
    dq = _ip_hits[ip]
    while dq and dq[0] < window_start:
        dq.popleft()
    if len(dq) >= RATE_LIMIT_MAX_REQUESTS:
        return False
    dq.append(now)
    return True


# ------------------------------
# Models
# ------------------------------
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class ContactCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    message: str = Field(min_length=5, max_length=4000)
    # Honeypot — should remain empty. If filled by a bot we silently accept and drop.
    website: Optional[str] = Field(default="", max_length=200)


class ContactRecord(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    message: str
    ip: Optional[str] = None
    user_agent: Optional[str] = None
    is_spam: bool = False
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# ------------------------------
# Routes
# ------------------------------
@api_router.get("/")
async def root():
    return {"message": "Portfolio API up", "service": "ankit-portfolio"}


@api_router.get("/health")
async def health():
    return {"status": "ok", "timestamp": datetime.now(timezone.utc).isoformat()}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check.get('timestamp'), str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks


@api_router.post("/contact")
async def submit_contact(payload: ContactCreate, request: Request):
    ip = request.client.host if request.client else "unknown"

    # Honeypot — bots filling hidden field. Return success but flag as spam.
    is_spam = bool(payload.website and payload.website.strip())

    if not is_spam and not _rate_limit_check(ip):
        raise HTTPException(
            status_code=429,
            detail="Too many requests. Please try again in a minute.",
        )

    record = ContactRecord(
        name=payload.name.strip(),
        email=str(payload.email).strip().lower(),
        message=payload.message.strip(),
        ip=ip,
        user_agent=request.headers.get("user-agent", "")[:500],
        is_spam=is_spam,
    )
    doc = record.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.contact_submissions.insert_one(doc)

    logger.info(f"Contact form submission stored id={record.id} spam={is_spam}")

    # Email integration intentionally deferred — store-only mode.
    return {
        "success": True,
        "id": record.id,
        "message": "Thanks! Your message has been received. I'll get back to you soon.",
    }


@api_router.get("/contact/count")
async def contact_count():
    total = await db.contact_submissions.count_documents({"is_spam": False})
    return {"count": total}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
