import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-700">About us</p>
          <h1 className="text-4xl font-semibold text-slate-900">A welcoming salon rooted in confidence and care</h1>
          <p className="max-w-3xl text-lg text-slate-600">
            Tshimo&apos;s Beauty Salon is a friendly, professional hair salon focused on helping clients feel polished, confident, and comfortable in their own skin.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div className="rounded-[2rem] border border-violet-100 bg-violet-50/40 p-8">
            <h2 className="text-2xl font-semibold text-slate-900">Our philosophy</h2>
            <p className="mt-4 text-slate-600">We believe simple, thoughtful beauty care can make a meaningful difference. Our approach is warm, personal, and focused on hair health, comfort, and confidence.</p>
          </div>
          <div className="rounded-[2rem] border border-violet-100 bg-white p-8">
            <h2 className="text-2xl font-semibold text-slate-900">What to expect</h2>
            <p className="mt-4 text-slate-600">Every appointment is designed to feel relaxed and easy, with clear communication, professional attention, and a friendly experience from start to finish.</p>
          </div>
        </div>

        <div className="mt-12 rounded-[2rem] border border-violet-100 bg-white p-8">
          <h2 className="text-2xl font-semibold text-slate-900">Service quality and experience</h2>
          <p className="mt-4 text-slate-600">We focus on delivering a polished standard of care through thoughtful service, reliable scheduling, and practical beauty solutions that match your individual needs.</p>
          <div className="mt-8">
            <Button asChild size="lg">
              <Link href="/booking">Book an Appointment</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
