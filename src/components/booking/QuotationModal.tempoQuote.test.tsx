import { describe, it, expect, vi } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { QuotationModal } from './QuotationModal';
vi.mock('@/lib/funnelTelemetry', () => ({ trackFunnel: vi.fn() }));
vi.mock('@/components/booking/QuoteCallbackForm', () => ({ QuoteCallbackForm: () => null }));

const show = (rentalPackage: string) =>
  render(<MemoryRouter><QuotationModal open onClose={() => {}} onSelectVehicle={vi.fn()} distance={0} serviceType="local-cab" rentalPackage={rentalPackage} adults={10} pickup="T Nagar, Chennai" dropoff="" /></MemoryRouter>);

describe('Tempo Traveller local packages in the quote step', () => {
  it.each(['9hr-90km', '10hr-100km', '11hr-110km'])('%s bills Tempo as 12 hr / 120 km at ₹10,500', (key) => {
    show(key);
    expect(screen.queryByTestId('quote-on-request')).toBeNull();
    expect(screen.getByText('₹10,500')).toBeTruthy();
    expect(screen.getByText('Tempo Traveller bookings over 8 hours are billed as the 12 hours / 120 km package at ₹10,500.')).toBeTruthy();
    cleanup();
  });
  it('8 hr and 12 hr show the owner prices', () => {
    show('8hr-80km');
    expect(screen.getByText('₹7,000')).toBeTruthy();
    expect(screen.queryByTestId('quote-on-request')).toBeNull();
    cleanup();
    show('12hr-120km');
    expect(screen.getByText('₹10,500')).toBeTruthy();
    cleanup();
  });
});
