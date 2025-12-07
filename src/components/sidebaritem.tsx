"use client";

import Link from "next/link";

export default function SidebarItem({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#E8FAFD] text-gray-700 hover:text-[#1CB3C8] transition"
    >
      <span className="text-[#1CB3C8] w-5 h-5">{icon}</span>
      {label}
    </Link>
  );
}
