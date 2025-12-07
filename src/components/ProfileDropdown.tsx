"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { LogOut, ChevronDown } from "lucide-react";

interface ProfileDropdownProps {
  role: string | null;
  name: string | null;
}

export default function ProfileDropdown({ role, name }: { role: string; name: string }) {
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/auth/login";
  };



  return (
    <div className="relative">
      {/* BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-3 px-3 py-2 bg-white border rounded-lg shadow-sm hover:bg-gray-100 transition"
      >

    
        {/* AVATAR */}
        <div className="w-10 h-10 rounded-full bg-[#16A3B8] text-white flex items-center justify-center font-semibold">
          {role === "Siswa"
            ? "SW"
            : role === "Guru"
            ? "GR"
            : "U"}
        </div>

        {/* NAME + ROLE */}
        <div className="text-left hidden sm:block">
          <p className="text-sm font-semibold">{name}</p>
          <p className="text-xs text-gray-500">{role}</p>
        </div>

        <ChevronDown className={`w-4 h-4 transition ${open ? "rotate-180" : ""}`} />
      </button>

      {/* DROPDOWN MENU */}
      {open && (
        <div
          className="
            absolute right-0 mt-2 w-48 bg-white border shadow-lg rounded-lg py-2 z-50
            animate-fadeIn
          "
        >
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 w-full text-sm"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
