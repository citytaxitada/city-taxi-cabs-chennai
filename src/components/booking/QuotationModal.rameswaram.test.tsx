import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { QuotationModal } from "./QuotationModal";
vi.mock("@/lib/funnelTelemetry", () => ({ trackFunnel: vi.fn() }));
vi.mock("@/components/booking/QuoteCallbackForm", () => ({ QuoteCallbackForm: () => null }));

describe("Rameswaram vehicle step", () => {
  it("changes both displayed quotes and preserves the chosen road option on selection", () => {
    const select = vi.fn();
    render(<QuotationModal open onClose={() => {}} onSelectVehicle={select} distance={555} duration={600} serviceType="outstation-oneway" adults={2} pickup="Chennai" dropoff="Rameswaram" />);
    expect(screen.getByText("₹9,500")).toBeTruthy();
    expect(screen.getByText("₹13,500")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Rameswaram road route"), { target: { value: "via-madurai" } });
    expect(screen.getByText("₹10,500")).toBeTruthy();
    expect(screen.getByText("₹15,000")).toBeTruthy();
    expect(screen.getByText("610.0 km")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("button", { name: /^Select$/ })[0]);
    expect(select).toHaveBeenCalledWith(expect.objectContaining({ vehicle_type: "sedan" }), 10500, expect.objectContaining({ total: 10500, baseFare: 10500, billableKm: 610, driverBata: 0 }), "via-madurai");
    cleanup();
  });
});