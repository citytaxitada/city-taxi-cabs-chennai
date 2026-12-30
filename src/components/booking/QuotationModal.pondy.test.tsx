import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { QuotationModal } from './QuotationModal';
vi.mock('@/lib/funnelTelemetry', () => ({ trackFunnel: vi.fn() }));
vi.mock('@/components/booking/QuoteCallbackForm', () => ({ QuoteCallbackForm: () => null }));
afterEach(cleanup);
describe('Pondicherry Tempo quotation selection', () => {
  it.each([
    ['outstation-oneway', 'Chennai Airport', 'Pondicherry', 150, '₹12,600', 12600],
    ['outstation-oneway', 'Pondicherry', 'Chennai', 150, '₹12,600', 12600],
    ['outstation-roundtrip', 'Pondicherry', 'Chennai Airport', 150, '₹14,600', 14600],
    ['outstation-roundtrip', 'Chennai', 'Pondicherry', 210, '₹15,100', 15100],
  ])('selects %s %s → %s at the approved fare', (serviceType, pickup, dropoff, distance, display, fare) => {
    const select = vi.fn();
    render(<MemoryRouter><QuotationModal open onClose={() => {}} onSelectVehicle={select} distance={distance as number} serviceType={serviceType as string} adults={8} days={1} pickup={pickup} dropoff={dropoff} /></MemoryRouter>);
    const card = screen.getByText(display as string).parentElement!.parentElement!;
    fireEvent.click(within(card).getByRole('button', { name: /^Select$/ }));
    expect(select).toHaveBeenCalledWith(expect.objectContaining({ vehicle_type: 'maxi_cab' }), fare, expect.objectContaining({ total: fare, baseFare: fare, driverBata: 0, perKm: 0 }), undefined);
  });
});
