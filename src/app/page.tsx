"use client";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f8fbff] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r p-6 flex flex-col">
        <div className="flex items-center gap-3 mb-10">
          <div className="bg-[#00AEEF] p-2 rounded-lg">
            <Image src="/logo.svg" alt="Logo" width={28} height={28} />
          </div>
          <h1 className="font-semibold text-gray-800 leading-tight">
            Magang
            <br />
            <span className="text-sm text-gray-500">Portal Siswa</span>
          </h1>
        </div>

        <nav className="space-y-4 text-sm font-medium text-gray-600">
          <a
            href="#"
            className="flex items-center gap-3 text-[#00AEEF] bg-[#E6F7FF] p-2 rounded-md"
          >
            <Image src="/icons/dashboard.svg" alt="" width={18} height={18} />
            Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 hover:text-[#00AEEF]">
            <Image src="/icons/company.svg" alt="" width={18} height={18} />
            DUDI
          </a>
          <a href="#" className="flex items-center gap-3 hover:text-[#00AEEF]">
            <Image src="/icons/work.svg" alt="" width={18} height={18} />
            Magang
          </a>
          <a href="#" className="flex items-center gap-3 hover:text-[#00AEEF]">
            <Image src="/icons/book.svg" alt="" width={18} height={18} />
            Logbook
          </a>
        </nav>

        <div className="mt-auto text-xs text-gray-400 pt-10 border-t">
          SMK Negeri 1 Surabaya <br /> v1.0
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-sm text-gray-500">SMK Negeri 1 Surabaya</h2>
            <h1 className="text-xl font-semibold">
              Sistem Pelaporan Magang Siswa
            </h1>
          </div>
          <div className="flex items-center gap-3 bg-white p-2 px-4 rounded-full shadow-sm">
            <Image
              src="/icons/user.svg"
              alt=""
              width={20}
              height={20}
              className="text-gray-500"
            />
            <span className="text-gray-700 text-sm">Ahmad Rizki</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button className="bg-[#00AEEF] text-white px-4 py-2 rounded-md text-sm font-medium">
            Siswa
          </button>
          <button className="bg-gray-100 px-4 py-2 rounded-md text-sm text-gray-600">
            Guru
          </button>
        </div>

        {/* Content Card */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="font-semibold text-lg mb-2">Status Magang Saya</h3>
          <p className="text-sm text-gray-500 mb-6">
            Lihat informasi detail tempat dan status magang Anda.
          </p>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Nama Siswa</p>
              <p className="font-semibold text-gray-800">Ahmad Rizki</p>
            </div>
            <div>
              <p className="text-gray-500">NIS</p>
              <p className="font-semibold text-gray-800">2024001</p>
            </div>
            <div>
              <p className="text-gray-500">Kelas</p>
              <p className="font-semibold text-gray-800">XII RPL 1</p>
            </div>
            <div>
              <p className="text-gray-500">Jurusan</p>
              <p className="font-semibold text-gray-800">
                Rekayasa Perangkat Lunak
              </p>
            </div>
            <div>
              <p className="text-gray-500">Nama Perusahaan</p>
              <p className="font-semibold text-gray-800">PT Kreatif Teknologi</p>
            </div>
            <div>
              <p className="text-gray-500">Alamat Perusahaan</p>
              <p className="font-semibold text-gray-800">Jakarta</p>
            </div>
            <div>
              <p className="text-gray-500">Periode Magang</p>
              <p className="font-semibold text-gray-800">
                1 Feb 2024 s.d 1 Mei 2024
              </p>
            </div>
            <div>
              <p className="text-gray-500">Status</p>
              <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded-full">
                Aktif
              </span>
            </div>
            <div>
              <p className="text-gray-500">Nilai Akhir</p>
              <p className="font-semibold text-gray-800">88</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
