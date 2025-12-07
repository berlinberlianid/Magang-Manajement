"use client";

import { useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function CallbackPage() {
  const router = useRouter();

  useEffect(() => {
    const process = async () => {
      await supabase.auth.getSession();
      router.replace("/dashboard");
    };

    process();
  }, []);

  return <p>Memproses login...</p>;
}
