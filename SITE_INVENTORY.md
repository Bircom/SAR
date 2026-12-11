# Jodidaar Youth Foundation (formerly BIRCOM SAR) site — content inventory & rebuild notes

**Recorded:** 2026-05-15 (updated with operations-status, disclaimer policy, donate URL architecture)  
**Purpose:** Master record of all public content, legal disclaimers, and intentions before React/mobile-first rebuild (same approach as other bircom.insight sites).

---

## Operations status & disclaimer policy (required — show first on site)

### Primary message (must appear at the very beginning of every page view)

**Jodidaar Youth Foundation (formerly Bircom Search and Rescue Foundation) has not commenced operational services.** We are still in the process of setting ourselves up — organising governance, permissions, funding, equipment, volunteers, and systems. **Nothing on this site should be read as a promise that rescue, evacuation, coordination, or emergency response is available today.**

Descriptions of mission, services, “how it works,” hubs, apps, beacons, training, and similar content are **statements of intention and planned direction only**. They describe what we hope to build and offer **once** operations begin; they are **not** descriptions of live capabilities unless and until we publish a separate notice that specific services have started.

### Relationship to [bircom.in](https://bircom.in/) disclaimer

The Foundation also supports community learning through [bircom.in](https://bircom.in/) (paragliding / Meshtastic / LoRa in Bir). That site’s safety disclaimer applies there. **This SAR site uses the same underlying legal posture**, adapted for the Foundation’s own website:

- **Reference:** [bircom.in — safety disclaimer](https://bircom.in/#disclaimer) (wording source; last updated there **11 May 2026**).
- **Shared principle:** Bircom.in, Bircom, and Jodidaar Youth Foundation (formerly Bircom Search and Rescue Foundation) are **not** an emergency response service, rescue agency, air-traffic authority, aviation regulator, or medical service, and **do not guarantee rescue**.
- **SAR-specific addition:** On **sar.bircom.in**, we additionally state that **operational SAR services have not started**; the site is for transparency about our non-profit status, plans, and how to contact or support us during setup.

### Full disclaimer text (for sar.bircom.in — implement on site & in React rebuild)

Use the block below (or equivalent UI) on the live site. Wording is aligned with bircom.in’s disclaimer; SAR- and pre-operational clauses are added.

#### 1. Pre-operational status (SAR site — lead section)

Jodidaar Youth Foundation (formerly Bircom Search and Rescue Foundation) is a Section 8 non-profit company registered in India (CIN U88900UP2025NPL229680). We received our non-profit licence and related permissions on **8 August 2025** and are still organising. **Our search-and-rescue, evacuation, coordination, and related operational services have not commenced.** This website describes our aims and preparation only. Do not rely on this site or the Foundation for emergency help until we announce that specific services are operational.

#### 2. Not an emergency or rescue service (from bircom.in disclaimer)

Jodidaar Youth Foundation (formerly Bircom Search and Rescue Foundation), Bircom, and bircom.in are not an emergency response service, rescue agency, air-traffic authority, aviation regulator, medical service, or guarantee of rescue. **In an emergency, contact official emergency services, local authorities, and your established rescue contacts immediately.** Do not wait for or depend on the Foundation, this website, or any community network.

#### 3. Intended services are not yet offered

Any mention of 24/7 lines, helicopter evacuation, ambulances, remote tracking, coordination centres, apps, beacons, community hubs, training programmes, or volunteer deployment describes **future intentions**, not current offers. Capabilities will only exist after we complete setup, approvals, partnerships, and public notice.

#### 4. Use at your own risk

- Search and rescue, evacuation, paragliding, mountain travel, remote-area activity, and related situations involve inherent risks, including serious injury or death.
- You remain fully responsible for your training, equipment, weather decisions, route and flight planning, insurance, emergency planning, and compliance with local rules.
- Do not rely on this site, any future Foundation service, tracker data, Meshtastic, LoRa devices, or any community network as your only safety system.
- Use of any information, device, software, tracker, map, antenna, relay, or network mentioned here or linked from here is entirely at your own risk.

#### 5. No warranty or guarantee

- Information on this site is for general awareness and organisational transparency only. It is not professional, technical, aviation, medical, legal, or rescue advice.
- All information is provided on an **as-is** and **as-available** basis.
- No guarantee is made about accuracy, completeness, timeliness, location accuracy, message delivery, network coverage, device performance, battery life, firmware behaviour, map data, or rescue outcomes.
- Radio links, GPS, batteries, phones, internet services, trackers, maps, software, weather, terrain, and human response can all fail or be delayed.

#### 6. Third-party tools and links

Meshtastic, Meshtastic.org, device manufacturers, firmware, apps, maps, trackers, hosting services, banks, and external websites are independent third-party systems. Jodidaar Youth Foundation (formerly Bircom Search and Rescue Foundation) does not control or warrant them and is not responsible for their content, availability, performance, security, updates, or errors.

#### 7. No duty to monitor

Nothing on this site creates a duty or obligation for Jodidaar Youth Foundation (formerly Bircom Search and Rescue Foundation), bircom.in, or any community participant to monitor flights, messages, locations, tracker data, devices, relays, emergencies, distress calls, or rescue operations.

#### 8. Limitation of liability

To the fullest extent permitted by applicable law, Jodidaar Youth Foundation (formerly Bircom Search and Rescue Foundation), bircom.in, Bircom, its directors, members, volunteers, contributors, donors, supporters, and community participants shall not be liable for any injury, death, loss, damage, claim, delay, failed communication, failed or delayed rescue, inaccurate location, data error, device failure, network failure, reliance on information, or use or inability to use any tool, link, device, software, tracker, or community network mentioned on or linked from this site.

Nothing in this disclaimer is intended to exclude liability where such exclusion is not permitted by law.

**Disclaimer last updated (SAR site policy record):** 15 May 2026.

---

## Project intent

- **Remake** `sar.bircom.in` as a **phone-first React** site (pattern used on earlier **bircom.insight** properties).
- **Current stack:** static `index.html` + `style.css`, GitHub Pages (`CNAME` → `sar.bircom.in`).
- **Connected property:** `donate.bircom.in` → redirects to `/donate.html` (donation-focused copy + tax/80G details). See **Donation URL architecture** below — this subdomain stays **separate** by design.

---

## Donation URL architecture (intention — keep separate)

**It is our intention to keep [donate.bircom.in](https://donate.bircom.in/) on a separate URL from sar.bircom.in**, now and after the React rebuild.

| Site | Role |
|------|------|
| **sar.bircom.in** | Foundation story: mission, services (as intentions), disclaimer, contact, general awareness. May summarise how to support us and **link out** to the donate site. |
| **donate.bircom.in** | Donation-focused surface: bank details, 80G / tax wording, India vs foreign donation instructions, compliance copy, and (over time) flows that involve **banks, payment processors, and government or regulatory agencies** that collect and process funds. |

**Why separate**

- Donation handling involves **banks and other agencies** (processing, reporting, 80G, foreign-contribution rules, etc.) that are distinct from the main marketing / SAR-information site.
- A dedicated URL keeps donation legal and operational content in one place, easier to audit, update with finance/compliance, and share (QR codes, forms, bank correspondence) without mixing it into the full Foundation homepage.
- **Do not merge** donate.bircom.in into the sar.bircom.in repo or single-page app as the primary donation experience; sar.bircom.in should **point to** `https://donate.bircom.in/` (or `/donate.html`) for “donate now” and detailed payment/tax instructions.

**Current state**

- Live: `donate.bircom.in` → `/donate.html` (separate GitHub Pages / repo — not in this SAR repo).
- sar.bircom.in today includes a **summary** bank block on `#donate` for convenience; the **canonical** donation + 80G + foreign-donation policy copy remains on donate.bircom.in.

**Rebuild guidance**

- React sar site: Donate CTA → external link to **donate.bircom.in**; optional short bank summary on sar only if still desired, with “full details and tax information” on the donate subdomain.
- Any future payment gateway, UPI, or bank-integrated UI should live on **donate.bircom.in** (or paths under that host), not only on sar.bircom.in.

---

## Organisation

| Field | Value |
|--------|--------|
| Legal / display name | Jodidaar Youth Foundation (formerly Bircom Search and Rescue Foundation) |
| Short brand | Jodidaar |
| Tagline (header) | Youth Foundation |
| CIN | U88900UP2025NPL229680 |
| Non-profit status | License and permissions received **8 August 2025** (per hero card) |
| Focus | Life-saving response across India; registered non-profit |

---

## Contact

| Field | Value |
|--------|--------|
| Head office | D 313, Ram Vihar, Sector 30, Noida 201303, Uttar Pradesh, India |
| Email | support@mail.bircom.in |
| Phone | +91 9805058737 |

---

## Bank account (donations)

| Field | Value |
|--------|--------|
| Account name | Jodidaar Youth Foundation (formerly Bircom Search and Rescue Foundation) |
| Account number | 50200111781921 |
| IFSC | HDFC0001292 |
| Bank | HDFC Bank Ltd. |
| Branch | Shop No 8, B 127, Sector 41, Noida - 201303 |

### Additional (from donate.bircom.in only)

- **80G tax benefit:** Foundation has Government of India tax authority clearances for donors under **Section 80G**.
- **Unique Registration Number (80G):** `AANCB8208RF20251`
- **India donations:** Donors should **write to the Foundation** after sending money to the account above.
- **Outside India:** Donors must **contact the Foundation before sending** — prior government permission required for foreign donations.
- **Feedback:** support@mail.bircom.in

---

## Site structure & navigation

Primary nav: Mission · Services · How It Works · Get Involved · **Disclaimer** · **Donate** (CTA)

Sections (anchor IDs): `#notice` `#home` `#mission` `#services` `#how-it-works` `#get-involved` `#disclaimer` `#donate` `#contact`

**UX requirement:** `#notice` (operations-not-commenced banner) must be the **first content** inside `<main>`, before the hero.

Footer links: Mission, Services, Get Involved, Contact

---

## Page copy — sar.bircom.in

### Meta

- **Title:** Jodidaar Youth Foundation (formerly Bircom Search and Rescue Foundation)
- **Description:** Jodidaar Youth Foundation — rapid response, community hubs, tech-enabled rescue and medical evacuation.
- **Theme color:** `#0b5a76`

### Notice banner (`#notice` — first in `<main>`)

- **H2:** Important: we have not started operations yet
- Operations **not commenced**; still setting up; all below = **intentions only**
- Emergency: use official services, not Foundation
- Agree to `#disclaimer`; link to [bircom.in/#disclaimer](https://bircom.in/#disclaimer)

### Hero

- **H1:** Rapid response for people in distress — anywhere, anytime.
- **Lead:** Technology-enabled search & rescue, community emergency hubs, and medical evacuation services across India — prioritising veterans, remote communities, and anyone in urgent need.
- **Lead muted:** Planned direction only — capabilities are intentions; operational services have not started.
- **CTAs:** Become a Member → `#get-involved`; How We Work → `#how-it-works`
- **Trust bullets:** Air & Ground Evacuation · Community Hubs & Training · Personal Beacons & Secure App

### Hero sidebar card

- **H3:** We are working on 24/7 Emergency Line
- **Body:** We got our Non-profit license and permissions on 8th August 2025 and are getting organised as soon as possible.
- **Muted:** We are working on Immediate coordination for rescue and medical evacuation
- **Pills:** We are working on Helicopter Evac · We are working on Ambulance · We are working on Remote Tracking

### Mission

To locate, stabilise and transport people in distress from hard-to-access areas to appropriate care facilities, using a blend of community networks, trained responders, and technology — while preserving privacy and dignity.

### Services (What We Do)

1. **Search & Rescue Operations** — Deploy trained teams with aerial and ground assets to reach and extract people from challenging environments.
2. **Community Emergency Hubs** — Local hubs offering first-response equipment, volunteers, and secure access to the Foundation’s platform.
3. **Personal Beacons & App** — Privacy-first personal beacons and mobile app for instant alerts, location sharing and medical info access.
4. **Training & Capacity Building** — Courses for volunteers and professionals: triage, rope rescue, air evacuation basics and incident command.

### How It Works

1. **Alert** — Activate the app or beacon to send an encrypted SOS to our coordination center.
2. **Locate** — Real-time tracking and nearest hub/asset identification.
3. **Respond** — Dispatch the right asset: volunteer team, ambulance, or helicopter.
4. **Transfer** — Transport to the chosen medical facility and assist with claims & follow-up.

### Get Involved

- **Volunteer or Train** — Join volunteer network / certified training. CTA: Sign Up → `#contact`
- **Corporate Partnerships & CSR** — CSR, equipment donations, hub sponsorship. CTA: Partner With Us → `#contact`

### Disclaimer (`#disclaimer`)

Full section on site — eight subsections (pre-operational, not emergency service, intentions only, use at own risk, no warranty, third-party, no duty to monitor, limitation of liability). Source: bircom.in `DisclaimerContent` + SAR additions. See policy section at top of this file.

### Donate

- **H2:** Support Our Work
- **Copy:** Donation supports **preparation** (equipment, training, setup); operational rescue/evacuation **not yet begun**
- **CTA:** Donate Now → `#contact` (main site); bank block on same section

### Contact

- **H2:** Contact & Subscribe
- Head office + email + phone (see above)
- Subscribe form is **commented out** in HTML (name, email, message fields were planned)

### Footer

- Copyright: © {year} Jodidaar Youth Foundation (formerly Bircom Search and Rescue Foundation) — All rights reserved.
- Social block **commented out** (FB / X / IN placeholders)

---

## donate.bircom.in/donate.html (separate URL — canonical for donations)

**Host:** [https://donate.bircom.in](https://donate.bircom.in/) (separate from sar.bircom.in by intention; see **Donation URL architecture**).

- **H1:** Please donate to the Foundation
- **Intro:** Landing page for people who opted to donate.
- Repeats bank details (same as above).
- Adds 80G URN and India/foreign donation instructions (see Bank section).
- Future: bank/agency-integrated collection and processing stays on this property.

---

## Design tokens (current CSS — reuse in React)

| Token | Value |
|--------|--------|
| `--bg` | `#f7fbfd` |
| `--card` | `#ffffff` |
| `--accent` | `#0b5a76` |
| `--accent-2` | `#0f879f` |
| `--muted` | `#6b7280` |
| `--radius` | `14px` |
| `--container` | `1100px` |
| Font | Inter, system UI stack |
| Breakpoints | `900px`, `720px` (mobile nav toggle) |

Logo: inline SVG circle `#0b5a76` with white chevron/arrow mark.

---

## Repo files

| File | Role |
|------|------|
| `index.html` | Full marketing site |
| `style.css` | Layout, responsive, components |
| `CNAME` | `sar.bircom.in` |
| `README.md` | “SAR — Base Website for the Jodidaar Youth Foundation (formerly Bircom Search and Rescue Foundation)” |

---

## Rebuild checklist (when starting)

- [ ] **Prominent pre-operational notice** + full disclaimer (see policy section above); link to [bircom.in disclaimer](https://bircom.in/#disclaimer)
- [ ] React + mobile-first layout (bircom.insight pattern)
- [ ] **Keep donate.bircom.in separate** — sar Donate CTA links out; 80G / foreign-donation / bank-agency copy stays canonical on donate subdomain (do not fold into sar as primary donation app)
- [ ] Restore or replace subscribe form (currently disabled)
- [ ] Wire Donate CTAs (currently `#contact` only)
- [ ] Keep all legal identifiers (CIN, 80G URN) visible where appropriate
- [ ] Preserve brand colors and accessible typography
