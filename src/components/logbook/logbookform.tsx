"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface LogbookFormProps {
  onSuccess?: () => void;
}

export function LogbookForm({ onSuccess }: LogbookFormProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    siswa_name: "",
    tanggal: "",
    kegiatan: "",
    kendala: "",
  });

  // 🧩 Menyimpan data logbook ke Supabase
  const handleSave = async () => {
    if (!form.siswa_name || !form.tanggal || !form.kegiatan) {
      alert("Nama siswa, tanggal, dan kegiatan wajib diisi!");
      return;
    }

    setLoading(true);

    const { error } = await supabase.from("logbooks").insert([
      {
        siswa_name: form.siswa_name,
        tanggal: form.tanggal,
        kegiatan: form.kegiatan,
        kendala: form.kendala,
        status: "Menunggu", // default status
      },
    ]);

    setLoading(false);

    if (error) {
      alert("❌ Gagal menambah data: " + error.message);
    } else {
      alert("✅ Logbook berhasil ditambahkan!");
      setOpen(false);
      setForm({
        siswa_name: "",
        tanggal: "",
        kegiatan: "",
        kendala: "",
      });
      onSuccess?.(); // Refresh data di parent (opsional)
    }
  };

  return (
    <>
      <Button onClick={() => setOpen(true)}>+ Tambah Logbook</Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Tambah Logbook Baru</DialogTitle>
          </DialogHeader>

          <div className="grid gap-3 py-3">
            {/* Nama Siswa */}
            <div>
              <Label htmlFor="siswa_name">Nama Siswa</Label>
              <Input
                id="siswa_name"
                value={form.siswa_name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setForm({ ...form, siswa_name: e.target.value })
                }
                placeholder="Nama lengkap siswa"
              />
            </div>

            {/* Tanggal */}
            <div>
              <Label htmlFor="tanggal">Tanggal</Label>
              <Input
                id="tanggal"
                type="date"
                value={form.tanggal}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setForm({ ...form, tanggal: e.target.value })
                }
              />
            </div>

            {/* Kegiatan */}
            <div>
              <Label htmlFor="kegiatan">Kegiatan</Label>
              <Textarea
                id="kegiatan"
                value={form.kegiatan}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                  setForm({ ...form, kegiatan: e.target.value })
                }
                placeholder="Tuliskan kegiatan hari ini..."
              />
            </div>

            {/* Kendala */}
            <div>
              <Label htmlFor="kendala">Kendala</Label>
              <Textarea
                id="kendala"
                value={form.kendala}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                  setForm({ ...form, kendala: e.target.value })
                }
                placeholder="Tuliskan kendala (jika ada)..."
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={loading}
            >
              Batal
            </Button>
            <Button onClick={handleSave} disabled={loading}>
              {loading ? "Menyimpan..." : "Simpan"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
