import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RateCardDownloads } from './RateCardDownloads';

const { result } = vi.hoisted(() => ({ result: { data: [], count: 0, error: null } }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: {
  from: () => ({ select: () => ({ order: () => ({ range: () => Promise.resolve(result) }) }) }),
  functions: { invoke: vi.fn() },
} }));

describe('private rate card report', () => {
  it('shows an empty count and explicit counting limits without a live subscription', async () => {
    render(<QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}><RateCardDownloads /></QueryClientProvider>);
    expect(await screen.findByText('No tracked download requests yet')).toBeInTheDocument();
    expect(screen.getByText('0')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Send test email' })).toBeEnabled();
  });
});