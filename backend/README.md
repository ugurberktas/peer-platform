# PEER Backend API

FastAPI tabanlı backend servisi.

## Kurulum

### Docker ile (Önerilen)

```bash
# Ana dizinden
docker-compose -f docker-compose.dev.yml up backend
```

### Manuel Kurulum

```bash
# Virtual environment oluştur
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Bağımlılıkları yükle
pip install -r requirements.txt

# Uygulamayı çalıştır
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## API Endpoints

- `GET /` - API bilgisi
- `GET /health` - Health check
- `GET /docs` - Swagger UI dokümantasyonu
- `GET /redoc` - ReDoc dokümantasyonu

## Veritabanı

SQLAlchemy ORM kullanılıyor. Veritabanı bağlantı ayarları `database.py` dosyasında.

## Geliştirme

1. Yeni modeller `models/` klasörüne eklenir
2. API endpoint'leri `main.py` veya ayrı router dosyalarında tanımlanır
3. Veritabanı migration'ları için Alembic kullanılabilir (ileride)

