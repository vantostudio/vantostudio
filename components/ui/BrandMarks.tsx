import Image from "next/image";

/**
 * Real third-party marks, used only to show what a service works with. They
 * keep their own colours and proportions — the one place the site departs
 * from stone and forest — so pass a height and nothing else.
 */
export function MpesaMark({ className = "h-5" }: { className?: string }) {
  return <Image src="/logos/mpesa.svg" alt="M-Pesa" width={502} height={184} unoptimized className={`w-auto ${className}`} />;
}

export function VisaMark({ className = "h-4", decorative = false }: { className?: string; decorative?: boolean }) {
  return <Image src="/logos/visa.svg" alt={decorative ? "" : "Visa"} width={1000} height={325} unoptimized className={`w-auto ${className}`} />;
}

export function MastercardMark({ className = "h-4" }: { className?: string }) {
  return <Image src="/logos/mastercard.svg" alt="Mastercard" width={999} height={618} unoptimized className={`w-auto ${className}`} />;
}

export function CardMarks({ className = "h-4" }: { className?: string }) {
  return (
    <span className="flex items-center gap-2">
      <VisaMark className={className} />
      <MastercardMark className={className} />
    </span>
  );
}

/** Decorative beside a label that already says "WhatsApp". */
export function WhatsAppMark({ className = "size-[18px]", label = "" }: { className?: string; label?: string }) {
  return <Image src="/logos/whatsapp.svg" alt={label} width={159} height={159} unoptimized className={`shrink-0 ${className}`} />;
}

/** Decorative beside a label that already says "Instagram". */
export function InstagramMark({ className = "size-[18px]", label = "" }: { className?: string; label?: string }) {
  return <Image src="/logos/instagram.svg" alt={label} width={24} height={24} unoptimized className={`shrink-0 ${className}`} />;
}
