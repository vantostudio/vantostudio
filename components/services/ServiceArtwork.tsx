import Image from "next/image";
import Link from "next/link";
import { services, type ServiceKey } from "@/data/services";

type Build = Exclude<ServiceKey, "care">;
const artwork = {
  websites: { alt: "A shopfront folds into its online storefront.", ink: "#3148a2", path: "M3 8h18v12H3z M3 8l2-5h14l2 5 M8 12h3v8 M14 12h4v4h-4z" },
  stores: { alt: "A tied parcel of folded laundry with a curling paid order slip.", ink: "#a54624", path: "M3 7l9-4 9 4v11l-9 4-9-4z M3 7l9 4 9-4 M12 11v11 M8 5l9 4" },
  assistants: { alt: "A customer and a headset-wearing team member share a conversation.", ink: "#246445", path: "M3 4h14v10H9l-5 4v-4H3z M18 9h3v11h-3v2l-4-3h-3v-3" },
} as const;

export function ServiceIcon({ service }: { service: Build }) {
  return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={artwork[service].ink} strokeWidth="1.7" strokeLinejoin="round"><path d={artwork[service].path} /></svg>;
}

export function ServiceArtwork({ service }: { service: Build }) {
  return <Image src={`/services/${service}.webp`} width={1000} height={667} sizes="(min-width: 900px) 36vw, (min-width: 640px) 48vw, 92vw"
    alt={artwork[service].alt} className="aspect-[3/2] h-auto w-full object-cover" />;
}

export function ServiceOffers() {
  return (
    <>
      <div className="grid gap-x-5 gap-y-8 sm:grid-cols-3">
        {services.map(service => service.key !== "care" && (
          <Link key={service.key} id={service.key} href={`/services/${service.key}`} className="group scroll-mt-28">
            <ServiceArtwork service={service.key} />
            <h3 className="mt-4 flex items-center gap-2 font-serif text-2xl leading-tight group-hover:underline decoration-1 underline-offset-4">
              <ServiceIcon service={service.key} />{service.name}
            </h3>
            <p className="mt-2 max-w-[40ch] text-sm leading-relaxed text-ink-muted">{service.description}</p>
          </Link>
        ))}
      </div>
      <div id="care" className="mt-8 flex scroll-mt-28 flex-wrap items-baseline justify-between gap-2 border-y border-paper-line py-4">
        <p className="font-medium">Ongoing care for Vanto-built sites</p>
        <Link href="/services/care" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">Explore support after launch →</Link>
      </div>
    </>
  );
}
