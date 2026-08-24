"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, CircleAlert, Clock3, LogOut, Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { AppointmentRecord, BookingStatus } from "@/types";

const statuses: Array<BookingStatus | "All"> = ["All", "Pending", "Approved", "Rejected", "Cancelled", "Completed"];

const statusStyles: Record<BookingStatus, string> = {
  Pending: "bg-amber-50 text-amber-700 ring-amber-200",
  Approved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Rejected: "bg-rose-50 text-rose-700 ring-rose-200",
  Cancelled: "bg-slate-100 text-slate-600 ring-slate-200",
  Completed: "bg-sky-50 text-sky-700 ring-sky-200",
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-ZA", { weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(new Date(value));
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [activeStatus, setActiveStatus] = useState<BookingStatus | "All">("All");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchAppointments() {
      try {
        const response = await fetch("/api/appointments", { cache: "no-store" });
        if (response.status === 401) {
          router.replace("/admin/login");
          return;
        }
        const data = await response.json();
        setAppointments(data.appointments ?? []);
      } catch {
        setError("Unable to load bookings. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    void fetchAppointments();
  }, [router]);

  async function updateStatus(id: string, status: BookingStatus) {
    setUpdating(id);
    setError("");
    try {
      const response = await fetch(`/api/appointments/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) throw new Error("Unable to update booking");
      const data = await response.json();
      setAppointments((current) => current.map((appointment) => appointment.id === id ? data.appointment : appointment));
    } catch {
      setError("The booking could not be updated. Please try again.");
    } finally {
      setUpdating(null);
    }
  }

  async function logOut() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/admin/login");
  }

  const filteredAppointments = useMemo(() => appointments.filter((appointment) => {
    const matchesStatus = activeStatus === "All" || appointment.status === activeStatus;
    const searchable = `${appointment.customer?.name} ${appointment.customer?.email} ${appointment.service?.name}`.toLowerCase();
    return matchesStatus && searchable.includes(query.toLowerCase());
  }), [activeStatus, appointments, query]);

  const pendingCount = appointments.filter((appointment) => appointment.status === "Pending").length;
  const approvedCount = appointments.filter((appointment) => appointment.status === "Approved").length;

  return (
    <main className="min-h-screen bg-[#faf8f5] text-slate-900">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-600">Tshimo&apos;s Beauty Salon</p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight">Bookings desk</h1>
          </div>
          <Button variant="outline" size="sm" onClick={logOut}><LogOut size={16} /> Sign out</Button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-stone-200 bg-white p-5"><p className="text-sm text-slate-500">Total bookings</p><p className="mt-2 text-3xl font-semibold">{appointments.length}</p></div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5"><p className="text-sm text-amber-800">Needs a response</p><p className="mt-2 text-3xl font-semibold text-amber-900">{pendingCount}</p></div>
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5"><p className="text-sm text-emerald-800">Approved</p><p className="mt-2 text-3xl font-semibold text-emerald-900">{approvedCount}</p></div>
        </div>

        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm"><Search className="absolute left-3 top-3 text-slate-400" size={18} /><input className="h-11 w-full rounded-full border border-stone-200 bg-white pl-10 pr-4 text-sm outline-none ring-violet-200 focus:ring-2" placeholder="Search clients or services" value={query} onChange={(event) => setQuery(event.target.value)} /></div>
          <div className="flex flex-wrap gap-2">
            {statuses.map((status) => <button key={status} className={`rounded-full px-4 py-2 text-sm font-medium transition ${activeStatus === status ? "bg-violet-600 text-white" : "bg-white text-slate-600 ring-1 ring-stone-200 hover:ring-violet-300"}`} onClick={() => setActiveStatus(status)}>{status}</button>)}
          </div>
        </div>

        {error ? <div className="mb-5 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700"><CircleAlert size={17} />{error}</div> : null}
        <section className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
          {loading ? <p className="p-8 text-center text-sm text-slate-500">Loading bookings...</p> : filteredAppointments.length === 0 ? <p className="p-12 text-center text-sm text-slate-500">No bookings match this view.</p> : <div className="divide-y divide-stone-100">
            {filteredAppointments.map((appointment) => <article key={appointment.id} className="grid gap-4 p-5 lg:grid-cols-[1.2fr_1fr_1fr_auto] lg:items-center">
              <div><div className="flex items-center gap-2"><h2 className="font-semibold">{appointment.customer?.name}</h2><span className={`rounded-full px-2.5 py-1 text-xs font-medium ring-1 ${statusStyles[appointment.status]}`}>{appointment.status}</span></div><p className="mt-1 text-sm text-slate-500">{appointment.customer?.email} · {appointment.customer?.phone}</p></div>
              <div><p className="font-medium text-violet-900">{appointment.service?.name}</p><p className="mt-1 text-sm text-slate-500">R{appointment.service?.price.toFixed(2)} · {appointment.service?.duration} min</p></div>
              <div><p className="flex items-center gap-2 text-sm font-medium"><Clock3 size={16} className="text-violet-500" />{formatDate(appointment.appointmentDate)}</p><p className="mt-1 text-sm text-slate-500">{appointment.startTime} - {appointment.endTime}</p>{appointment.message ? <p className="mt-2 text-sm italic text-slate-500">&quot;{appointment.message}&quot;</p> : null}</div>
              <div className="flex flex-wrap gap-2 lg:justify-end">{appointment.status === "Pending" ? <><Button size="sm" onClick={() => updateStatus(appointment.id, "Approved")} disabled={updating === appointment.id}><Check size={15} /> Approve</Button><Button size="sm" variant="outline" onClick={() => updateStatus(appointment.id, "Rejected")} disabled={updating === appointment.id}><X size={15} /> Reject</Button></> : appointment.status === "Approved" ? <Button size="sm" variant="secondary" onClick={() => updateStatus(appointment.id, "Completed")} disabled={updating === appointment.id}>Mark completed</Button> : null}</div>
            </article>)}
          </div>}
        </section>
      </div>
    </main>
  );
}