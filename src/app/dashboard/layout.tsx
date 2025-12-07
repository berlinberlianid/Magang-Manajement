"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import Link from "next/link";
import { Bell, Building2, UserCheck, BookOpen, Home, Menu } from "lucide-react";
import Notifications from "@/components/notifications";
import ProfileDropdown from "@/components/ProfileDropdown";
import { useRole } from "@/context/RoleContext";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user) {
        setUserId(data.session.user.id);
        supabase
          .from("users")
          .select("role")
          .eq("id", data.session.user.id)
          .single()
          .then((res) => {
            if (res.data?.role) setRole(res.data.role);
          });
      }
    });
  }, []);

  const menuItems = [
    { href: "/dashboard", label: "Dashboard", icon: <Home className="w-5 h-5" /> },
    { href: "/dashboard/dudi", label: "DUDI", icon: <Building2 className="w-5 h-5" /> },
    { href: "/dashboard/magang", label: "Magang", icon: <UserCheck className="w-5 h-5" /> },
    { href: "/dashboard/logbook", label: "Logbook", icon: <BookOpen className="w-5 h-5" /> },
    { href: "/dashboard/notifikasi", label: "Notifikasi", icon: <Bell className="w-5 h-5" /> },
  ];

  return (
    <div className="flex min-h-screen bg-[#F5F7FA]">

      {/* BACKDROP MOBILE */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed md:static inset-y-0 left-0 z-50
          w-64 bg-white border-r shadow-md
          flex flex-col
          transition-transform duration-300 ease-out
          ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <div className="py-5 px-7 border-b">
          <h1 className="text-xl font-bold text-[#16A3B8] tracking-wide">
            Magang Management
          </h1>
        </div>

        <nav className="flex flex-col gap-1 p-4 flex-1">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="
                flex items-center gap-3 py-2 px-4 rounded-lg 
                text-gray-700 hover:bg-[#E8FAFD] hover:text-[#16A3B8]
                transition
              "
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        
<ProfileDropdown 
  role={role ?? ""} 
  name={userId ?? ""}
/>

      </aside>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col">

        {/* HEADER */}
        <header
          className="
            sticky top-0 z-30
            h-16 w-full
            bg-white border-b shadow-sm
            flex items-center justify-between
            px-6
          "
        >
          {/* MOBILE HAMBURGER */}
          <button
            className="md:hidden p-1 rounded-lg bg-white border shadow-sm"
            onClick={() => setOpen(true)}
          >
            <Menu className="w-6 h-6 text-gray-700" />
          </button>

          {/* Title */}
          <h1 className="text-lg text-center font-semibold text-[#16A3B8]">
            SMK Negeri 2 Malang
          </h1>

          {/* Right Actions */}
         <div className="flex items-center gap-4">
  {role && userId && <Notifications userId={userId} />}

          </div>
        </header>

        {/* CONTENT */}
        <main className="pt-6 px-6">
          {children}
        </main>

      </div>
    </div>
  );
}
