"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ClientLoginPage() {
  return <Suspense fallback={<main className="min-h-screen bg-[#faf8f5]" />}><ClientLoginForm /></Suspense>;
}

function ClientLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/client", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, action: mode }),
      });
      const data = await response.json().catch(() => ({ error: "The server returned an invalid response. Please try again." }));
      if (!response.ok) throw new Error(data.error || "Unable to sign in");
      router.push(searchParams.get("next") || "/booking");
    } catch (authError) {
      setError(authError instanceof Error ? authError.message : "Unable to sign in");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#faf8f5] px-5 py-10">
      <div className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-600">Tshimo&apos;s Beauty Salon</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">Your salon account</h1>
          <p className="mt-2 text-sm text-slate-500">Sign in to book appointments and keep your details ready.</p>
        </div>

        <div className="mb-6 grid grid-cols-2 rounded-full bg-stone-100 p-1">
          {(["login", "register"] as const).map((option) => <button key={option} type="button" onClick={() => { setMode(option); setError(""); }} className={`rounded-full py-2 text-sm font-medium ${mode === option ? "bg-white text-violet-700 shadow-sm" : "text-slate-500"}`}>{option === "login" ? "Sign in" : "Create account"}</button>)}
        </div>

        {error ? <p className="mb-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">{error}</p> : null}
        <form className="space-y-4" onSubmit={handleSubmit}>
          {mode === "register" ? <>
            <div><label className="mb-2 block text-sm font-medium text-slate-700">Full name</label><Input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required /></div>
            <div><label className="mb-2 block text-sm font-medium text-slate-700">Phone number</label><Input value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} required /></div>
          </> : null}
          <div><label className="mb-2 block text-sm font-medium text-slate-700">Email</label><Input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required /></div>
          <div><label className="mb-2 block text-sm font-medium text-slate-700">Password</label><Input type="password" minLength={6} value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required /></div>
          <Button type="submit" className="w-full" disabled={loading}>{loading ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}</Button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500"><a className="text-violet-700 hover:underline" href="/admin/login">Admin login</a></p>
      </div>
    </main>
  );
}