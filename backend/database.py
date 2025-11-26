from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import os
from dotenv import load_dotenv

# .env dosyasını yükle
load_dotenv()

# Veritabanı bağlantı bilgileri
DB_HOST = os.getenv("DB_HOST", "db")
DB_PORT = os.getenv("DB_PORT", "5432")
DB_USER = os.getenv("DB_USER", "peer_user")
DB_PASSWORD = os.getenv("DB_PASSWORD", "peer_password")
DB_NAME = os.getenv("DB_NAME", "peer_user")

# SQLAlchemy database URL
DATABASE_URL = f"postgresql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"

# SQLAlchemy engine oluştur
engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True,  # Bağlantı sağlığını kontrol et
    pool_size=10,
    max_overflow=20
)

# SessionLocal sınıfı
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base class for models
Base = declarative_base()

# Dependency: Veritabanı session'ı al
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

