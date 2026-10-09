import { describe, it, expect } from 'vitest';
import * as F from '../airportFacts';
import { AIRPORT_ANSWERS, INTERNATIONAL_AIRPORT_FAQS, INTERNATIONAL_ARRIVAL_ANSWER } from '../airportAnswers';

const all = [INTERNATIONAL_ARRIVAL_ANSWER, ...AIRPORT_ANSWERS.flatMap(a => [a.heading, a.answer, ...a.points]), ...INTERNATIONAL_AIRPORT_FAQS.flatMap(f => [f.question, f.answer])].join(' ');

describe('MAA international arrival facts', () => {
  it('standard pickup is West MLCP', () => expect(F.MAA_STANDARD_PICKUP_POINT).toBe('West MLCP'));
  it('only PRM and Senior Citizens are AAI kerb categories', () => {
    expect(F.MAA_AAI_KERB_PICKUP_CATEGORIES).toEqual(['PRM (Persons with Reduced Mobility)', 'Senior Citizens']);
  });
  it('special-assistance groups are not labelled automatic exemptions', () => {
    expect(all).not.toMatch(/(pregnant|newborn|infant|luggage|patient)[^.]{0,80}automatic(ally)? (exempt|kerb|arrival)/i);
    expect(F.MAA_SPECIAL_ASSISTANCE_LABEL).toMatch(/subject to advance confirmation/);
  });
  it('terminals are T1/T4 domestic, T2 international', () => {
    expect(F.MAA_TERMINALS.map(t => `${t.code}:${t.traffic}`)).toEqual(['T1:Domestic', 'T2:International', 'T4:Domestic']);
  });
  it('Wi-Fi fact states Indian mobile number and does not claim failure', () => {
    expect(F.MAA_WIFI_FACT).toMatch(/45 minutes/);
    expect(F.MAA_WIFI_FACT).toMatch(/Indian mobile number/);
    expect(all).not.toMatch(/wi-?fi (never|does not) work|whatsapp (always )?fails/i);
  });
  it('welcome gifts are never included in the taxi fare', () => {
    expect(F.MAA_WELCOME_CHARGE_RULE).toMatch(/not included in the taxi fare/);
  });
  it('no unimplemented card surcharge or unverified networks', () => {
    expect(all).not.toMatch(/3\.5%|4%|amex|american express|diners|discover|paypal/i);
  });
  it('no AAI partnership/endorsement claims', () => {
    expect(all).not.toMatch(/AAI (partner|authori[sz]ed|approved|endorse)/i);
  });
  it('driver details are not promised at booking time', () => {
    expect(F.DRIVER_DETAILS_SUMMARY).toMatch(/60–90 minutes before/);
  });
});
