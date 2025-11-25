"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { User, GraduationCap } from "lucide-react";

export default function SelectRolePage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 px-4 py-16">
      <div className="w-full max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-slate-900 sm:text-5xl">
            Hangi Rolde Devam Etmek İstersin?
          </h1>
          <p className="text-lg text-slate-600">
            Öğrenci veya Mentör olarak giriş yapabilirsin
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2">
          {/* Öğrenci Kartı */}
          <Link href="/auth/student/login" className="group">
            <Card className="h-full cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-105 border-2 hover:border-blue-500">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 group-hover:bg-blue-200 transition-colors">
                  <GraduationCap className="h-10 w-10 text-blue-600" />
                </div>
                <CardTitle className="text-2xl font-bold text-slate-900">
                  Öğrenci Girişi
                </CardTitle>
                <CardDescription className="text-base text-slate-600 mt-2">
                  Sınav hazırlık sürecinde destek almak için giriş yap
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-sm text-slate-500">
                  Mentörlerden yardım al, sorularını çöz
                </p>
              </CardContent>
            </Card>
          </Link>

          {/* Mentör Kartı */}
          <Link href="/auth/mentor/login" className="group">
            <Card className="h-full cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-105 border-2 hover:border-slate-700">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 group-hover:bg-slate-200 transition-colors">
                  <User className="h-10 w-10 text-slate-700" />
                </div>
                <CardTitle className="text-2xl font-bold text-slate-900">
                  Mentör Girişi
                </CardTitle>
                <CardDescription className="text-base text-slate-600 mt-2">
                  Öğrencilere rehberlik etmek için giriş yap
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-sm text-slate-500">
                  Öğrencilere destek ol, bilgini paylaş
                </p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}

