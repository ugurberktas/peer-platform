import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GraduationCap } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <main className="flex flex-col items-center justify-center px-4 py-16 text-center">
        <div className="mb-8 flex items-center justify-center">
          <div className="rounded-full bg-blue-600 p-4 shadow-lg">
            <GraduationCap className="h-12 w-12 text-white" />
          </div>
        </div>
        <h1 className="mb-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
          PEER
        </h1>
        <p className="mb-12 max-w-2xl text-xl text-slate-700 sm:text-2xl">
          Sınav Yolculuğunda Yalnız Değilsin
        </p>
        <Link href="/select-role">
          <Button 
            size="lg" 
            className="bg-blue-600 px-8 py-6 text-lg font-semibold text-white shadow-lg transition-all hover:bg-blue-700 hover:shadow-xl"
          >
            Başla
          </Button>
        </Link>
      </main>
    </div>
  );
}
