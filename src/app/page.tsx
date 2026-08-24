import Link from "next/link";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { getPublicServices } from "@/lib/data";
import { heroHighlights, salonInfo } from "@/lib/site";

export default async function HomePage() {
  const services = await getPublicServices();

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(167,139,250,0.12),_transparent_40%),_#fff] text-slate-800">
      <Navbar />
      <main>
        <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:py-20">
          <div className="flex flex-col justify-center">
            <span className="mb-4 inline-flex w-fit rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-violet-700">
              Soft beauty care
            </span>
            <h1 className="max-w-xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Feel your best with a fresh, polished look.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-slate-600">{salonInfo.tagline}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/booking">Book an Appointment</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/services">View Services</Link>
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-4 text-sm text-slate-600">
              {heroHighlights.map((item) => (
                <li key={item} className="rounded-full border border-violet-200 bg-white px-3 py-1.5">{item}</li>
              ))}
            </ul>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-violet-100 bg-white p-3 shadow-sm">
            <div className="relative h-[500px] overflow-hidden rounded-[1.5rem]">
              <Image
                src="https://images.unsplash.com/photo-1521590832167-7ac2e3d0f3d9?auto=format&fit=crop&w=900&q=80"
                alt="Hair salon interior with a styling chair"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-700">Salon experience</p>
              <h2 className="mt-2 text-3xl font-semibold text-slate-900">Hair services designed around you</h2>
            </div>
            <Link href="/services" className="text-sm font-medium text-violet-700">Explore all services</Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {services.map((service) => (
              <Card key={service.id} className="overflow-hidden">
                <div className="relative h-48 w-full">
                  <Image src={service.image} alt={service.name} fill className="object-cover" />
                </div>
                <CardContent className="pt-5">
                  <h3 className="text-xl font-semibold text-slate-900">{service.name}</h3>
                  <p className="mt-2 text-sm text-slate-600">{service.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-lg font-semibold text-violet-700">R {service.price.toFixed(2)}</span>
                    <span className="text-sm text-slate-500">{service.duration} mins</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="bg-violet-50/70 py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-700">Why choose us</p>
                <h2 className="mt-3 text-3xl font-semibold text-slate-900">A calm, professional salon experience</h2>
                <div className="mt-6 space-y-5 text-slate-600">
                  <p>We create a warm, welcoming environment where every appointment feels easy and personal.</p>
                  <p>From consultation to styling, our focus is on hair health, confidence, and results that fit your routine.</p>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { title: "Relaxed atmosphere", text: "Comfortable, calm, and welcoming from the moment you arrive." },
                  { title: "Tailored styling", text: "Every service is shaped around your hair type, style goals and routine." },
                  { title: "Clear communication", text: "Simple booking, honest pricing, and updates that keep things easy." },
                  { title: "Smooth scheduling", text: "Friendly service with efficient, professional attention to detail." },
                ].map((item) => (
                  <Card key={item.title} className="p-5">
                    <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">{item.text}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-violet-100 bg-white p-8 shadow-sm">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-700">Ready to book?</p>
                <h2 className="mt-2 text-3xl font-semibold text-slate-900">Plan your next salon visit</h2>
              </div>
              <Button asChild size="lg">
                <Link href="/booking">Book an Appointment</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
