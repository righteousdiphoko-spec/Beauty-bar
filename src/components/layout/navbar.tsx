"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { navigation, salonInfo } from "@/lib/site";

function Logo() {
  return (
    <Link href="/" className="flex flex-col leading-none" aria-label="Tshimo's Beauty Salon home">
      <span className="text-2xl font-semibold tracking-tight text-violet-900">Tshimo&apos;s</span>
      <span className="text-[0.62rem] uppercase tracking-[0.32em] text-violet-500">Beauty Salon</span>
    </Link>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-violet-100 bg-white/90 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <Logo />

        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-slate-700 transition-colors hover:text-violet-700">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-4 md:flex">
          <Link href="/login" className="text-sm font-medium text-slate-700 transition-colors hover:text-violet-700">Client sign in</Link>
          <Button asChild size="default"><Link href="/booking">Book Appointment</Link></Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-violet-200 text-violet-700 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-violet-100 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="text-base font-medium text-slate-700" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Button asChild className="w-full" onClick={() => setOpen(false)}>
              <Link href="/booking">Book Appointment</Link>
            </Button>
            <Link href="/login" className="text-sm font-medium text-violet-700" onClick={() => setOpen(false)}>Client sign in</Link>
            <a href={`tel:${salonInfo.phone.replace(/\s+/g, "")}`} className="text-sm text-violet-700">
              Call {salonInfo.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
