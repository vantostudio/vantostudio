import { advocateDossier } from "./case-studies/advocate-dossier";
import { amaniKibwana } from "./case-studies/amani-kibwana";
import { aperture } from "./case-studies/aperture";
import { kairos } from "./case-studies/kairos";
// Brieshon is paused while its hosting is renewed — restore it to `projects` below
// (and drop the eslint-disable) once brieshon.co.ke is serving again.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { brieshon } from "./case-studies/brieshon";
import { littlePaws } from "./case-studies/little-paws";
import { oderaPartners } from "./case-studies/odera-partners";
import { rowanAsh } from "./case-studies/rowan-ash";
import { streetmart } from "./case-studies/streetmart";
import type { Project, ProjectGoal } from "./case-studies/types";

export type { Project, ProjectGoal, ProjectSlug } from "./case-studies/types";

/** Client work leads; the studio's concepts follow. */
export const projects = [streetmart, kairos, rowanAsh, aperture, advocateDossier, littlePaws, oderaPartners, amaniKibwana];

/** The order the work index lists its groups in. */
export const goals: { key: ProjectGoal; label: string }[] = [
  { key: "sell", label: "Sell online" },
  { key: "trust", label: "Build trust" },
  { key: "booked", label: "Get booked" },
];

/** One project per goal for the home page. */
export const featuredProjects = [
  { project: streetmart, caption: "Laundry booking and WhatsApp ordering" },
  { project: kairos, caption: "An online shop for mechanical watches" },
  { project: oderaPartners, caption: "A website for a commercial law firm" },
];

/** How each kind of project is labelled wherever it is shown. */
export const kindLabels: Record<Project["kind"], string> = {
  concept: "Concept",
  product: "Studio product",
  client: "Client project",
};

/**
 * Flip to true once every concept is served from its own vanto.studio
 * subdomain (`<slug>.vanto.studio`). Until then a concept links to its working
 * preview and shows no address, rather than one that does not resolve.
 */
export const conceptDomainsLive = false;

/** The address shown under a project's preview, and where its link goes. */
export function previewOf(project: Project) {
  if (project.kind !== "concept") return { label: project.domain, href: project.href };
  const domain = `${project.slug}.vanto.studio`;
  return conceptDomainsLive ? { label: domain, href: `https://${domain}` } : { label: "Live preview", href: project.href };
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
