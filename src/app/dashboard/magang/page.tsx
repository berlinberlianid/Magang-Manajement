"use client";

import { useEffect, useState } from "react";
import { useRole } from "@/context/RoleContext";
import { supabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { User, Building2, CalendarDays, Award } from "lucide-react";

interface Magang {
  id?: string;
  nis: string;
  nama: string;
  email?: string;
  no_hp?: string;
  kelas?: string;
  jurusan?: string;
  dudi?: string;
  lokasi?: string;
  periode_mulai?: string;
  periode_selesai?: string;
  status?: "Aktif" | "Pending" | "Selesai";
  nilai?: number;
}

export default function MagangPage() {
  const { role, setRole } = useRole(); // 🔹 pastikan context punya setRole
  const [data, setData] = useState<Magang[]>([]);
  const [open, setOpen] = useState(false);
  const [editData, setEditData] = useState<Magang | null>(null);

  // === Fetch Data dari Supabase ===
  const fetchMagang = async () => {
    const { data, error } = await supabase
      .from("magang")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) console.error("❌ Gagal fetch:", error.message);
    else setData(data || []);
  };

  useEffect(() => {
    fetchMagang();
  }, []);

  // === CRUD ACTIONS (Hanya untuk Guru) ===
  const handleDelete = async (id?: string) => {
    if (!id) return alert("❌ ID tidak ditemukan");
    if (!confirm("Yakin ingin menghapus data ini?")) return;

    const { error } = await supabase.from("magang").delete().eq("id", id);
    if (error) alert("❌ Gagal hapus data: " + error.message);
    else {
      alert("✅ Data berhasil dihapus");
      fetchMagang();
    }
  };

  const handleEdit = (item: Magang) => {
    setEditData(item);
    setOpen(true);
  };

  /* ==========================================================
     🧩 TOMBOL GANTI ROLE
  ========================================================== */
  return (
    <div className="p-8 space-y-6 bg-gray-50 min-h-screen">
      {/* 🔹 Tombol Ganti Role */}
      <div className="flex gap-2 mb-4">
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

      {/* 🔹 Render Sesuai Role */}
      {role === "Siswa" ? (
        <SiswaView data={data} />
      ) : (
        <GuruView
          data={data}
          open={open}
          setOpen={setOpen}
          editData={editData}
          setEditData={setEditData}
          fetchMagang={fetchMagang}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      )}
    </div>
  );
}

/* ==========================================================
   🧩 KOMPONEN SISWA
========================================================== */
function SiswaView({ data }: { data: Magang[] }) {
  const siswa = data[0]; // asumsi hanya 1 record per siswa

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-2">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-gray-900">
            Status Magang Saya
          </h1>
          <Badge variant="outline" className="bg-sky-100 text-sky-700 font-semibold">
            Siswa
          </Badge>
        </div>
        <p className="text-gray-500">
          Lihat informasi detail tempat dan status magang Anda
        </p>
      </div>

      {/* Jika belum ada data */}
      {!siswa ? (
        <Card className="shadow-md border rounded-2xl p-6 text-center text-gray-500">
          Belum ada data magang yang tercatat.
        </Card>
      ) : (
        <Card className="shadow-md border rounded-2xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg font-semibold">
              <User size={18} /> Data Magang
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-5 text-sm">
            <div className="grid md:grid-cols-2 gap-y-3">
              <div>
                <p className="text-gray-500">Nama Siswa</p>
                <p className="font-semibold">{siswa.nama}</p>
              </div>
              <div>
                <p className="text-gray-500">NIS</p>
                <p className="font-semibold">{siswa.nis}</p>
              </div>

              <div>
                <p className="text-gray-500">Kelas</p>
                <p className="font-semibold">{siswa.kelas}</p>
              </div>
              <div>
                <p className="text-gray-500">Jurusan</p>
                <p className="font-semibold">{siswa.jurusan}</p>
              </div>
            </div>

            <Separator />

            <div className="grid md:grid-cols-2 gap-y-3">
              <div>
                <p className="text-gray-500 flex items-center gap-1">
                  <Building2 size={16} /> Nama Perusahaan
                </p>
                <p className="font-semibold">{siswa.dudi}</p>
              </div>
              <div>
                <p className="text-gray-500">Alamat Perusahaan</p>
                <p className="font-semibold">{siswa.lokasi}</p>
              </div>
            </div>

            <Separator />

            <div className="grid md:grid-cols-2 gap-y-3">
              <div>
                <p className="text-gray-500 flex items-center gap-1">
                  <CalendarDays size={16} /> Periode Magang
                </p>
                <p className="font-semibold">
                  {siswa.periode_mulai
                    ? new Date(siswa.periode_mulai).toLocaleDateString()
                    : "-"}{" "}
                  s.d{" "}
                  {siswa.periode_selesai
                    ? new Date(siswa.periode_selesai).toLocaleDateString()
                    : "-"}
                </p>
              </div>
              <div>
                <p className="text-gray-500">Status</p>
                <Badge
                  className={`${
                    siswa.status === "Aktif"
                      ? "bg-green-100 text-green-700"
                      : siswa.status === "Selesai"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-yellow-100 text-yellow-700"
                  } font-medium`}
                >
                  {siswa.status}
                </Badge>
              </div>
            </div>

            <Separator />

            <div>
              <p className="text-gray-500 flex items-center gap-1">
                <Award size={16} /> Nilai Akhir
              </p>
              <p className="font-semibold text-lg">{siswa.nilai ?? "-"}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

/* ==========================================================
   🧩 KOMPONEN GURU
========================================================== */
function GuruView({
  data,
  open,
  setOpen,
  editData,
  setEditData,
  fetchMagang,
  handleEdit,
  handleDelete,
}: any) {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">🧾 Management Magang (Guru)</h2>

        <Button
          onClick={() => {
            setEditData(null);
            setOpen(true);
          }}
        >
          + Tambah Data
        </Button>
      </div>

      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-3 text-left">Siswa</th>
              <th className="p-3 text-left">Kelas & Jurusan</th>
              <th className="p-3 text-left">DUDI</th>
              <th className="p-3 text-center">Periode</th>
              <th className="p-3 text-center">Status</th>
              <th className="p-3 text-center">Nilai</th>
              <th className="p-3 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-10 text-gray-500">
                  Belum ada data magang
                </td>
              </tr>
            ) : (
              data.map((item: Magang) => (
                <tr key={item.id} className="border-t hover:bg-gray-50">
                  <td className="p-3">
                    <div className="font-medium">{item.nama}</div>
                    <div className="text-xs text-gray-600">NIS: {item.nis}</div>
                    <div className="text-xs text-gray-500">{item.email}</div>
                    <div className="text-xs text-gray-500">{item.no_hp}</div>
                  </td>
                  <td className="p-3">
                    {item.kelas}
                    <br />
                    <span className="text-xs text-gray-500">{item.jurusan}</span>
                  </td>
                  <td className="p-3">
                    <div className="font-medium">{item.dudi}</div>
                    <div className="text-xs text-gray-500">{item.lokasi}</div>
                  </td>
                  <td className="p-3 text-center text-xs">
                    {item.periode_mulai
                      ? new Date(item.periode_mulai).toLocaleDateString()
                      : "-"}{" "}
                    –{" "}
                    {item.periode_selesai
                      ? new Date(item.periode_selesai).toLocaleDateString()
                      : "-"}
                  </td>
                  <td className="p-3 text-center">
                    <Badge
                      className={`${
                        item.status === "Aktif"
                          ? "bg-green-500"
                          : item.status === "Selesai"
                          ? "bg--500"
                          : "bg-yellow-500"
                      } text-white`}
                    >
                      {item.status}
                    </Badge>
                  </td>
                  <td className="p-3 text-center font-semibold">
                    {item.nilai ?? "-"}
                  </td>
                  <td className="p-3 text-center">
                    <div className="flex justify-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEdit(item)}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDelete(item.id!)}
                      >
                        Hapus
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <MagangDialog
        open={open}
        onClose={() => setOpen(false)}
        onSuccess={fetchMagang}
        initialData={editData}
      />
    </div>
  );
}

/* ==========================================================
   🧩 KOMPONEN DIALOG
========================================================== */
function MagangDialog({ open, onClose, onSuccess, initialData }: any) {
  const [form, setForm] = useState<Magang>({
    nis: "",
    nama: "",
    email: "",
    no_hp: "",
    kelas: "",
    jurusan: "",
    dudi: "",
    lokasi: "",
    periode_mulai: "",
    periode_selesai: "",
    status: "Pending",
    nilai: 0,
  });

  useEffect(() => {
    if (initialData)
      setForm({ ...structuredClone(initialData), nilai: initialData.nilai ?? 0 });
    else
      setForm({
        nis: "",
        nama: "",
        email: "",
        no_hp: "",
        kelas: "",
        jurusan: "",
        dudi: "",
        lokasi: "",
        periode_mulai: "",
        periode_selesai: "",
        status: "Pending",
        nilai: 0,
      });
  }, [initialData]);

  const handleSave = async () => {
    if (!form.nama || !form.nis || !form.dudi)
      return alert("❌ Nama, NIS, dan DUDI wajib diisi!");

    const cleanData = {
      ...form,
      nilai: Number(form.nilai) || 0,
      periode_mulai: form.periode_mulai || null,
      periode_selesai: form.periode_selesai || null,
    };

    if (initialData?.id) {
      const { error } = await supabase
        .from("magang")
        .update(cleanData)
        .eq("id", initialData.id);
      if (error) alert("❌ Gagal update data: " + error.message);
      else alert("✅ Data berhasil diperbarui!");
    } else {
      const { error } = await supabase.from("magang").insert([cleanData]);
      if (error) alert("❌ Gagal menambah data: " + error.message);
      else alert("✅ Data berhasil ditambahkan!");
    }

    onSuccess();
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {initialData ? "Edit Data Magang" : "Tambah Data Magang"}
          </DialogTitle>
        </DialogHeader>

        <div className="grid gap-3 py-3">
          {[["NIS", "nis"], ["Nama", "nama"], ["Email", "email"], ["No. HP", "no_hp"],
            ["Kelas", "kelas"], ["Jurusan", "jurusan"], ["DUDI", "dudi"], ["Lokasi", "lokasi"]]
            .map(([label, key]) => (
              <div key={key}>
                <Label>{label}</Label>
                <Input
                  value={(form as any)[key] || ""}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                />
              </div>
            ))}

          <div className="flex gap-3">
            <div className="w-1/2">
              <Label>Mulai</Label>
              <Input
                type="date"
                value={form.periode_mulai || ""}
                onChange={(e) =>
                  setForm({ ...form, periode_mulai: e.target.value })
                }
              />
            </div>
            <div className="w-1/2">
              <Label>Selesai</Label>
              <Input
                type="date"
                value={form.periode_selesai || ""}
                onChange={(e) =>
                  setForm({ ...form, periode_selesai: e.target.value })
                }
              />
            </div>
          </div>

          <div>
            <Label>Status</Label>
            <select
              className="w-full border rounded-md p-2"
              value={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value as any })
              }
            >
              <option>Pending</option>
              <option>Aktif</option>
              <option>Selesai</option>
            </select>
          </div>

          <div>
            <Label>Nilai</Label>
            <Input
              type="number"
              value={form.nilai ?? 0}
              onChange={(e) =>
                setForm({ ...form, nilai: Number(e.target.value) || 0 })
              }
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Batal
          </Button>
          <Button onClick={handleSave}>
            {initialData ? "Simpan Perubahan" : "Tambah Data"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
