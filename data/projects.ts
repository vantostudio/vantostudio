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
import type { ProjectGoal } from "./case-studies/types";

export type { Project, ProjectGoal, ProjectSlug } from "./case-studies/types";

export const projects = [kairos, rowanAsh, aperture, advocateDossier, littlePaws, oderaPartners, amaniKibwana];

/** The order the work index lists its groups in. */
export const goals: { key: ProjectGoal; label: string }[] = [
  { key: "sell", label: "Sell online" },
  { key: "trust", label: "Be trusted" },
  { key: "booked", label: "Get booked" },
];

/** One project per goal for the home page. */
export const featuredProjects = [kairos, oderaPartners, aperture];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
