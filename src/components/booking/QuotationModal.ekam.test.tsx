import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, cleanup, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { QuotationModal } from './QuotationModal';
vi.mock('@/lib/funnelTelemetry', () => ({ trackFunnel: vi.fn() }));
vi.mock('@/components/booking/QuoteCallbackForm', () => ({ QuoteCallbackForm: () => null }));
describe('Ekam quote selection', () => {
  it('selects the fixed Tempo one-way fare without a round-trip switch or Rameswaram option', () => {
    const select = vi.fn();
    render(<MemoryRouter><QuotationModal open onClose={() => {}} onSelectVehicle={select} distance={95} serviceType="outstation-oneway" adults={8} pickup="Chennai Airport" dropoff="Ekam Sattva Campus" /></MemoryRouter>);
    const card = screen.getByText('₹15,000').parentElement!.parentElement!;
    fireEvent.click(within(card).getByRole('button', { name: /^Select$/ }));
    expect(select).toHaveBeenCalledWith(expect.objectContaining({ vehicle_type: 'maxi_cab' }), 15000, expect.objectContaining({ total: 15000, baseFare: 15000, driverBata: 0, perKm: 0 }), undefined);
    cleanup();
  });
});
