"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Bell } from "lucide-react";

// Tipe notif
interface Notification {
  id: string;
  receiver_id: string;
  message: string;
  type: string;
  related_id?: string;
  is_read: boolean;
  created_at: string;
}

// FIX: userId boleh null
interface NotificationsProps {
  userId: string | null;
}

export default function Notifications({ userId }: NotificationsProps) {
  const [list, setList] = useState<Notification[]>([]);
  const [open, setOpen] = useState(false);

  // Ambil notifikasi awal
  const fetchNotifications = async () => {
    if (!userId) return; // cegah error

    const { data } = await supabase
      .from("notifications")
      .select("*")
      .eq("receiver_id", userId)
      .order("created_at", { ascending: false });

    setList(data || []);
  };

  // Realtime listener
useEffect(() => {
  if (!userId) return; // cegah error

  fetchNotifications();

  const channel = supabase
    .channel("notif-channel")
    .on(
      "postgres_changes",
      { event: "INSERT", schema: "public", table: "notifications" },
      (payload: { new: Notification }) => {
        if (payload.new.receiver_id === userId) {
          setList((prev) => [payload.new, ...prev]);
        }
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}, [userId]);

  const markAsRead = async (id: string) => {
    await supabase.from("notifications").update({ is_read: true }).eq("id", id);

    setList((prev) =>
      prev.map((n) => (n.id === id ? { ...n, is_read: true } : n))
    );
  };

  const handleApproval = async (pengajuanId: string | undefined, status: string) => {
    if (!pengajuanId) return;

    await supabase
      .from("pengajuan_magang")
      .update({ status })
      .eq("id", pengajuanId);
  };

  // Kalau userId null, jangan render notif
  if (!userId) return null;

  return (
    <div className="relative">
      <button className="relative" onClick={() => setOpen(!open)}>
        <Bell className="w-6 h-6 text-gray-700" />

        {list.filter((n) => !n.is_read).length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
            {list.filter((n) => !n.is_read).length}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-72 bg-white shadow-lg border rounded-lg z-50">
          <div className="p-3 border-b font-semibold">Notifikasi</div>

          {list.length === 0 ? (
            <p className="p-3 text-gray-500 text-sm">Belum ada notifikasi.</p>
          ) : (
            <div className="max-h-80 overflow-y-auto">
              {list.map((n) => (
                <div
                  key={n.id}
                  className={`p-3 border-b cursor-pointer hover:bg-gray-50 ${
                    !n.is_read ? "bg-blue-50" : ""
                  }`}
                  onClick={() => markAsRead(n.id)}
                >
                  <p className="text-sm font-medium">{n.message}</p>

                  {n.type === "pengajuan_magang" && (
                    <div className="flex gap-2 mt-2">
                      <button
                        className="px-3 py-1 bg-green-600 text-white text-xs rounded"
                        onClick={() => handleApproval(n.related_id, "diterima")}
                      >
                        Terima
                      </button>

                      <button
                        className="px-3 py-1 bg-red-600 text-white text-xs rounded"
                        onClick={() => handleApproval(n.related_id, "ditolak")}
                      >
                        Tolak
                      </button>
                    </div>
                  )}

                  <p className="text-[11px] text-gray-400 mt-1">
                    {new Date(n.created_at).toLocaleString("id-ID")}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
