"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SMSVerificationDialog } from "@/components/sms-verification-dialog";
import { FileUpload } from "@/components/file-upload";
import { Stepper } from "@/components/stepper";
import { User, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";

// Form Schema'ları
const step1Schema = z.object({
  name: z.string().min(2, "Ad Soyad en az 2 karakter olmalıdır"),
  phone: z.string().regex(/^05\d{9}$/, "Geçerli bir telefon numarası giriniz (05XX XXX XX XX)"),
  password: z.string().min(6, "Şifre en az 6 karakter olmalıdır"),
});

const step2Schema = z.object({
  university: z.string().min(1, "Üniversite seçiniz"),
  department: z.string().min(2, "Bölüm adı en az 2 karakter olmalıdır"),
  class: z.string().min(1, "Sınıf seçiniz"),
  yksRank: z.string().regex(/^\d+$/, "YKS sıralaması sadece sayı olmalıdır").optional().or(z.literal("")),
});

type Step1FormData = z.infer<typeof step1Schema>;
type Step2FormData = z.infer<typeof step2Schema>;

export default function MentorRegisterPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [smsDialogOpen, setSmsDialogOpen] = useState(false);
  const [formData, setFormData] = useState<{
    step1?: Step1FormData;
    step2?: Step2FormData;
    step3?: { file: File | null };
  }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const step1Form = useForm<Step1FormData>({
    resolver: zodResolver(step1Schema),
    defaultValues: {
      name: "",
      phone: "",
      password: "",
    },
  });

  const step2Form = useForm<Step2FormData>({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      university: "",
      department: "",
      class: "",
      yksRank: "",
    },
  });

  const handleStep1Submit = (data: Step1FormData) => {
    setFormData({ ...formData, step1: data });
    setSmsDialogOpen(true);
  };

  const handleSMSVerified = () => {
    setSmsDialogOpen(false);
    setCurrentStep(2);
  };

  const handleStep2Submit = (data: Step2FormData) => {
    setFormData({ ...formData, step2: data });
    setCurrentStep(3);
  };

  const handleFileSelect = (file: File | null) => {
    setFormData({ ...formData, step3: { file } });
  };

  const handleFinalSubmit = async () => {
    if (!formData.step3?.file) {
      alert("Lütfen belge yükleyiniz");
      return;
    }

    setIsSubmitting(true);
    // Simüle edilmiş API çağrısı
    setTimeout(() => {
      setIsSubmitting(false);
      setCurrentStep(4);
    }, 1500);
  };

  const stepLabels = ["Kimlik & SMS", "Akademik", "Belge"];

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-slate-100 to-slate-50 px-4 py-16">
      <Card className="w-full max-w-2xl border-2 border-slate-300 shadow-xl">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
            <User className="h-8 w-8 text-slate-700" />
          </div>
          <CardTitle className="text-3xl font-bold text-slate-900">
            Mentör Kayıt
          </CardTitle>
        </CardHeader>
        <CardContent>
          {currentStep < 4 && (
            <Stepper currentStep={currentStep} totalSteps={3} stepLabels={stepLabels} />
          )}

          <AnimatePresence mode="wait">
            {/* AŞAMA 1: Kimlik & SMS */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <form onSubmit={step1Form.handleSubmit(handleStep1Submit)} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Ad Soyad</Label>
                    <Input
                      id="name"
                      {...step1Form.register("name")}
                      placeholder="Adınız ve soyadınız"
                      className="h-11"
                    />
                    {step1Form.formState.errors.name && (
                      <p className="text-sm text-red-600">
                        {step1Form.formState.errors.name.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefon Numarası</Label>
                    <Input
                      id="phone"
                      {...step1Form.register("phone")}
                      placeholder="05XX XXX XX XX"
                      className="h-11"
                    />
                    {step1Form.formState.errors.phone && (
                      <p className="text-sm text-red-600">
                        {step1Form.formState.errors.phone.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Şifre</Label>
                    <Input
                      id="password"
                      type="password"
                      {...step1Form.register("password")}
                      placeholder="Şifrenizi oluşturun"
                      className="h-11"
                    />
                    {step1Form.formState.errors.password && (
                      <p className="text-sm text-red-600">
                        {step1Form.formState.errors.password.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-slate-700 hover:bg-slate-800 text-white"
                    size="lg"
                  >
                    Devam Et
                  </Button>
                </form>
              </motion.div>
            )}

            {/* AŞAMA 2: Akademik Bilgiler */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <form onSubmit={step2Form.handleSubmit(handleStep2Submit)} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="university">Üniversite</Label>
                    <Select
                      value={step2Form.watch("university")}
                      onValueChange={(value) => step2Form.setValue("university", value)}
                    >
                      <SelectTrigger id="university" className="h-11">
                        <SelectValue placeholder="Üniversite seçiniz" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bogazici">Boğaziçi Üniversitesi</SelectItem>
                        <SelectItem value="odtu">ODTÜ</SelectItem>
                        <SelectItem value="itu">İTÜ</SelectItem>
                        <SelectItem value="bilkent">Bilkent Üniversitesi</SelectItem>
                        <SelectItem value="koç">Koç Üniversitesi</SelectItem>
                        <SelectItem value="sabanci">Sabancı Üniversitesi</SelectItem>
                        <SelectItem value="other">Diğer</SelectItem>
                      </SelectContent>
                    </Select>
                    {step2Form.formState.errors.university && (
                      <p className="text-sm text-red-600">
                        {step2Form.formState.errors.university.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="department">Bölüm</Label>
                    <Input
                      id="department"
                      {...step2Form.register("department")}
                      placeholder="Bölüm adı"
                      className="h-11"
                    />
                    {step2Form.formState.errors.department && (
                      <p className="text-sm text-red-600">
                        {step2Form.formState.errors.department.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="class">Sınıf</Label>
                    <Select
                      value={step2Form.watch("class")}
                      onValueChange={(value) => step2Form.setValue("class", value)}
                    >
                      <SelectTrigger id="class" className="h-11">
                        <SelectValue placeholder="Sınıf seçiniz" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hazirlik">Hazırlık</SelectItem>
                        <SelectItem value="1">1. Sınıf</SelectItem>
                        <SelectItem value="2">2. Sınıf</SelectItem>
                        <SelectItem value="3">3. Sınıf</SelectItem>
                        <SelectItem value="4">4. Sınıf</SelectItem>
                        <SelectItem value="mezun">Mezun</SelectItem>
                      </SelectContent>
                    </Select>
                    {step2Form.formState.errors.class && (
                      <p className="text-sm text-red-600">
                        {step2Form.formState.errors.class.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="yksRank">YKS Sıralaması (Opsiyonel)</Label>
                    <Input
                      id="yksRank"
                      type="number"
                      {...step2Form.register("yksRank")}
                      placeholder="Örn: 1250"
                      className="h-11"
                    />
                    {step2Form.formState.errors.yksRank && (
                      <p className="text-sm text-red-600">
                        {step2Form.formState.errors.yksRank.message}
                      </p>
                    )}
                  </div>

                  <div className="flex gap-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setCurrentStep(1)}
                      className="flex-1"
                    >
                      Geri
                    </Button>
                    <Button
                      type="submit"
                      className="flex-1 bg-slate-700 hover:bg-slate-800 text-white"
                    >
                      Devam Et
                    </Button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* AŞAMA 3: Belge Yükleme */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="space-y-4">
                  <div>
                    <Label className="text-base font-semibold">
                      Öğrenci Belgesi / ÖSYM Sonuç Belgesi
                    </Label>
                    <p className="mt-1 text-sm text-slate-600">
                      Lütfen öğrenci belgenizi veya ÖSYM sonuç belgenizi yükleyin
                    </p>
                  </div>

                  <FileUpload
                    onFileSelect={handleFileSelect}
                    acceptedFileTypes=".pdf,.jpg,.jpeg,.png"
                    maxSizeMB={10}
                  />

                  <div className="flex gap-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setCurrentStep(2)}
                      className="flex-1"
                    >
                      Geri
                    </Button>
                    <Button
                      type="button"
                      onClick={handleFinalSubmit}
                      disabled={!formData.step3?.file || isSubmitting}
                      className="flex-1 bg-slate-700 hover:bg-slate-800 text-white"
                    >
                      {isSubmitting ? "Gönderiliyor..." : "Başvuruyu Tamamla"}
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SONUÇ EKRANI */}
            {currentStep === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-center py-8"
              >
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                  <CheckCircle2 className="h-12 w-12 text-green-600" />
                </div>
                <h2 className="mb-4 text-2xl font-bold text-slate-900">
                  Başvurunuz Alındı!
                </h2>
                <p className="mb-8 text-slate-600">
                  Ekibimiz belgelerinizi inceleyip 24 saat içinde onaylayacak.
                </p>
                <Button
                  onClick={() => router.push("/auth/mentor/login")}
                  className="bg-slate-700 hover:bg-slate-800 text-white"
                >
                  Giriş Sayfasına Dön
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>

      {/* SMS Doğrulama Dialog */}
      <SMSVerificationDialog
        open={smsDialogOpen}
        onOpenChange={setSmsDialogOpen}
        phoneNumber={formData.step1?.phone || "05XX XXX XX XX"}
        onVerified={handleSMSVerified}
      />
    </div>
  );
}

