from datetime import datetime, timedelta
from typing import Optional
from jose import JWTError, jwt
from passlib.context import CryptContext
import hashlib

SECRET_KEY = "supersecretkey_change_me_in_production"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Truncate passwords to bcrypt's 72-byte limit (UTF-8 aware)
MAX_BCRYPT_BYTES = 72

def _truncate_password_for_bcrypt(password: str) -> str:
    """
    Ensure the password does not exceed bcrypt's 72 byte limit.
    Uses SHA256 hashing for passwords longer than 72 bytes.
    """
    b = password.encode("utf-8")
    if len(b) <= MAX_BCRYPT_BYTES:
        return password
    # Hash long passwords with SHA256 to avoid bcrypt's 72-byte limit
    return hashlib.sha256(b).hexdigest()

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(_truncate_password_for_bcrypt(plain_password), hashed_password)

def get_password_hash(password):
    return pwd_context.hash(_truncate_password_for_bcrypt(password))

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt
