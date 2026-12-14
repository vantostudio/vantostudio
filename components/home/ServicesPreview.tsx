import Link from "next/link";
import { Container } from "@/components/ui/Layout";
import { ServiceOffers } from "@/components/services/ServiceArtwork";

export function ServicesPreview() {
  return (
    <section aria-labelledby="services-title" className="border-y border-paper-line bg-paper py-[clamp(44px,6vw,76px)]">
      <Container>
        <div className="mb-6 flex items-baseline justify-between gap-3">
          <h2 id="services-title" className="font-serif text-[clamp(2rem,3.5vw,2.75rem)]">What we build</h2>
          <Link href="/services" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">All services →</Link>
        </div>
        <ServiceOffers />
      </Container>
    </section>
  );
}
