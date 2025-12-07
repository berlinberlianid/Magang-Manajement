"use client";

import { useEffect, useState } from "react";
import { useRole } from "@/context/RoleContext";
import { supabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Building2,
  Mail,
  Phone,
  User2,
  MapPin,
  Users,
  Calculator,
  Plus,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

/* ==========================================================
   🧱 Type Data
========================================================== */
interface Dudi {
  id?: string;
  nama_perusahaan: string;
  alamat: string;
  telepon: string;
  email: string;
  penanggung_jawab: string;
  status: "Aktif" | "Nonaktif";
  created_at?: string;
}

interface Magang {
  id: string;
  siswa_id: string;
  dudi_id: string;
  status: string;
}

// ✅ FIX 1: Tambahkan interface untuk form magang
interface MagangFormData {
  tanggal_mulai: string;
  tanggal_selesai: string;
  pembimbing_id: string;
}

/* ==========================================================
   🌐 Root Component
========================================================== */
export default function DudiPage() {
  const { role, setRole } = useRole();

  return (
    <div className="p-6 bg-gray-50 min-h-screen">

      <div className="flex gap-2 mb-6">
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

      {role === "Guru" ? <DudiGuruView /> : <DudiSiswaView />}
    </div>
  );
}

/* ==========================================================
   👩‍🏫 VIEW GURU
========================================================== */
function DudiGuruView() {
  const [dataDudi, setDataDudi] = useState<Dudi[]>([]);
  const [dataMagang, setDataMagang] = useState<Magang[]>([]);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [editData, setEditData] = useState<Dudi | null>(null);

  const fetchData = async () => {
    const [resDudi, resMagang] = await Promise.all([
      supabase.from("dudi").select("*").order("created_at", { ascending: false }),
      supabase.from("magang").select("*"),
    ]);
    if (!resDudi.error) setDataDudi(resDudi.data || []);
    if (!resMagang.error) setDataMagang(resMagang.data || []);
  };

  useEffect(() => { fetchData(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Yakin ingin menghapus data ini?")) return;
    const { error } = await supabase.from("dudi").delete().eq("id", id);
    if (!error) {
      alert("Data berhasil dihapus!");
      fetchData();
    }
  };

  const totalDudi = dataDudi.length;
  const totalSiswaMagang = dataMagang.length;
  const rataSiswa =
    totalDudi > 0 ? Math.round(totalSiswaMagang / totalDudi) : 0;

  const filtered = dataDudi.filter(
    (d) =>
      d.nama_perusahaan.toLowerCase().includes(search.toLowerCase()) ||
      d.alamat.toLowerCase().includes(search.toLowerCase()) ||
      d.penanggung_jawab.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-800">Manajemen DUDI</h1>
      <p className="text-gray-600">Kelola data perusahaan mitra</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Total DUDI"
          value={totalDudi.toString()}
          subtitle="Perusahaan mitra"
          icon={<Building2 className="w-6 h-6 text-cyan-600" />}
        />
        <StatCard
          title="Total Siswa Magang"
          value={totalSiswaMagang.toString()}
          subtitle="Siswa aktif"
          icon={<Users className="w-6 h-6 text-cyan-600" />}
        />
        <StatCard
          title="Rata-rata Siswa per DUDI"
          value={rataSiswa.toString()}
          subtitle="Rata-rata"
          icon={<Calculator className="w-6 h-6 text-cyan-600" />}
        />
      </div>

      <div className="bg-white border rounded-xl shadow-sm p-6">

        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Daftar DUDI</h2>
          <Button
            onClick={() => { setEditData(null); setOpen(true); }}>
            <Plus className="w-4 h-4 mr-1" /> Tambah DUDI
          </Button>
        </div>

        <Input
          placeholder="Cari perusahaan, alamat..."
          className="mb-4 max-w-lg"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="py-3 px-4 border-b">Nama Perusahaan</th>
                <th className="py-3 px-4 border-b">Alamat</th>
                <th className="py-3 px-4 border-b">Kontak</th>
                <th className="py-3 px-4 border-b">PJ</th>
                <th className="py-3 px-4 border-b">Status</th>
                <th className="py-3 px-4 border-b text-center">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((d) => (
                <tr key={d.id} className="border-b">
                  <td className="py-3 px-4 font-medium">{d.nama_perusahaan}</td>
                  <td className="py-3 px-4">{d.alamat}</td>

                  <td className="py-3 px-4 text-sm">
                    <div className="flex flex-col">
                      <span><Phone className="inline w-4 h-4" /> {d.telepon}</span>
                      <span><Mail className="inline w-4 h-4" /> {d.email}</span>
                    </div>
                  </td>

                  <td className="py-3 px-4">{d.penanggung_jawab}</td>

                  <td className="py-3 px-4">
                    <Badge className={d.status === "Aktif"
                      ? "bg-green-500 text-white"
                      : "bg-gray-400 text-white"
                    }>
                      {d.status}
                    </Badge>
                  </td>

                  <td className="py-3 px-4 text-center">
                    <div className="flex justify-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => { setEditData(d); setOpen(true); }}>
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDelete(d.id!)}
                      >
                        Hapus
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}

            </tbody>
          </table>
        </div>
      </div>

      <DudiDialog
        open={open}
        onClose={() => setOpen(false)}
        onSuccess={fetchData}
        initialData={editData}
      />
    </div>
  );
}

/* ==========================================================
   🎓 VIEW SISWA
========================================================== */
function DudiSiswaView() {
  const [data, setData] = useState<Dudi[]>([]);
  const [magangList, setMagangList] = useState<Magang[]>([]);
  const siswaId = "123";

  // state dialog
  const [openForm, setOpenForm] = useState(false);
  const [selectedDudi, setSelectedDudi] = useState<Dudi | null>(null);

  useEffect(() => {
    const fetch = async () => {
      const [resDudi, resMagang] = await Promise.all([
        supabase.from("dudi").select("*"),
        supabase.from("magang").select("*").eq("siswa_id", siswaId),
      ]);

      if (!resDudi.error) setData(resDudi.data || []);
      if (!resMagang.error) setMagangList(resMagang.data || []);
    };
    fetch();
  }, []);

  // ✅ FIX 2: Tambahkan type untuk parameter form
  const handleSubmitMagang = async (form: MagangFormData) => {
    if (!selectedDudi) return;

    const { data: inserted, error } = await supabase
      .from("magang")
      .insert([
        {
          siswa_id: siswaId,
          dudi_id: selectedDudi.id,
          tanggal_mulai: form.tanggal_mulai,
          tanggal_selesai: form.tanggal_selesai,
          pembimbing_id: form.pembimbing_id,
          status: "Menunggu",
        },
      ])
      .select()
      .single();

    if (error) return alert(error.message);

    await supabase.from("notif_guru").insert([
      {
        guru_id: form.pembimbing_id,
        siswa_id: siswaId,
        dudi_id: selectedDudi.id,
        magang_id: inserted.id,
        // ✅ FIX 3: Gunakan nama_perusahaan bukan 'nama'
        pesan: `Siswa mengajukan magang ke ${selectedDudi.nama_perusahaan}`,
        status: "unread",
      },
    ]);

    alert("Pengajuan terkirim, menunggu konfirmasi guru");
    setOpenForm(false);
  };

  /* --------------- ⬇️ TAMPATKAN DIALOG DI SINI SEBELUM RETURN --------------- */
  return (
    <div>
      <MagangDialog
        open={openForm}
        onClose={() => setOpenForm(false)}
        onSubmit={handleSubmitMagang}
        dudi={selectedDudi}
      />

      <h2 className="text-2xl font-semibold mb-4">
        🏢 Dunia Usaha & Industri
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {data.map((item) => {
          const sudahDaftar = magangList.some((m) => m.dudi_id === item.id);

          return (
            <div
              key={item.id}
              className="bg-white border rounded-xl shadow-sm hover:shadow-md p-5 flex flex-col"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-cyan-100 p-3 rounded-lg">
                    <Building2 className="w-6 h-6 text-cyan-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-gray-800">
                      {item.nama_perusahaan}
                    </h3>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                      <MapPin className="w-4 h-4" /> {item.alamat}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-2">
                  PIC: <b>{item.penanggung_jawab}</b>
                </p>

                <Badge
                  className={
                    item.status === "Aktif"
                      ? "bg-green-500 text-white"
                      : "bg-gray-400 text-white"
                  }
                >
                  {item.status}
                </Badge>
              </div>

              <div className="mt-4">
                {sudahDaftar ? (
                  <Button disabled className="w-full bg-gray-500 text-white">
                    Sudah Mendaftar
                  </Button>
                ) : (
                  <Button
                    className="w-full bg-cyan-600 hover:bg-cyan-700"
                    onClick={() => {
                      setSelectedDudi(item);
                      setOpenForm(true);
                    }}
                  >
                    Daftar Sekarang
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ==========================================================
   📊 StatCard Component
========================================================== */
function StatCard({
  title,
  value,
  subtitle,
  icon,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-white border rounded-xl shadow-sm p-5 flex items-center gap-3">
      <div className="bg-cyan-100 p-3 rounded-lg">{icon}</div>
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
        <p className="text-xs text-gray-400">{subtitle}</p>
      </div>
    </div>
  );
}

/* ==========================================================
   🧩 Dialog Tambah/Edit DUDI
========================================================== */
function DudiDialog({
  open,
  onClose,
  onSuccess,
  initialData,
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  initialData: Dudi | null;
}) {
  const [form, setForm] = useState<Dudi>({
    nama_perusahaan: "",
    alamat: "",
    telepon: "",
    email: "",
    penanggung_jawab: "",
    status: "Aktif",
  });

  useEffect(() => {
    if (initialData) setForm(initialData);
    else
      setForm({
        nama_perusahaan: "",
        alamat: "",
        telepon: "",
        email: "",
        penanggung_jawab: "",
        status: "Aktif",
      });
  }, [initialData]);

  const handleSave = async () => {
    if (!form.nama_perusahaan || !form.alamat) {
      return alert("Nama dan alamat wajib diisi!");
    }

    const query = initialData?.id
      ? supabase.from("dudi").update(form).eq("id", initialData.id)
      : supabase.from("dudi").insert([form]);

    const { error } = await query;
    if (error) alert(error.message);
    else alert("Berhasil!");

    onSuccess();
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>
            {initialData ? "Edit DUDI" : "Tambah DUDI"}
          </DialogTitle>
        </DialogHeader>

        <div className="grid gap-3 py-3">
          {[
            ["Nama Perusahaan", "nama_perusahaan"],
            ["Alamat", "alamat"],
            ["Telepon", "telepon"],
            ["Email", "email"],
            ["Penanggung Jawab", "penanggung_jawab"],
          ].map(([label, key]) => (
            <div key={key}>
              <Label>{label}</Label>
              <Input
                value={(form as any)[key]}
                onChange={(e) =>
                  setForm({ ...form, [key]: e.target.value })
                }
              />
            </div>
          ))}

          <div>
            <Label>Status</Label>
            <select
              className="w-full border p-2 rounded-md"
              value={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value as "Aktif" | "Nonaktif" })
              }
            >
              <option value="Aktif">Aktif</option>
              <option value="Nonaktif">Nonaktif</option>
            </select>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Batal
          </Button>
          <Button onClick={handleSave}>
            {initialData ? "Simpan Perubahan" : "Tambah DUDI"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/* ==========================================================
   🧩 DIALOG FORM PENDAFTARAN MAGANG
========================================================== */
function MagangDialog({
  open,
  onClose,
  onSubmit,
  dudi,
}: {
  open: boolean;
  onClose: () => void;
  onSubmit: (f: MagangFormData) => void;
  dudi: Dudi | null;
}) {
  const [form, setForm] = useState<MagangFormData>({
    tanggal_mulai: "",
    tanggal_selesai: "",
    pembimbing_id: "",
  });

  const [pembimbingList, setPembimbingList] = useState<
    { id: string; nama: string }[]
  >([]);

  // 🔥 Ambil daftar guru dari Supabase (pembimbing)
  useEffect(() => {
    const fetchGuru = async () => {
      const { data, error } = await supabase
        .from("guru")
        .select("id, nama")
        .order("nama", { ascending: true });

      if (!error && data) {
        setPembimbingList(data);
      }
    };

    fetchGuru();

    // Reset form ketika DUDI berubah
    setForm({
      tanggal_mulai: "",
      tanggal_selesai: "",
      pembimbing_id: "",
    });
  }, [dudi]);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>
            Form Pendaftaran Magang {dudi ? `- ${dudi.nama_perusahaan}` : ""}
          </DialogTitle>
        </DialogHeader>

        <div className="grid gap-3 py-3">
          <div>
            <Label>Tanggal Mulai</Label>
            <Input
              type="date"
              value={form.tanggal_mulai}
              onChange={(e) =>
                setForm({ ...form, tanggal_mulai: e.target.value })
              }
            />
          </div>

          <div>
            <Label>Tanggal Selesai</Label>
            <Input
              type="date"
              value={form.tanggal_selesai}
              onChange={(e) =>
                setForm({ ...form, tanggal_selesai: e.target.value })
              }
            />
          </div>

          <div>
            <Label>Pilih Pembimbing</Label>
            <select
              className="w-full p-2 border rounded-lg"
              value={form.pembimbing_id}
              onChange={(e) =>
                setForm({ ...form, pembimbing_id: e.target.value })
              }
            >
              <option value="">-- Pilih Guru Pembimbing --</option>
              {pembimbingList.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.nama}
                </option>
              ))}
            </select>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Batal
          </Button>
          <Button
            onClick={() => {
              if (!form.pembimbing_id)
                return alert("Pilih pembimbing terlebih dahulu!");

              onSubmit(form);
            }}
          >
            Daftar Sekarang
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
