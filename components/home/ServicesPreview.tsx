import Link from "next/link";
import { CardMarks, MpesaMark, WhatsAppMark } from "@/components/ui/BrandMarks";
import { Container } from "@/components/ui/Layout";
import { services } from "@/data/services";

export function ServicesPreview() {
  return (
    <section aria-labelledby="services-title" className="border-t border-paper-line bg-ink py-[clamp(48px,6vw,76px)]">
      <Container>
        <h2 id="services-title" className="m-0 font-sans text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold tracking-[-0.035em]">
          What we build
        </h2>
        <div data-focus-list className="mt-6 border-t border-paper/14">
          {services.map((service) => (
            <Link
              key={service.name}
              href={`/services#${service.key}`}
              data-fade
              data-focus-row
              data-cursor="Explore"
              className="group grid gap-x-[clamp(24px,4vw,64px)] gap-y-3 border-b border-paper/14 py-5 sm:py-6 md:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)_auto] md:items-baseline"
            >
              <div data-focus-dim>
                <h3 className="m-0 font-sans text-[clamp(1.125rem,2.1vw,1.5rem)] leading-snug font-semibold tracking-[-0.02em]">{service.name}</h3>
                {service.key === "stores" && (
                  <span className="mt-3.5 flex items-center gap-3">
                    <MpesaMark className="h-[18px]" />
                    <CardMarks className="h-[14px]" />
                  </span>
                )}
                {service.key === "assistants" && (
                  <span className="mt-3.5 flex items-center gap-2 text-[13px] text-paper/65">
                    <WhatsAppMark className="size-5" label="WhatsApp" />
                    and website chat
                  </span>
                )}
              </div>
              <p data-focus-dim className="m-0 max-w-[52ch] text-[clamp(15px,1.3vw,17px)] leading-[1.6] text-paper/70">{service.description}</p>
              <span data-focus-dim aria-hidden="true" className="text-xl transition-transform duration-300 group-hover:translate-x-1 max-md:hidden">→</span>
            </Link>
          ))}
        </div>
        <Link data-fade data-cursor="View" href="/services" className="tap mt-[clamp(28px,4vw,40px)] inline-flex border-b-[1.5px] border-paper/40 pb-1 text-[15px] font-semibold text-paper hover:border-paper">
          See all services →
        </Link>
      </Container>
    </section>
  );
}
