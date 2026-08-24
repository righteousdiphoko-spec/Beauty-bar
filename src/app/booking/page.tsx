"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

const today = new Date().toISOString().slice(0, 10);

type Service = {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number;
  image: string;
  active: boolean;
};

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <BookingForm />
    </Suspense>
  );
}

function BookingForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [services, setServices] = useState<Service[]>([]);
  const [selectedServiceId, setSelectedServiceId] = useState(searchParams.get("serviceId") ?? "");
  const [date, setDate] = useState(today);
  const [slots, setSlots] = useState<string[]>([]);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [client, setClient] = useState<{ name: string; email: string; phone: string } | null>(null);

  useEffect(() => {
    async function loadClient() {
      const response = await fetch("/api/auth/client");
      const data = await response.json();
      if (data.customer) {
        setClient(data.customer);
        setForm((current) => ({ ...current, ...data.customer }));
      }
    }

    void loadClient();
  }, []);

  useEffect(() => {
    async function loadServices() {
      const res = await fetch("/api/services");
      const data = await res.json();
      setServices(data.services ?? []);
      if (data.services?.length) {
        setSelectedServiceId(searchParams.get("serviceId") ?? data.services[0].id);
      }
    }

    loadServices();
  }, []);

  useEffect(() => {
    if (!selectedServiceId || !date) {
      return;
    }

    async function loadSlots() {
      setLoading(true);
      setSelectedSlot("");
      setError("");
      try {
        const res = await fetch(`/api/availability?serviceId=${selectedServiceId}&date=${date}`);
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Unable to load availability");
        }
        setSlots(data.slots ?? []);
      } catch (bookError) {
        setError(bookError instanceof Error ? bookError.message : "Unable to load availability");
        setSlots([]);
      } finally {
        setLoading(false);
      }
    }

    loadSlots();
  }, [selectedServiceId, date]);

  const selectedService = useMemo(
    () => services.find((service) => service.id === selectedServiceId) ?? services[0],
    [services, selectedServiceId],
  );

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!selectedService || !selectedSlot) {
      setError("Please choose a service and an available time.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          serviceId: selectedService.id,
          appointmentDate: date,
          startTime: selectedSlot,
          message: form.message,
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          router.push("/login?next=/booking");
          return;
        }
        throw new Error(data.error || "Unable to create booking");
      }

      setSuccess("Your booking request has been sent and is pending approval. We will confirm your appointment soon.");
      setForm({ name: client?.name ?? "", email: client?.email ?? "", phone: client?.phone ?? "", message: "" });
      setSelectedSlot("");
      setSlots([]);
    } catch (bookingError) {
      setError(bookingError instanceof Error ? bookingError.message : "Unable to create booking");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <header className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-700">Booking</p>
          <h1 className="mt-3 text-4xl font-semibold text-slate-900">Book your appointment</h1>
        </header>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold text-slate-900">1. Select a service</h2>
              <div className="mt-5 space-y-3">
                {services.map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setSelectedServiceId(service.id)}
                    className={`w-full rounded-2xl border p-4 text-left transition-colors ${selectedServiceId === service.id ? "border-violet-500 bg-violet-50" : "border-violet-100 bg-white"}`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-slate-900">{service.name}</p>
                        <p className="mt-1 text-sm text-slate-600">{service.duration} mins</p>
                      </div>
                      <span className="text-base font-semibold text-violet-700">R {service.price.toFixed(2)}</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-8">
                <label htmlFor="date" className="mb-2 block text-sm font-medium text-slate-700">2. Select a date</label>
                <Input id="date" type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} />
              </div>

              <div className="mt-8">
                <h3 className="mb-3 text-sm font-medium text-slate-700">3. Available times</h3>
                {loading ? <p className="text-sm text-slate-500">Checking availability...</p> : null}
                {!loading && slots.length === 0 ? <p className="text-sm text-slate-500">No available times for this date.</p> : null}
                <div className="flex flex-wrap gap-2">
                  {slots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`rounded-full border px-3 py-2 text-sm font-medium ${selectedSlot === slot ? "border-violet-600 bg-violet-600 text-white" : "border-violet-200 bg-white text-violet-700"}`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold text-slate-900">4. Book your visit</h2>
              {error ? <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">{error}</p> : null}
              {success ? <p className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">{success}</p> : null}

              <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">Full name</label>
                    <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">Email</label>
                    <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">Phone number</label>
                  <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
                </div>

                <div className="rounded-2xl border border-violet-100 bg-violet-50/50 p-4 text-sm text-slate-700">
                  <p><strong>Service:</strong> {selectedService?.name ?? "Please select a service"}</p>
                  <p><strong>Date:</strong> {date}</p>
                  <p><strong>Time:</strong> {selectedSlot || "Not selected yet"}</p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">Optional message</label>
                  <Textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us about your preferred look or any notes for your appointment." />
                </div>

                <Button type="submit" className="w-full" disabled={submitting || !selectedSlot}>
                  {submitting ? "Sending request..." : "Request booking"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
