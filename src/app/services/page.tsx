import Link from "next/link";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { getPublicServices } from "@/lib/data";

export default async function ServicesPage() {
  const services = await getPublicServices();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <header className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-700">Hair services</p>
          <h1 className="mt-3 text-4xl font-semibold text-slate-900">Personalised salon care</h1>
          <p className="mt-4 text-lg text-slate-600">Explore our hair services and find the treatment that suits your look, routine, and confidence.</p>
        </header>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <Card key={service.id} className="overflow-hidden">
              <div className="relative h-52 w-full">
                <Image src={service.image} alt={service.name} fill className="object-cover" />
              </div>
              <CardContent className="pt-5">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <h2 className="text-xl font-semibold text-slate-900">{service.name}</h2>
                  <span className="rounded-full bg-violet-100 px-2 py-1 text-xs font-medium text-violet-700">{service.category}</span>
                </div>
                <p className="text-sm text-slate-600">{service.description}</p>
                <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
                  <span>{service.duration} minutes</span>
                  <span className="text-lg font-semibold text-violet-700">R {Number(service.price).toFixed(2)}</span>
                </div>
                <div className="mt-5">
                  <Button asChild className="w-full">
                    <Link href={`/booking?serviceId=${service.id}`}>Book this service</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
