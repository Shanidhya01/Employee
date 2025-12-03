"use client";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { AuthProvider } from "@/hooks/useAuth";
import NavBar from "@/components/Navbar";
import { Toaster } from "react-hot-toast";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <NavBar />
        <main className="max-w-6xl mx-auto p-4">{children}</main>
        <Toaster position="top-right" />
      </AuthProvider>
    </QueryClientProvider>
  );
}
