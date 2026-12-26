import { Link } from 'react-router-dom';
import { EKAM_HEADING, EKAM_PRICE_ANSWER, EKAM_CAMPUS_NOTE, EKAM_ARRIVAL_NOTE, EKAM_PAYMENT_NOTE, EKAM_LINKS, EKAM_SOURCES } from '@/data/ekamFacts';
export default function EkamHubBlock() {
  return <section className="container py-6" aria-label={EKAM_HEADING}>
    <h2 className="text-2xl font-bold mb-3">{EKAM_HEADING}</h2>
    {[EKAM_PRICE_ANSWER, EKAM_CAMPUS_NOTE, EKAM_ARRIVAL_NOTE, EKAM_PAYMENT_NOTE].map(text => <p key={text} className="text-muted-foreground mb-3">{text}</p>)}
    <nav aria-label="Ekam regional connections"><ul className="flex flex-wrap gap-x-4 gap-y-1">{EKAM_LINKS.map(l => <li key={l.href}><Link className="text-primary underline inline-flex items-center min-h-[48px]" to={l.href}>{l.label}</Link></li>)}</ul></nav>
    <h3 className="font-semibold mt-3">Campus information sources</h3><ul>{EKAM_SOURCES.map(l => <li key={l.href}><a className="text-primary underline inline-flex items-center min-h-[48px]" href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a></li>)}</ul>
  </section>;
}
