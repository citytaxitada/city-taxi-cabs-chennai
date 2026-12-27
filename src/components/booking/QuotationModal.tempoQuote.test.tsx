import { describe, it, expect, vi } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { QuotationModal } from './QuotationModal';
vi.mock('@/lib/funnelTelemetry', () => ({ trackFunnel: vi.fn() }));
vi.mock('@/components/booking/QuoteCallbackForm', () => ({ QuoteCallbackForm: () => null }));

const show = (rentalPackage: string) =>
  render(<MemoryRouter><QuotationModal open onClose={() => {}} onSelectVehicle={vi.fn()} distance={0} serviceType="local-cab" rentalPackage={rentalPackage} adults={10} pickup="T Nagar, Chennai" dropoff="" /></MemoryRouter>);

describe('Tempo Traveller local packages in the quote step', () => {
  it('9 hr / 90 km has no published Tempo price: quote on request, no Select', () => {
    show('9hr-90km');
    expect(screen.getByTestId('quote-on-request')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Get quote on WhatsApp' })).toBeTruthy();
    expect(screen.queryByText('₹10,500')).toBeNull();
    // Sedan and SUV keep their published 9 hr prices.
    expect(screen.getByText('₹2,550')).toBeTruthy();
    expect(screen.getByText('₹3,650')).toBeTruthy();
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
