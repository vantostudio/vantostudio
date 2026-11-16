# Outstanding work

Everything here came out of a full site audit. The technical items from that
audit are done and shipped — what remains is either a decision, an account
action, or content only you can write.

Last updated: 14 November 2026

---

## 1. Blocked on you — do these first

### Restore Brieshon hosting
`brieshon.co.ke` returns no response. DNS resolves to Cloudflare
(`104.21.0.118`, `172.67.150.238`) but the origin refuses every connection, so
this is a lapsed origin host, not a domain problem.

**Why it matters more than anything else here:** it is the only real,
client-facing, production product in the portfolio. With it offline, every
visible project is a self-initiated concept — a prospect reads that as "nobody
has ever paid this person." Restoring it does more for credibility than any
other item on this list.

**To bring it back once hosting is paid:**
1. In `data/projects.ts`, add `brieshon` back to the `projects` array and drop
   the `eslint-disable` line above the import.
2. Re-shoot its screenshots at the current framing so it matches the others:
   `node capture.mjs brieshon` (see §5).
3. The work page count and sitemap update themselves — both derive from the
   `projects` array.

### Create the hello@vanto.studio mailbox
Until the mailbox exists the site shows and delivers to the Gmail address in
`data/site.ts` (`site.email`) and `CONTACT_TO_EMAIL`. Once `hello@vanto.studio`
exists (a forward to Gmail is enough), change those two values back to it.

### Verify vanto.studio in Resend
`CONTACT_FROM_EMAIL` currently points at `hello@vanto.studio`, which only works
once `vanto.studio` is a verified sending domain in Resend (SPF + DKIM records).
Until then the contact form's email delivery will fail in production.

The sandbox sender `onboarding@resend.dev` works for testing but **only delivers
to the address that owns the Resend account** — it is not a production fallback.

### Enable Web Analytics in the Vercel dashboard
The code is wired (`@vercel/analytics`, `<Analytics />` in the root layout) and
verified working. The dashboard toggle is not flipped.

Project → Analytics → Enable. Page-view analytics are available on Hobby, but
the custom conversion events wired into the site require a Vercel Pro or
Enterprise plan. Without that plan, page views still work but the conversion
event panel will not populate.

---

## 2. Pricing — decided 15 November 2026: no published prices

Every service is quote-based. The site shows no figures anywhere: the Services
page explains how a quote works (three questions, a short conversation, then
scope, timeline and price in writing on WhatsApp or email), and the assistant
is instructed never to name or estimate a price.

This replaces the earlier "From KES 10,000" floor on the entry website tier and
the three pricing cards, both removed in the redesign.

Revisit if enquiries arrive that are clearly a poor fit on budget: a floor on
one service is the usual fix, at the cost of the simplicity above.

---

## 3. Content that needs writing

### Real testimonials
The component is built and wired into the home page. It renders nothing while
the array is empty, so the site never shows an empty shell.

Add entries to `data/testimonials.ts`. Each needs a real quote, a real name,
role, company, and a `source` field (`"Email, Mar 2026"`) so every quote stays
traceable.

**How to collect usable ones:** after handover, ask two questions —
*"What was the situation before?"* and *"What changed?"* — and use the answer
verbatim. Specific beats glowing. One real quote is a transformative jump from
zero.

Never write these on a client's behalf. Fabricated endorsements are illegal in
most markets you would sell into, and they are checkable — a prospect who
verifies one invented name stops believing the genuine work too.

### Availability signal
Something like *"Taking on two projects for Q1"*. It does three jobs at once:
creates urgency, implies demand, and sets expectations. The footer eyebrow is
already a prop (`footerProps.eyebrow`), so this is close to a one-line change.

### Social links
There are currently none anywhere on the site. For an independent studio these
are the trust-and-discovery layer, and their absence reads as no footprint. If
LinkedIn / Instagram / Dribbble exist, they belong in the footer.

### A takeaway artifact
A one-page PDF — *"What to prepare before a website project"* — captures email
addresses from people who are interested but not ready to enquire. Right now the
only conversion path on the site is a 4-step commitment.

### Writing / insights
The main organic acquisition channel for an independent studio. You already have
formed opinions sitting in the site copy ("clarity before decoration", "the
message leads") that are going unused as article premises.

---

## 4. Palette — two colours, one fixed look

**Stone and forest.** The site no longer follows the device's light or dark
setting; every visitor sees the same thing. Set on 14 November 2026.

| Role | Value | Where |
| --- | --- | --- |
| Stone (base) | `#e8e5dc` | Page background |
| Stone (reading) | `#f2f0ea` | Work, services, pricing, case-study text |
| Forest | `#17322b` | All copy, buttons, the nav bar, the footer |
| Leaf | `#2c6a54` on stone, `#a9d0bb` on forest | The logo dot, one italic word per headline, focus rings, error text |

Everything lives in the `@theme` block at the top of `app/styles/globals.css`.
Sage and terracotta are gone, and section labels, numbers, dashes, and links
are forest at reduced strength rather than an accent colour.

**To put something on forest**, add the `surface-deep` class to its container.
Copy, borders, and buttons inside flip automatically (buttons turn stone). The
nav bar, the footer, and the case-study closing section use it.

**To try a different palette**, change the values in `@theme`, `:root`, and
`.surface-deep`, then re-tint the hero artwork to match:

```
tools/tint-hero.sh "#base #pale #mid #light #highlight"
```

The script maps the original artwork (`tools/art/hero-source.webp`) through
those five stops and writes `public/art/hero-stone.webp`. The hero's glow,
shard, and orbit colours are literals in `components/home/HeroBackdrop.tsx` and
`HeroOrbitalField.tsx`, as are the favicon and share-image colours in `app/`.

Contrast: forest on stone is 11:1. Faint copy never drops below 72% forest,
which holds 4.5:1 on the base stone; leaf text is 5:1 on stone and 8:1 on
forest.

---

## 4. Judgement calls worth revisiting

### Legal is now 3 of 5 projects
Odera & Partners, Amani Kibwana, and Advocate Dossier are all legal-sector.
That reads as **specialisation** if deliberate, or as **narrow range** if not.
Worth weighing when choosing the next build — a second commerce or hospitality
piece would rebalance it.

### Kenya references in case study copy
Positioning copy across the site now says "working worldwide". Three case
studies still mention Kenya in their descriptions (Brieshon "built for Kenya",
Odera as a Kenyan firm, Little Paws as a Kenyan nursery). These were left
deliberately — they are factual descriptions of what those projects are, and
they read as *client markets* rather than a limit on who you serve. Revisit only
if the international positioning needs to be harder.

### metadataBase is hardcoded
`app/layout.tsx` sets `metadataBase: new URL("https://vanto.studio")`. If you
attach a different production domain in Vercel, OG and canonical URLs will point
at the wrong host. Change it there if the domain changes.

---

## 5. The screenshot / scroll-video tool

Project imagery is captured with a Playwright script rather than by hand, so
every project is framed identically.

**Specification** (all existing assets match this):
- Stills: 2400×1350 webp, quality 82, captured at a 1600px CSS viewport
- Scroll videos: VP9 webm, 1280×720, 12fps, exactly 6.000s (72 frames)

**Usage:**
```
node capture.mjs                      # all configured sites
node capture.mjs <site>               # one site
node capture.mjs <site> --video-only  # re-encode the scroll video only
node capture.mjs <site> --crf=40      # tune video size (higher = smaller)
```

Requires `playwright-core` and a system Chrome at `/usr/bin/google-chrome-stable`,
plus `ffmpeg` and ImageMagick for encoding.

Note: Aperture deliberately has **no** scroll video — it shows a static poster
while the others move.

---

## 6. Done — for reference

Nothing below needs action. Recorded so the audit is not repeated.

- Git initialised, remote set to the `github-vanto` SSH host alias
- Kenya → "working worldwide" across all positioning copy and metadata
- Mobile process carousel fixed (was unscrollable below 768px)
- Menu: outside-tap dismiss, scroll lock, 44px close target, Escape, route change
- FAQ closed by default; home trimmed from 8 sections to 6
- Two new projects: Aperture, Advocate Dossier
- Case study outcomes rewritten as results; `whyBuilt` added to every concept
- Browser-chrome frame replaced with a clean figure + caption
- Contact form: real `<form>`, native radios, Enter-to-submit, autofill,
  `aria-live` step announcements, progressbar ARIA, sessionStorage persistence
- Skip-to-content link on every page
- OG image, favicon, apple icon, openGraph + twitter metadata
- sitemap.xml, robots.txt, JSON-LD (ProfessionalService + Person + WebSite)
- Privacy policy at `/privacy`, linked in the footer
- Vercel Web Analytics wired
- Contact details centralised in `data/site.ts`
