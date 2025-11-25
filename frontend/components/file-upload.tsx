"use client";

import { useCallback, useState } from "react";
import { Upload, X, File } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FileUploadProps {
  onFileSelect: (file: File | null) => void;
  acceptedFileTypes?: string;
  maxSizeMB?: number;
}

export function FileUpload({
  onFileSelect,
  acceptedFileTypes = ".pdf,.jpg,.jpeg,.png",
  maxSizeMB = 10,
}: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  const validateFile = (file: File): boolean => {
    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    
    if (file.size > maxSizeBytes) {
      setError(`Dosya boyutu ${maxSizeMB}MB'dan büyük olamaz.`);
      return false;
    }

    const fileExtension = "." + file.name.split(".").pop()?.toLowerCase();
    const acceptedTypes = acceptedFileTypes.split(",").map((t) => t.trim());
    
    if (!acceptedTypes.some((type) => fileExtension === type)) {
      setError("Geçersiz dosya formatı. PDF, JPG, JPEG veya PNG yükleyebilirsiniz.");
      return false;
    }

    setError(null);
    return true;
  };

  const handleFile = useCallback(
    (file: File) => {
      if (validateFile(file)) {
        setSelectedFile(file);
        onFileSelect(file);
      } else {
        onFileSelect(null);
      }
    },
    [onFileSelect, maxSizeMB, acceptedFileTypes]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const file = e.dataTransfer.files[0];
      if (file) {
        handleFile(file);
      }
    },
    [handleFile]
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        handleFile(file);
      }
    },
    [handleFile]
  );

  const handleRemove = useCallback(() => {
    setSelectedFile(null);
    setError(null);
    onFileSelect(null);
  }, [onFileSelect]);

  return (
    <div className="space-y-4">
      {!selectedFile ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={cn(
            "relative flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-12 transition-colors",
            isDragging
              ? "border-blue-500 bg-blue-50"
              : "border-slate-300 bg-slate-50 hover:border-slate-400"
          )}
        >
          <Upload className="mb-4 h-12 w-12 text-slate-400" />
          <p className="mb-2 text-lg font-medium text-slate-700">
            Dosyayı buraya sürükleyin
          </p>
          <p className="mb-4 text-sm text-slate-500">
            veya dosya seçmek için tıklayın
          </p>
          <input
            type="file"
            accept={acceptedFileTypes}
            onChange={handleFileInput}
            className="hidden"
            id="file-upload"
          />
          <label htmlFor="file-upload">
            <Button
              type="button"
              variant="outline"
              className="cursor-pointer"
              asChild
            >
              <span>Dosya Seç</span>
            </Button>
          </label>
          <p className="mt-4 text-xs text-slate-400">
            PDF, JPG, JPEG, PNG (Max {maxSizeMB}MB)
          </p>
        </div>
      ) : (
        <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center gap-3">
            <File className="h-8 w-8 text-blue-600" />
            <div>
              <p className="font-medium text-slate-900">{selectedFile.name}</p>
              <p className="text-sm text-slate-500">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleRemove}
            className="text-slate-500 hover:text-red-600"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
      )}

      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}

