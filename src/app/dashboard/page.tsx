"use client";

import { useUser } from "@/context/UserContext";
import { useRole } from "@/context/RoleContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Skeleton } from "@/components/ui/skeleton";
import { Building2, UserCheck, BookOpen, Calculator } from "lucide-react";
import StatCard from "@/components/StatCard";
import ProgressItem from "@/components/ProgressItem";


/* =====================================================
   🔹 CARD SKELETON
===================================================== */
function StatSkeleton() {
  return (
    <div className="bg-white border rounded-xl shadow-sm p-4">
      <Skeleton className="w-24 h-4 mb-2" />
      <Skeleton className="w-16 h-6 mb-4" />
      <Skeleton className="w-10 h-10" />
    </div>
  );
}

/* =====================================================
   🔹 Progress Skeleton
===================================================== */
function ProgressSkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton className="w-32 h-4" />
      <Skeleton className="w-full h-2" />
    </div>
  );
}

/* =====================================================
   🔹 SIWA DASHBOARD
===================================================== */
function DashboardSiswa({ nama }: { nama: string }) {
  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border text-center">
      <h1 className="text-2xl md:text-3xl font-bold text-[#1E293B] mb-2">
        Selamat datang, {nama}!
      </h1>
      <p className="text-gray-600 text-sm md:text-base">
        Ini adalah sistem pelaporan magang siswa SMK Negeri 2 Malang.
      </p>
    </div>
  );
}

/* =====================================================
   🔹 GURU DASHBOARD
===================================================== */
function DashboardGuru() {
  const [dataMagang, setDataMagang] = useState<any[]>([]);
  const [dataDudi, setDataDudi] = useState<any[]>([]);
  const [dataLogbook, setDataLogbook] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);

      const [magang, dudi, logbook] = await Promise.all([
        supabase.from("magang").select("*"),
        supabase.from("dudi").select("id"),
        supabase.from("logbooks").select("id, tanggal"),
      ]);

      if (!magang.error) setDataMagang(magang.data || []);
      if (!dudi.error) setDataDudi(dudi.data || []);
      if (!logbook.error) setDataLogbook(logbook.data || []);

      setLoading(false);
    };
    load();
  }, []);

  if (loading) {
    return (
      <div className="space-y-8">
        <h1 className="text-3xl font-bold text-[#1E293B]">Dashboard Guru</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatSkeleton />
          <StatSkeleton />
          <StatSkeleton />
          <StatSkeleton />
        </div>

        <div className="bg-white p-6 rounded-xl border shadow-sm space-y-4">
          <ProgressSkeleton />
          <ProgressSkeleton />
        </div>
      </div>
    );
  }

  const totalSiswa = dataMagang.length;
  const totalDudi = dataDudi.length;
  const totalMagang = dataMagang.filter((m) => m.status === "Aktif").length;
  const today = new Date().toISOString().split("T")[0];
  const logToday = dataLogbook.filter((l) => l.tanggal === today).length;

  const progressMagang =
    totalSiswa > 0 ? Math.round((totalMagang / totalSiswa) * 100) : 0;

  const progressLog =
    totalMagang > 0 ? Math.round((logToday / totalMagang) * 100) : 0;

  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-3xl font-bold text-[#1E293B] mb-1">Dashboard Guru</h1>
        <p className="text-gray-600">Pantau progres magang siswa</p>
      </div>

      {/* SUMMARY */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Siswa" value={totalSiswa} icon={<Calculator className="w-6 h-6 text-cyan-600" />} />
        <StatCard title="DUDI Partner" value={totalDudi} icon={<Building2 className="w-6 h-6 text-cyan-600" />} />
        <StatCard title="Siswa Aktif" value={totalMagang} icon={<UserCheck className="w-6 h-6 text-cyan-600" />} />
        <StatCard title="Logbook Hari Ini" value={logToday} icon={<BookOpen className="w-6 h-6 text-cyan-600" />} />
      </div>

      <div className="bg-white p-6 rounded-xl border shadow-sm space-y-4">
        <ProgressItem label="Siswa Aktif Magang" value={progressMagang} />
        <ProgressItem label="Logbook Hari Ini" value={progressLog} />
      </div>
    </div>
  );
}

/* =====================================================
   🔹 PAGE WRAPPER
===================================================== */
export default function DashboardPage() {
  const { role, setRole } = useRole();
  const namaSiswa = "Berlianna Ramadhona";

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setRole(null);
  };

  return (
    <div className="p-4 md:p-6 bg-gray-50 min-h-screen">

      {/* ROLE BUTTONS */}
      <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
        <div className="flex gap-2">
          <button
            onClick={() => setRole("Siswa")}
            className={`px-4 py-2 rounded-lg border ${
              role === "Siswa"
                ? "bg-[#1CB3C8] text-white"
                : "bg-white text-gray-700 border-gray-300"
            }`}
          >
            👨‍🎓 Siswa
          </button>

          <button
            onClick={() => setRole("Guru")}
            className={`px-4 py-2 rounded-lg border ${
              role === "Guru"
                ? "bg-[#1CB3C8] text-white"
                : "bg-white text-gray-700 border-gray-300"
            }`}
          >
            👩‍🏫 Guru
          </button>
        </div>

        <button
          onClick={handleLogout}
          className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      {/* CONTENT */}
      {role === "Guru" ? (
        <DashboardGuru />
      ) : (
        <DashboardSiswa nama={namaSiswa} />
      )}
    </div>
  );
}
