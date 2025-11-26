import os
import io
import time
import uuid
from fastapi import APIRouter, UploadFile, File, HTTPException
from minio import Minio
from minio.error import S3Error

# Router'ı oluştur
router = APIRouter(prefix="/files", tags=["Files"])

# MinIO Bağlantı Bilgileri (docker-compose'dan çekiliyor)
# Docker içinden erişim için varsayılan: minio:9000
MINIO_ENDPOINT = os.getenv("MINIO_ENDPOINT", "minio:9000")
MINIO_ACCESS_KEY = os.getenv("MINIO_ACCESS_KEY", "minioadmin")
MINIO_SECRET_KEY = os.getenv("MINIO_SECRET_KEY", "miniopassword123")
MINIO_BUCKET_NAME = "mentor-documents" 

# MinIO Client'ı oluştur (Global değişken)
minio_client = None

def get_minio_client():
    """MinIO istemcisini döndürür veya yeniden bağlanmayı dener."""
    global minio_client
    if minio_client:
        return minio_client
    
    try:
        print(f"MinIO Bağlanıyor: {MINIO_ENDPOINT}")
        client = Minio(
            MINIO_ENDPOINT,
            access_key=MINIO_ACCESS_KEY,
            secret_key=MINIO_SECRET_KEY,
            secure=False # Geliştirme ortamında SSL yok
        )
        # Bağlantı testi: Bucket listesini almayı dene
        client.list_buckets()
        print("MinIO Bağlantısı Başarılı ve Doğrulandı.")
        minio_client = client
        return client
    except Exception as e:
        print(f"MinIO Bağlantı Hatası (Kritik): {e}")
        return None

@router.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    """Mentör belgelerini MinIO'ya yükler ve erişim URL'sini döndürür."""
    
    # Client'ı al (Yoksa bağlanmaya çalış)
    client = get_minio_client()
    
    if not client:
        raise HTTPException(status_code=500, detail="MinIO servisine bağlanılamadı. Lütfen sistem yöneticisine başvurun.")

    # Dosya adını oluştur (Zaman damgası + UUID)
    # Dosya uzantısını güvenli bir şekilde al
    filename = file.filename if file.filename else "unknown"
    file_extension = filename.split(".")[-1] if "." in filename else "dat"
    
    # Benzersiz dosya adı oluştur
    object_name = f"document-{int(time.time())}-{uuid.uuid4().hex[:8]}.{file_extension}"
    
    # Dosya içeriğini belleğe oku
    try:
        file_content = await file.read()
        file_size = len(file_content)
        file_data = io.BytesIO(file_content)
    except Exception as e:
        print(f"Dosya Okuma Hatası: {e}")
        raise HTTPException(status_code=400, detail="Yüklenen dosya okunamadı.")

    try:
        # 1. Kova (Bucket) kontrolü ve oluşturma
        if not client.bucket_exists(MINIO_BUCKET_NAME):
            client.make_bucket(MINIO_BUCKET_NAME)
            print(f"MinIO: '{MINIO_BUCKET_NAME}' kovası başarıyla oluşturuldu.")
        else:
            print(f"MinIO: '{MINIO_BUCKET_NAME}' kovası zaten mevcut.")

        # 2. Dosyayı yükle
        print(f"MinIO: '{object_name}' yükleniyor ({file_size} bytes)...")
        client.put_object(
            MINIO_BUCKET_NAME,
            object_name,
            file_data,
            file_size,
            content_type=file.content_type
        )
        print("MinIO: Yükleme başarılı.")

        # 3. Dosyanın URL'sini oluştur
        # Frontend (tarayıcı) erişimi için localhost:9000 kullanıyoruz.
        # Docker içindeki iletişim (minio:9000) tarayıcıda çalışmaz.
        # Bu URL, kullanıcının dosyaya tıklayıp indirmesini sağlar.
        minio_browser_url = "http://localhost:9000" 
        file_url = f"{minio_browser_url}/{MINIO_BUCKET_NAME}/{object_name}"
        
        return {"filename": file.filename, "url": file_url}

    except S3Error as e:
        print(f"MinIO S3 Hatası: {e}")
        raise HTTPException(status_code=500, detail=f"MinIO Hatası: {e.code}")
    except Exception as e:
        print(f"Genel Yükleme Hatası: {e}")
        raise HTTPException(status_code=500, detail=f"Beklenmeyen hata: {str(e)}")