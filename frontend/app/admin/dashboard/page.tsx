"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { API_BASE_URL } from "@/lib/constants";

type MentorApplication = {
  id: number;
  user_id: number;
  full_name: string;
  university: string;
  department: string;
  status: string;
  email_address: string;
  phone_number: string;
};

export default function AdminDashboardPage() {
  const [applications, setApplications] = useState<MentorApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<number | null>(null);

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/admin/applications`);
      if (!response.ok) {
        throw new Error("Başvurular alınırken bir hata oluştu.");
      }
      const data = await response.json();
      setApplications(data);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Başvurular alınamadı.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleAction = async (applicationId: number, action: "approve" | "reject") => {
    setActionLoading(applicationId);
    try {
      const response = await fetch(
        `${API_BASE_URL}/admin/${action}/${applicationId}`,
        {
          method: "POST",
        }
      );

      const data = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(data?.detail ?? "İşlem sırasında bir hata oluştu.");
      }

      toast.success(
        action === "approve"
          ? "Başvuru onaylandı."
          : "Başvuru reddedildi."
      );
      await fetchApplications();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "İşlem gerçekleştirilemedi.";
      toast.error(message);
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-5xl space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="text-slate-600">
    Başvuru durumlarını buradan yönetebilirsiniz. (Geçici giriş, doğrulama eklenmedi.)
          </p>
        </div>

        <Card>
          <CardHeader className="flex items-center justify-between gap-4 sm:flex-row sm:items-center">
            <CardTitle>Mentör Başvuruları</CardTitle>
            <Button variant="outline" onClick={fetchApplications} disabled={loading}>
              Yenile
            </Button>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="py-10 text-center text-slate-500">Yükleniyor...</div>
            ) : applications.length === 0 ? (
              <div className="py-10 text-center text-slate-500">
                Bekleyen başvuru bulunmuyor.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 text-sm">
                  <thead className="bg-slate-100 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                    <tr>
                      <th className="px-4 py-3">İsim</th>
                      <th className="px-4 py-3">Üniversite</th>
                      <th className="px-4 py-3">E-Posta</th>
                      <th className="px-4 py-3">Durum</th>
                      <th className="px-4 py-3 text-right">İşlemler</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {applications.map((application) => (
                      <tr key={application.id}>
                        <td className="px-4 py-3 font-medium text-slate-900">
                          {application.full_name}
                          <p className="text-xs text-slate-500">
                            {application.phone_number}
                          </p>
                        </td>
                        <td className="px-4 py-3">
                          <p className="font-medium">{application.university}</p>
                          <p className="text-xs text-slate-500">
                            {application.department}
                          </p>
                        </td>
                        <td className="px-4 py-3">{application.email_address}</td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600">
                            {application.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
                            <Button
                              size="sm"
                              className="bg-green-600 hover:bg-green-700 text-white"
                              disabled={actionLoading === application.id}
                              onClick={() => handleAction(application.id, "approve")}
                            >
                              Onayla
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              disabled={actionLoading === application.id}
                              onClick={() => handleAction(application.id, "reject")}
                            >
                              Reddet
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


