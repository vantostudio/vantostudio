export type ProjectSlug = "kairos" | "rowan-ash" | "advocate-dossier" | "aperture" | "brieshon" | "little-paws" | "odera-partners" | "amani-kibwana" | "streetmart";
/** What the client came for. The work index is grouped by this rather than by sector. */
export type ProjectGoal = "sell" | "trust" | "booked";

export type Project = {
  slug: ProjectSlug;
  index: string;
  category: string;
  goal: ProjectGoal;
  status: string;
  kind: "product" | "concept" | "client";
  name: string;
  domain: string;
  href: string;
  linkLabel: string;
  image: string;
  video?: string;
  imageAlt: string;
  description: string;
  homeDescription: string;
  tags: string[];
  facts: [string, string][];
  tagline: string;
  intro: string;
  /** Concepts only: why this was self-initiated, so R&D reads as intent rather than filler. */
  whyBuilt?: string;
  disclaimer?: string;
  meta: [string, string][];
  highlights: [string, string][];
  blocks: {
    label: string;
    image: string;
    imageAlt: string;
    title: string;
    body: string;
    /** Two lines for the case study. A block without one is not shown there:
        the opening block restates the frame already playing above it. */
    summary?: string;
  }[];
  /** The outcome in one sentence, shown large at the end of the case study. */
  result: string;
  outcome: string;
};
