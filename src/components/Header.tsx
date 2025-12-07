"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Bell } from "lucide-react";

export default function Header({
  role,
  userId,
}: {
  role: string | null;
  userId: string | null;
}) {
  const [notifList, setNotifList] = useState<any[]>([]);
  const [unread, setUnread] = useState(0);
  const [open, setOpen] = useState(false);

  /* =====================================================
        LOAD NOTIFIKASI (BISA DIPANGGIL BERULANG)
  ===================================================== */
  const loadNotif = async () => {
    if (!userId) return;

    const { data } = await supabase
      .from("notif_guru")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    const list = data || [];
    setNotifList(list);
    setUnread(list.filter((n) => n.status === "unread").length);
  };

  /* =====================================================
        REALTIME LISTENER — TIDAK BOLEH RETURN ASYNC
  ===================================================== */
  useEffect(() => {
    if (!userId) return;

    loadNotif();

    const channel = supabase
      .channel("notif-user-" + userId)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "notif_guru",
          filter: `user_id=eq.${userId}`,
        },
        () => loadNotif()
      )
      .subscribe();

    // ❗ FIX: Cleanup harus sinkron
    return () => {
      supabase.removeChannel(channel); // jangan pakai await
    };
  }, [userId]);

  /* =====================================================
        MARK AS READ
  ===================================================== */
  const markAsRead = async () => {
    if (!unread || !userId) return;

    await supabase
      .from("notif_guru")
      .update({ status: "read" })
      .eq("user_id", userId)
      .eq("status", "unread");

    loadNotif();
  };

  return (
    <header className="flex justify-between items-center bg-white p-4 shadow-sm border-b border-[#E5E7EB] relative">
      <h1 className="text-lg font-semibold text-[#1CB3C8]">
        SMK Negeri 2 Malang
      </h1>

      <div className="flex items-center gap-5">
        {/* Notifikasi hanya untuk GURU & PEMBIMBING */}
        {role === "Guru" || role === "Pembimbing" ? (
          <div className="relative">
            <button
              onClick={() => {
                setOpen(!open);
                markAsRead();
              }}
              className="relative"
            >
              <Bell className="w-6 h-6 text-gray-700" />

              {unread > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5">
                  {unread}
                </span>
              )}
            </button>

            {open && (
              <div className="absolute right-0 mt-3 w-72 bg-white shadow-lg rounded-lg border z-40">
                <h3 className="p-3 border-b font-semibold">Notifikasi</h3>

                <div className="max-h-64 overflow-y-auto">
                  {notifList.length === 0 ? (
                    <p className="p-3 text-sm text-gray-500">
                      Tidak ada notifikasi
                    </p>
                  ) : (
                    notifList.map((n: any) => (
                      <div
                        key={n.id}
                        className={`p-3 text-sm border-b hover:bg-gray-50 ${
                          n.status === "unread" ? "bg-blue-50" : ""
                        }`}
                      >
                        <p className="font-medium">{n.pesan}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(n.created_at).toLocaleString("id-ID")}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        ) : null}

        {/* User Info */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600">{role}</span>
          <div className="w-9 h-9 rounded-full bg-[#1CB3C8] text-white flex items-center justify-center font-semibold">
            {role === "Siswa" ? "SP" : "GR"}
          </div>
        </div>
      </div>
    </header>
  );
}
