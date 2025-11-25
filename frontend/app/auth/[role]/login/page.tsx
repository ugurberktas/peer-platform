"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { SMSVerificationDialog } from "@/components/sms-verification-dialog";
import { GraduationCap, User, Phone, Lock, UserCircle } from "lucide-react";
import Link from "next/link";

// Form Schema'ları
const loginSchema = z.object({
  phone: z.string().regex(/^05\d{9}$/, "Geçerli bir telefon numarası giriniz (05XX XXX XX XX)"),
  password: z.string().min(1, "Şifre gereklidir"),
});

const registerSchema = z.object({
  name: z.string().min(2, "Ad Soyad en az 2 karakter olmalıdır"),
  phone: z.string().regex(/^05\d{9}$/, "Geçerli bir telefon numarası giriniz (05XX XXX XX XX)"),
  password: z.string().min(6, "Şifre en az 6 karakter olmalıdır"),
});

type LoginFormData = z.infer<typeof loginSchema>;
type RegisterFormData = z.infer<typeof registerSchema>;

export default function LoginPage() {
  const params = useParams();
  const role = params.role as string;
  
  const isStudent = role === "student";
  const roleName = isStudent ? "Öğrenci" : "Mentör";
  const roleIcon = isStudent ? GraduationCap : User;
  const RoleIcon = roleIcon;
  
  // Öğrenci için mavi tema, Mentör için koyu gri tema
  const themeColors = isStudent
    ? {
        primary: "blue",
        bgGradient: "from-blue-50 via-slate-50 to-blue-50",
        cardBorder: "border-blue-200",
        buttonBg: "bg-blue-600 hover:bg-blue-700",
        iconBg: "bg-blue-100",
        iconColor: "text-blue-600",
      }
    : {
        primary: "slate",
        bgGradient: "from-slate-50 via-slate-100 to-slate-50",
        cardBorder: "border-slate-300",
        buttonBg: "bg-slate-700 hover:bg-slate-800",
        iconBg: "bg-slate-100",
        iconColor: "text-slate-700",
      };

  const [smsDialogOpen, setSmsDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("login");

  const loginForm = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      phone: "",
      password: "",
    },
  });

  const registerForm = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      phone: "",
      password: "",
    },
  });

  const handleLogin = (data: LoginFormData) => {
    // TODO: Backend entegrasyonu
    console.log("Login:", data);
  };

  const handleRegister = (data: RegisterFormData) => {
    // SMS doğrulama modal'ını aç
    setSmsDialogOpen(true);
  };

  return (
    <div className={`flex min-h-screen items-center justify-center bg-gradient-to-br ${themeColors.bgGradient} px-4 py-16`}>
      <Card className={`w-full max-w-md border-2 ${themeColors.cardBorder} shadow-xl`}>
        <CardHeader className="text-center space-y-4">
          <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${themeColors.iconBg}`}>
            <RoleIcon className={`h-8 w-8 ${themeColors.iconColor}`} />
          </div>
          <CardTitle className="text-3xl font-bold text-slate-900">
            {roleName} Girişi
          </CardTitle>
          <CardDescription className="text-base text-slate-600">
            Hesabına giriş yap veya yeni hesap oluştur
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Giriş Yap</TabsTrigger>
              <TabsTrigger value="register">Kayıt Ol</TabsTrigger>
            </TabsList>

            {/* Giriş Formu */}
            <TabsContent value="login" className="space-y-4 mt-6">
              <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="login-phone" className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    Telefon Numarası
                  </Label>
                  <Input
                    id="login-phone"
                    type="tel"
                    placeholder="05XX XXX XX XX"
                    {...loginForm.register("phone")}
                    className="h-11"
                  />
                  {loginForm.formState.errors.phone && (
                    <p className="text-sm text-red-600">
                      {loginForm.formState.errors.phone.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="login-password" className="flex items-center gap-2">
                    <Lock className="h-4 w-4" />
                    Şifre
                  </Label>
                  <Input
                    id="login-password"
                    type="password"
                    placeholder="Şifrenizi girin"
                    {...loginForm.register("password")}
                    className="h-11"
                  />
                  {loginForm.formState.errors.password && (
                    <p className="text-sm text-red-600">
                      {loginForm.formState.errors.password.message}
                    </p>
                  )}
                </div>
                <Button
                  type="submit"
                  className={`w-full ${themeColors.buttonBg} text-white`}
                  size="lg"
                >
                  Giriş Yap
                </Button>
              </form>
            </TabsContent>

            {/* Kayıt Formu */}
            <TabsContent value="register" className="space-y-4 mt-6">
              {!isStudent && (
                <div className="mb-4 rounded-lg border border-blue-200 bg-blue-50 p-4">
                  <p className="text-sm text-blue-800">
                    Mentör kaydı için lütfen{" "}
                    <Link href="/auth/mentor/register" className="font-semibold underline">
                      kayıt sayfasına
                    </Link>{" "}
                    gidin.
                  </p>
                </div>
              )}
              <form onSubmit={registerForm.handleSubmit(handleRegister)} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="register-name" className="flex items-center gap-2">
                    <UserCircle className="h-4 w-4" />
                    Ad Soyad
                  </Label>
                  <Input
                    id="register-name"
                    type="text"
                    placeholder="Adınız ve soyadınız"
                    {...registerForm.register("name")}
                    className="h-11"
                  />
                  {registerForm.formState.errors.name && (
                    <p className="text-sm text-red-600">
                      {registerForm.formState.errors.name.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="register-phone" className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    Telefon Numarası
                  </Label>
                  <Input
                    id="register-phone"
                    type="tel"
                    placeholder="05XX XXX XX XX"
                    {...registerForm.register("phone")}
                    className="h-11"
                  />
                  {registerForm.formState.errors.phone && (
                    <p className="text-sm text-red-600">
                      {registerForm.formState.errors.phone.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="register-password" className="flex items-center gap-2">
                    <Lock className="h-4 w-4" />
                    Şifre
                  </Label>
                  <Input
                    id="register-password"
                    type="password"
                    placeholder="Şifrenizi oluşturun"
                    {...registerForm.register("password")}
                    className="h-11"
                  />
                  {registerForm.formState.errors.password && (
                    <p className="text-sm text-red-600">
                      {registerForm.formState.errors.password.message}
                    </p>
                  )}
                </div>
                <Button
                  type="submit"
                  className={`w-full ${themeColors.buttonBg} text-white`}
                  size="lg"
                  disabled={!isStudent}
                >
                  Kayıt Ol
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* SMS Doğrulama Dialog */}
      <SMSVerificationDialog
        open={smsDialogOpen}
        onOpenChange={setSmsDialogOpen}
        phoneNumber={registerForm.watch("phone") || "05XX XXX XX XX"}
      />
    </div>
  );
}

