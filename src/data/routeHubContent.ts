import { businessFacts } from './businessFacts';

export interface RouteHubContent {
  path: string;
  name: string;
  aliases: string[];
  heading: string;
  intro: string;
  sections: { heading: string; answer: string; points: string[] }[];
  faqs: { question: string; answer: string }[];
  links: { label: string; href: string }[];
  sources: { label: string; href: string }[];
}

export const routeHubQuoteUrl = (hub: RouteHubContent) =>
  `https://wa.me/${businessFacts.phoneE164.replace('+', '')}?text=${encodeURIComponent(`Please confirm a ${hub.name} taxi quote: pickup, drop, date, passengers, luggage and return journey.`)}`;

export const routeHubPlaceSchema = (hub: RouteHubContent) => ({
  '@type': 'City', '@id': `${businessFacts.website}${hub.path}#destination`,
  name: hub.name, alternateName: hub.aliases,
});

const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));

/** The same passages and links as RouteHubBlock; no browser dependencies. */
export function renderRouteHubHtml(hub: RouteHubContent): string {
  return `<section aria-label="${esc(hub.heading)}"><h2>${esc(hub.heading)}</h2><p>${esc(hub.intro)}</p>${hub.sections.map(s => `<section><h3>${esc(s.heading)}</h3><p>${esc(s.answer)}</p><ul>${s.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></section>`).join('')}<h3>${esc(hub.name)} journey questions</h3><dl>${hub.faqs.map(f => `<dt>${esc(f.question)}</dt><dd>${esc(f.answer)}</dd>`).join('')}</dl><nav aria-label="${esc(hub.name)} connections"><ul>${hub.links.map(l => `<li><a href="${esc(`${businessFacts.website}${l.href}`)}">${esc(l.label)}</a></li>`).join('')}</ul></nav><h3>Official visitor information</h3><ul>${hub.sources.map(s => `<li><a href="${esc(s.href)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a></li>`).join('')}</ul><p>Visitor hours, tickets and transport schedules can change. Confirm with the official operator before departure.</p><a href="${esc(routeHubQuoteUrl(hub))}" target="_blank" rel="noopener noreferrer">Confirm ${esc(hub.name)} trip on WhatsApp</a></section>`;
}