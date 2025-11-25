# PEER Platform

Eğitim teknolojisi platformu - Sınav yolculuğunda yalnız değilsin.

## 🏗️ Proje Yapısı

```
peer-platform/
├── frontend/          # Next.js 14 (App Router) + TypeScript + Tailwind CSS
├── backend/           # FastAPI + Python + SQLAlchemy
├── docker-compose.yml # Production Docker Compose
└── docker-compose.dev.yml # Development Docker Compose
```

## 🚀 Hızlı Başlangıç

### Gereksinimler

- Docker & Docker Compose
- Git

### Development Modunda Çalıştırma

1. **Projeyi klonlayın:**
   ```bash
   git clone <repo-url>
   cd peer-platform
   ```

2. **Environment değişkenlerini ayarlayın (opsiyonel):**
   ```bash
   # .env dosyası oluşturun (opsiyonel, varsayılan değerler kullanılacak)
   DB_USER=peer_user
   DB_PASSWORD=peer_password
   DB_NAME=peer_db
   ```

3. **Docker Compose ile servisleri başlatın:**
   ```bash
   docker-compose -f docker-compose.dev.yml up --build
   ```

4. **Servislere erişim:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Docs: http://localhost:8000/docs
   - Adminer (DB Admin): http://localhost:8080
     - Server: `db`
     - Username: `peer_user` (veya .env'deki değer)
     - Password: `peer_password` (veya .env'deki değer)
     - Database: `peer_db` (veya .env'deki değer)

### Production Modunda Çalıştırma

```bash
docker-compose up --build -d
```

## 📦 Servisler

### 1. PostgreSQL Database (db)
- Port: 5432
- Image: postgres:16-alpine
- Volume: postgres_data (veriler kalıcı)

### 2. Backend API (backend)
- Port: 8000
- Framework: FastAPI
- Auto-reload: Development modunda aktif

### 3. Frontend (frontend)
- Port: 3000
- Framework: Next.js 14
- Hot-reload: Development modunda aktif

### 4. Adminer (adminer)
- Port: 8080
- Veritabanı yönetim arayüzü

## 🛠️ Geliştirme

### Backend Geliştirme

```bash
# Backend klasörüne gidin
cd backend

# Python virtual environment oluşturun (opsiyonel)
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Bağımlılıkları yükleyin
pip install -r requirements.txt

# FastAPI'yi çalıştırın
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend Geliştirme

```bash
# Frontend klasörüne gidin
cd frontend

# Bağımlılıkları yükleyin
npm install

# Development server'ı başlatın
npm run dev
```

## 🗄️ Veritabanı Bağlantısı

Backend'den veritabanına bağlanmak için `database.py` dosyasındaki ayarlar kullanılır.

**Adminer ile Bağlanma:**
1. http://localhost:8080 adresine gidin
2. Server: `db`
3. Username: `peer_user`
4. Password: `peer_password`
5. Database: `peer_db`

## 📝 Docker Komutları

```bash
# Servisleri başlat
docker-compose -f docker-compose.dev.yml up

# Arka planda çalıştır
docker-compose -f docker-compose.dev.yml up -d

# Servisleri durdur
docker-compose -f docker-compose.dev.yml down

# Volume'ları da sil (veritabanı verileri silinir)
docker-compose -f docker-compose.dev.yml down -v

# Logları görüntüle
docker-compose -f docker-compose.dev.yml logs -f

# Belirli bir servisin loglarını görüntüle
docker-compose -f docker-compose.dev.yml logs -f backend

# Servisleri yeniden build et
docker-compose -f docker-compose.dev.yml up --build
```

## 🔧 Sorun Giderme

### Port zaten kullanılıyor hatası
```bash
# Kullanılan portu kontrol edin
lsof -i :3000  # Frontend
lsof -i :8000  # Backend
lsof -i :5432  # Database
lsof -i :8080  # Adminer

# Docker container'ları durdurun
docker-compose down
```

### Veritabanı bağlantı hatası
- Veritabanı servisinin çalıştığından emin olun: `docker-compose ps`
- Health check'i kontrol edin: `docker-compose logs db`

## 📚 API Dokümantasyonu

FastAPI otomatik olarak Swagger UI sağlar:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## 🎯 Sonraki Adımlar

- [ ] Authentication endpoints
- [ ] User management
- [ ] Mentor registration API
- [ ] Student registration API
- [ ] File upload endpoints
- [ ] SMS verification integration

