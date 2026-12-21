import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { businessFacts } from '@/data/businessFacts';
import { chennaiLocalities } from '@/data/chennaiLocalities';
import { availabilityViolations, auditAvailability } from '../../../scripts/audit-availability-wording.mjs';

// These exercise the publication guard rather than snapshotting page copy.
describe('availability publication policy', () => {
  it('rejects unrestricted instant dispatch promises', () => {
    expect(availabilityViolations('Driver is positioned 15 minutes before landing.')).toEqual([
      { line: 1, rule: 'no-instant-dispatch-promise' },
    ]);
    const subject = 'Receive driver details';
    const invalidDeadline = 'within 2 minutes.';
    expect(availabilityViolations(`${subject} ${invalidDeadline}`)).toHaveLength(1);
  });
  it('rejects 24-hour human helplines', () => {
    expect(availabilityViolations('Call our 24/7 helpline.')).toEqual([
      { line: 1, rule: 'human-support-hours' },
    ]);
  });
  it('requires desk hours for the owner-confirmed five-minute callback promise', () => {
    expect(availabilityViolations('We will call you within 5 minutes.')).toHaveLength(1);
    expect(availabilityViolations('We will call you within 5 minutes during 05:00–22:00 IST; overnight requests reviewed from 05:00.')).toEqual([]);
  });
  it('requires advance booking for operations but allows approved title hooks and on-request vehicle equipment', () => {
    expect(availabilityViolations('City Cabs operates 24/7 in Anna Nagar.')).toHaveLength(1);
    expect(availabilityViolations('City Cabs operates 24/7 on advance booking.')).toEqual([]);
    expect(availabilityViolations('title: "Chennai to Hosur Taxi | 24/7 One Way Cab"')).toEqual([]);
    expect(availabilityViolations('18+1, 21+1 and 24+1 on demand, subject to availability.')).toEqual([]);
  });
  it('uses advance reservation in all locality 24/7 answers', () => {
    for (const locality of chennaiLocalities) {
      for (const faq of locality.faqs ?? []) {
        if (faq.answer.includes('24/7')) expect(faq.answer).toMatch(/advance|pre-book/i);
      }
    }
  });
  it('preserves the authoritative desk and overnight assistant hours', () => {
    expect(businessFacts.hoursOfOperation).toContain('05:00–22:00');
    expect(businessFacts.hoursOfOperation).toContain('22:01–04:59 AI support');
    const instructions = readFileSync('supabase/functions/chatbot/index.ts', 'utf8');
    expect(instructions).toContain('Human dispatch/support 05:00-22:00 IST');
    expect(instructions).toContain('Never claim 24/7 human support');
  });
  it('checks every public source through the build-only guard', () => {
    expect(() => auditAvailability()).not.toThrow();
  });
});
