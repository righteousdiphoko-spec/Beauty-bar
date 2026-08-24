import Link from "next/link";

import { navigation, salonInfo } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-violet-100 bg-violet-50/50">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <div className="mb-4 flex flex-col leading-none">
            <span className="text-2xl font-semibold tracking-tight text-violet-900">Tshimo&apos;s</span>
            <span className="text-[0.62rem] uppercase tracking-[0.32em] text-violet-500">Beauty Salon</span>
          </div>
          <p className="max-w-xs text-sm text-slate-600">Soft, polished beauty care designed to help you feel confident and refreshed.</p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-violet-700">Navigate</h3>
          <ul className="space-y-2 text-sm text-slate-700">
            {navigation.map((link) => (
              <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-violet-700">Contact</h3>
          <ul className="space-y-2 text-sm text-slate-700">
            <li><a href={`tel:${salonInfo.phone.replace(/\s+/g, "")}`}>{salonInfo.phone}</a></li>
            <li><a href={`mailto:${salonInfo.email}`}>{salonInfo.email}</a></li>
            <li><a href={`https://wa.me/${salonInfo.whatsapp.replace(/\s+/g, "")}`} target="_blank" rel="noreferrer">{salonInfo.whatsapp}</a></li>
            <li>{salonInfo.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-violet-100 bg-white py-4 text-center text-sm text-slate-600">
        © {new Date().getFullYear()} Tshimo&apos;s Beauty Salon. All rights reserved.
      </div>
    </footer>
  );
}
