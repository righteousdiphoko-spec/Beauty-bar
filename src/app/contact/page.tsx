import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { salonInfo } from "@/lib/site";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-700">Contact</p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-900">We&apos;d love to hear from you</h1>
            <div className="mt-8 space-y-4 text-slate-600">
              <p><strong className="text-slate-900">Phone:</strong> <a href={`tel:${salonInfo.phone.replace(/\s+/g, "")}`}>{salonInfo.phone}</a></p>
              <p><strong className="text-slate-900">Email:</strong> <a href={`mailto:${salonInfo.email}`}>{salonInfo.email}</a></p>
              <p><strong className="text-slate-900">WhatsApp:</strong> <a href={`https://wa.me/${salonInfo.whatsapp.replace(/\s+/g, "")}`} target="_blank" rel="noreferrer">{salonInfo.whatsapp}</a></p>
              <p><strong className="text-slate-900">Address:</strong> {salonInfo.address}</p>
            </div>
            <div className="mt-8">
              <a href={`https://wa.me/${salonInfo.whatsapp.replace(/\s+/g, "")}`} target="_blank" rel="noreferrer">
                <Button>Chat with us on WhatsApp</Button>
              </a>
            </div>
          </div>

          <form className="rounded-[2rem] border border-violet-100 bg-violet-50/30 p-6 shadow-sm">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Name</label>
                <Input name="name" placeholder="Your full name" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Email</label>
                <Input name="email" type="email" placeholder="you@example.com" />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-700">Phone</label>
                <Input name="phone" placeholder="Your phone number" />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-700">Message</label>
                <Textarea name="message" placeholder="Tell us how we can help" />
              </div>
            </div>
            <div className="mt-6">
              <Button type="submit" className="w-full">Send message</Button>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}
