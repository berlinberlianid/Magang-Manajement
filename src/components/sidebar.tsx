"use client";

import Link from "next/link";

export default function Sidebar({ role }: { role: string | null }) {

  const menuSiswa = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/dashboard/dudi", label: "DUDI" },
    { href: "/dashboard/magang", label: "Magang" },
    { href: "/dashboard/logbook", label: "Logbook" },
  ];

  const menuGuru = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/dashboard/siswa", label: "Data Siswa" },
    { href: "/dashboard/penilaian", label: "Penilaian" },
    { href: "/dashboard/notifikasi", label: "Notifikasi" },
  ];

  const menuAdmin = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/dashboard/users", label: "Manajemen User" },
    { href: "/dashboard/dudi", label: "Kelola DUDI" },
    { href: "/dashboard/monitoring", label: "Monitoring" },
  ];

  // pilih menu sesuai role
  const menu =
    role === "Siswa"
      ? menuSiswa
      : role === "Guru" || role === "Pembimbing"
      ? menuGuru
      : role === "Admin"
      ? menuAdmin
      : [];

  return (
    <aside className="w-64 bg-white border-r shadow-md p-5">
      <h1 className="text-xl font-bold text-[#1CB3C8] mb-8 text-center">
        Panel {role}
      </h1>

      <nav className="flex flex-col gap-2">
        {menu.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="px-3 py-2 rounded-lg hover:bg-[#E8FAFD] hover:text-[#1CB3C8] transition font-medium"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
