# Marketing Channel Audit

| Channel | Implemented | Reaches a capture path | Source attribution exists | Evidence |
|---|---|---|---|---|
| Organic search | Yes (extensive route/locality/hub SEO) | Yes — lands on pages with hero panel + callback strip | **No** | OBSERVED: no `source`/`utm` capture anywhere |
| Google Business / Maps | Yes (profiles registered in `src/data/officialProfiles.ts`) | Calls/direction requests only | **No** — GBP calls never touch the site | OBSERVED |
| Direct | Yes | Yes | No | OBSERVED |
| Referral | Yes (3 referring domains per prior Semrush evidence) | Yes | No | OBSERVED |
| Social (FB, IG, LinkedIn, YouTube, X) | Profiles linked in footer | Yes, if the visitor clicks through | No | OBSERVED |
| WhatsApp | Yes — `wa.me` links on 40+ pages | Leaves the site into WhatsApp | **No click event, no context** | OBSERVED |
| Phone | Yes — `tel:` links sitewide | Leaves the site | **No click event** | OBSERVED |
| Email | `send-contact-email` (inbound), `send-booking-notification`/`send-invoice`/`send-booking-reminder` (outbound) | Inbound email is not stored | No | OBSERVED |
| AI / LLM search | MCP v2 live with read-only tools; `llms.txt` published | Informational only — MCP performs no booking or lead action | Not technically observable | OBSERVED |
| Paid (Ads) | GA4 property `G-7RMK0VW792` present; **no Ads conversion tag or `AW-` ID found in `index.html`** | n/a | No conversion import possible | OBSERVED |

## Channel-level findings

1. **No channel is separable in the data.** Because no source field is written at booking time, every one of the 31 live bookings is channel-anonymous. Channel ROI, cost per lead and source-level conversion are **not measurable** (P0).
2. **The two highest-intent channels are the least measured.** Phone and WhatsApp are the primary CTAs on mobile route pages, and neither fires an analytics event nor passes route/service context to the receiving agent. A WhatsApp enquiry arrives as a bare phone number with no indication of which route page produced it (P0).
3. **Google Business calls bypass the site entirely** and cannot be reconciled with website demand without call tracking or a manual source question at intake (NOT DETERMINABLE from the codebase; requires owner-side GBP insight data).
4. **No paid-channel plumbing.** If paid acquisition is planned, there is currently no Ads conversion tag, no enhanced conversions and no offline conversion import — a paid campaign launched today would be unoptimisable (P1, forward-looking).
5. **AI/search channel is deliberately read-only.** MCP exposes facts, not booking actions; that is a correct design and no funnel gap is claimed here.
