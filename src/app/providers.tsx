"use client";

import { RoleProvider } from "@/context/RoleProvider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <RoleProvider>
      {children}
    </RoleProvider>
  );
}
