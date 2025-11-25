"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface SMSVerificationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  phoneNumber: string;
  onVerified?: () => void;
}

export function SMSVerificationDialog({
  open,
  onOpenChange,
  phoneNumber,
  onVerified,
}: SMSVerificationDialogProps) {
  const [code, setCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  const handleVerify = () => {
    if (code.length !== 6) {
      return;
    }

    setIsVerifying(true);
    
    // Mock verification - backend olmadığı için sadece alert gösteriyoruz
    setTimeout(() => {
      setIsVerifying(false);
      alert("Doğrulandı!");
      onOpenChange(false);
      setCode("");
      onVerified?.();
    }, 500);
  };

  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6);
    setCode(value);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-slate-900">
            Telefonunu Doğrula
          </DialogTitle>
          <DialogDescription className="text-slate-600">
            {phoneNumber} numaralı telefona gönderilen 6 haneli doğrulama kodunu gir
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <label htmlFor="verification-code" className="text-sm font-medium text-slate-700">
              Doğrulama Kodu
            </label>
            <Input
              id="verification-code"
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={code}
              onChange={handleCodeChange}
              placeholder="000000"
              className="text-center text-2xl font-mono tracking-widest h-14"
              autoFocus
            />
          </div>
          <Button
            onClick={handleVerify}
            disabled={code.length !== 6 || isVerifying}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            size="lg"
          >
            {isVerifying ? "Doğrulanıyor..." : "Doğrula"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

