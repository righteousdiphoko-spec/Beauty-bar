import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { prisma } from "@/lib/db";

export default async function PricingPage() {
  const services = await prisma.service.findMany({
    where: { active: true },
    orderBy: { price: "asc" },
  });

  return (
    <div className="min-h-screen bg-violet-50/30">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <header className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-700">Pricing</p>
          <h1 className="mt-3 text-4xl font-semibold text-slate-900">Clear pricing for every service</h1>
        </header>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <Card key={service.id} className="rounded-[1.5rem]">
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold text-slate-900">{service.name}</h2>
                    <p className="mt-2 text-sm text-slate-600">{service.description}</p>
                  </div>
                  <span className="rounded-full bg-violet-100 px-2 py-1 text-xs font-medium text-violet-700">{service.category}</span>
                </div>
                <div className="mt-6 space-y-2 text-sm text-slate-600">
                  <div className="flex justify-between"><span>Duration</span><span>{service.duration} mins</span></div>
                  <div className="flex justify-between"><span>Price</span><span className="text-lg font-semibold text-violet-700">R {Number(service.price).toFixed(2)}</span></div>
                </div>
                <div className="mt-6">
                  <Button asChild className="w-full">
                    <Link href={`/booking?serviceId=${service.id}`}>Book now</Link>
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
