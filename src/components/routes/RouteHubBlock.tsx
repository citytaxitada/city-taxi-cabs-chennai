import { lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { routeHubPlaceSchema, routeHubQuoteUrl, type RouteHubContent } from '@/data/routeHubContent';

function HubContent({ hub }: { hub: RouteHubContent }) {
  return (
    <section className="container px-4 py-6 space-y-4" aria-labelledby="route-hub-heading">
      <Helmet><script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', ...routeHubPlaceSchema(hub) }).replace(/</g, '\\u003c')}</script></Helmet>
      <h2 id="route-hub-heading" className="text-2xl font-bold">{hub.heading}</h2>
      <p className="text-muted-foreground">{hub.intro}</p>
      <div className="grid gap-4 md:grid-cols-2">
        {hub.sections.map(s => <section key={s.heading} className="rounded-lg border bg-card p-4 space-y-2">
          <h3 className="font-semibold text-lg">{s.heading}</h3>
          <p className="text-sm text-muted-foreground">{s.answer}</p>
          <ul className="list-disc pl-5 space-y-2 text-sm">{s.points.map(p => <li key={p}>{p}</li>)}</ul>
        </section>)}
      </div>
      <h3 className="text-xl font-semibold">{hub.name} journey questions</h3>
      <dl className="space-y-3">{hub.faqs.map(f => <div key={f.question}><dt className="font-medium">{f.question}</dt><dd className="text-sm text-muted-foreground">{f.answer}</dd></div>)}</dl>
      <nav aria-label={`${hub.name} connections`}><ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">{hub.links.map(l => <li key={l.href}><Link to={l.href} className="flex min-h-12 items-center rounded-md border px-3 text-sm text-primary underline">{l.label}</Link></li>)}</ul></nav>
      <h3 className="font-semibold">Official visitor information</h3>
      <ul className="flex flex-wrap gap-x-4">{hub.sources.map(s => <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center text-sm text-primary underline">{s.label}</a></li>)}</ul>
      <p className="text-sm text-muted-foreground">Visitor hours, tickets and transport schedules can change. Confirm with the official operator before departure.</p>
      <a href={routeHubQuoteUrl(hub)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-md bg-primary px-4 font-medium text-primary-foreground">Confirm {hub.name} trip on WhatsApp</a>
    </section>
  );
}

// Each destination loads only its own data; the homepage never imports this block.
const Bangalore = lazy(() => import('@/data/bangaloreHubContent').then(m => ({ default: () => <HubContent hub={m.default} /> })));
const Kanchipuram = lazy(() => import('@/data/kanchipuramHubContent').then(m => ({ default: () => <HubContent hub={m.default} /> })));
const Pondicherry = lazy(() => import('@/data/pondyRoundTripContent').then(m => ({ default: () => <HubContent hub={m.default} /> })));

export default function RouteHubBlock({ slug }: { slug: string }) {
  const Content = slug === 'chennai-to-bangalore-taxi' ? Bangalore : slug === 'chennai-to-kanchipuram-taxi' ? Kanchipuram : slug === 'chennai-to-pondicherry-round-trip-taxi' ? Pondicherry : null;
  return Content ? <Suspense fallback={<div className="min-h-64" aria-hidden="true" />}><Content /></Suspense> : null;
}