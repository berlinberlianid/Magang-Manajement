"use client";

import { createContext, useContext, useState } from "react";

export type Role = "Siswa" | "Guru" | "Pembimbing" | "Admin" | null;

export interface RoleContextType {
  role: Role;
  setRole: (role: Role) => void;
  userId: string | null;
  setUserId: (id: string | null) => void;
}

export const RoleContext = createContext<RoleContextType | null>(null);

export const useRole = () => {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error("❌ useRole must be used inside <RoleProvider>");
  }
  return context;
};

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<Role>(null);
  const [userId, setUserId] = useState<string | null>(null);

  return (
    <RoleContext.Provider value={{ role, setRole, userId, setUserId }}>
      {children}
    </RoleContext.Provider>
  );
}
