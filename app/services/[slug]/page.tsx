import Image from "next/image";
import { ServiceArtwork, ServiceIcon } from "@/components/services/ServiceArtwork";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Layout";
import { ButtonLink } from "@/components/ui/Button";
import { CheckoutDemo } from "@/components/services/CheckoutDemo";
import { AskVanto } from "@/components/services/AskVanto";
import { campaignLandingPages, services } from "@/data/services";

type Props = { params: Promise<{ slug: string }> };

function serviceFor(slug: string) {
  return services.find(service => service.key === slug) ?? notFound();
}

export function generateStaticParams() {
  return services.map(service => ({ slug: service.key }));
}

export async function generateMetadata({ params }: Props) {
  const service = serviceFor((await params).slug);
  return { title: service.name, description: service.description, alternates: { canonical: `/services/${service.key}` } };
}

export default async function ServicePage({ params }: Props) {
  const service = serviceFor((await params).slug);
  return (
    <PageShell>
      <Container className="pt-28 pb-16 sm:pt-36">
        <Link href="/services" className="text-sm text-ink-muted underline underline-offset-4">← All services</Link>
        <div className="mt-7 grid items-start gap-8 md:grid-cols-[1.2fr_1fr]">
          <div>
            {service.key !== "care" && <ServiceIcon service={service.key} />}
            <h1 className="text-[clamp(2rem,5vw,3.5rem)] leading-tight font-semibold tracking-tight">{service.name}</h1>
            <p className="mt-3 max-w-[38ch] font-serif text-2xl">{service.description}</p>
            <p className="my-5 max-w-[55ch] leading-relaxed text-ink-muted">{service.pitch}</p>
            <ButtonLink href={`/contact?need=${service.key}`}>{service.key === "care" ? "Request care for my Vanto site" : "Discuss this service →"}</ButtonLink>
          </div>
          <div>
            {service.key !== "care" && <ServiceArtwork service={service.key} />}
            <div className="surface-deep bg-ink p-6 text-paper sm:p-8">
              <h2 className="text-xl font-semibold">What’s included</h2>
              <ul className="mt-4">{service.includes.map(item => <li key={item} className="border-t border-paper/20 py-3">{item}</li>)}</ul>
              <p className="mt-4 text-sm">Typical timing · {service.facts.time}</p>
            </div>
          </div>
        </div>
        <section className="mt-12 max-w-3xl border-t border-paper-line pt-6">
          <h2 className="text-xl font-semibold">Who it suits</h2>
          <p className="my-3">{service.facts.suits}.</p>
          <p className="mb-6 text-ink-muted">{service.facts.result}.</p>
          {service.key === "websites" && <Link href="/work/streetmart" className="underline">See how Street Mart takes bookings →</Link>}
          {service.key === "stores" && <CheckoutDemo />}
          {service.key === "assistants" && <AskVanto />}
          {service.key === "care" && (
            <aside className="rounded-xl border border-paper-line p-5">
              <h3 className="font-semibold">What a month of care can look like</h3>
              <p className="mt-2 text-ink-muted">Update a price or service page, check that enquiry forms still arrive, and review which pages brought people to the site.</p>
            </aside>
          )}
        </section>
        {service.key === "websites" && (
          <section id="campaign" aria-labelledby="campaign-title" className="mt-12 grid scroll-mt-28 items-center gap-7 rounded-2xl border border-paper-line bg-paper-card p-5 sm:p-8 md:grid-cols-2">
            <div>
              <h2 id="campaign-title" className="font-serif text-[clamp(1.9rem,4vw,2.75rem)] leading-tight">{campaignLandingPages.name}</h2>
              <p className="mt-3 text-ink-muted">{campaignLandingPages.description}</p>
              <ul className="my-5 list-disc space-y-2 pl-5">
                {campaignLandingPages.includes.map(item => <li key={item}>{item}</li>)}
              </ul>
              <ButtonLink href={`/contact?need=${campaignLandingPages.key}`}>Plan a campaign page →</ButtonLink>
            </div>
            <figure className="min-w-0">
              <Image
                src="/services/campaign-journey.webp"
                alt=""
                width={1280}
                height={853}
                sizes="(min-width: 1240px) 520px, (min-width: 768px) 44vw, 84vw"
                className="h-auto w-full rounded-xl"
              />
              <figcaption className="mt-3 text-center text-sm font-medium text-ink-muted">
                Promotion → Landing page → Checkout or WhatsApp
              </figcaption>
            </figure>
          </section>
        )}
      </Container>
    </PageShell>
  );
}
