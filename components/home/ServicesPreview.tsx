import Link from "next/link";
import { CardMarks, MpesaMark, WhatsAppMark } from "@/components/ui/BrandMarks";
import { Container } from "@/components/ui/Layout";
import { WordReveal } from "@/components/ui/WordReveal";
import { services } from "@/data/services";

export function ServicesPreview() {
  return (
    <section className="py-[clamp(80px,12vw,168px)]">
      <Container>
        <p data-fade className="mb-[clamp(24px,3vw,36px)] font-mono text-xs tracking-[0.14em] text-paper/60">( WHAT WE DO )</p>
        <WordReveal as="h2" className="m-0 max-w-[20ch] font-serif text-[clamp(32px,5.2vw,72px)] leading-[1.08] font-normal tracking-[-0.025em] text-balance">
          Be found, get paid, and answer customers faster. Built and looked after by one studio.
        </WordReveal>
        <div className="mt-[clamp(48px,7vw,96px)] border-t border-paper/14">
          {services.map((service) => (
            <Link
              key={service.name}
              href={`/services#${service.key}`}
              data-fade
              data-cursor="Explore"
              className="group grid gap-x-[clamp(24px,4vw,64px)] gap-y-3 border-b border-paper/14 py-[clamp(24px,3vw,36px)] md:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)_auto] md:items-baseline"
            >
              <div>
                <h3 className="m-0 font-serif text-[clamp(28px,3.4vw,46px)] leading-[1.04] tracking-[-0.02em]">{service.name}</h3>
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
              <p className="m-0 max-w-[52ch] text-[clamp(15px,1.3vw,17px)] leading-[1.6] text-paper/70">{service.description}</p>
              <span aria-hidden="true" className="text-xl transition-transform duration-300 group-hover:translate-x-1 max-md:hidden">→</span>
            </Link>
          ))}
        </div>
        <Link data-fade data-cursor="View" href="/services" className="mt-[clamp(28px,4vw,40px)] inline-flex border-b-[1.5px] border-paper/40 pb-1 text-[15px] font-semibold text-paper hover:border-paper">
          See all services →
        </Link>
      </Container>
    </section>
  );
}
