FROM python:3.11-slim

# Geliştirme araçları ve PostgreSQL istemcisi için paketleri yükle
# psycopg2 (PostgreSQL sürücüsü) C kütüphanelerine ihtiyaç duyduğu için bu önemlidir.
RUN apt-get update && apt-get install -y \
    gcc \
    postgresql-client \
    && rm -rf /var/lib/apt/lists/*

# Çalışma dizinini ayarla
WORKDIR /app

# Gerekli Python bağımlılıklarını kopyala
COPY requirements.txt .

# requirements.txt'teki tüm paketleri yükle (MinIO dahil)
# --no-cache-dir ve zorunlu kurulum adımı.
# Bu, ImportError'ı çözecektir.
RUN pip install --no-cache-dir -r requirements.txt

# Uygulama dosyalarını kopyala
COPY . .

# Uvicorn için komut
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]