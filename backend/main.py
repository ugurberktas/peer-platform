from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from api import api_router
from database import Base, engine
from models import MentorApplication, User  # noqa: F401

app = FastAPI(
    title="PEER Platform API",
    description="Eğitim teknolojisi platformu backend API",
    version="1.0.0"
)

# Veritabanı tablolarını oluştur
Base.metadata.create_all(bind=engine)

# CORS ayarları - Frontend ile iletişim için
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://frontend:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {
        "message": "PEER Platform API",
        "status": "running",
        "version": "1.0.0"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

app.include_router(api_router)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

