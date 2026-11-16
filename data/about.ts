export const values = [
  ["01", "Clarity before decoration", "We start with your business, your customers, and what the site has to help them do."],
  ["02", "Fast and easy to use", "Animation and detail add character, but never slow the site down or get in the way of the next step."],
  ["03", "One person in charge", "Every project has one lead who makes the decisions and keeps you updated."],
] as const;

export const buildSteps = [
  ["STEP 01", "btb-wireframe", "Structure", "Who the site is for, which pages it needs and what each one must do.", "1–3 days"],
  ["STEP 02", "btb-design", "Design", "The look: type, colour, images and how things move, shown to you before any code.", "3 days – 2 weeks"],
  ["STEP 03", "btb-code", "Build", "The approved design becomes a working site, tested on phones, tablets and computers.", "1–5 weeks"],
  ["STEP 04", "btb-launch", "Launch", "Live on your domain, with final checks, handover and a plan for support.", "1–3 days"],
] as const;

/** Matches the timings given in the home FAQ. */
export const buildTotals = "A website usually takes two to four weeks. A store or an AI assistant takes four to eight.";
