import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import SiteSearchDialog from "./SiteSearchDialog";

vi.mock("@/lib/search/siteSearchIndex", () => ({
  SEARCH_INDEX: Array.from({ length: 45 }),
  searchSite: (q: string, limit: number) => q.length < 2 ? [] : Array.from({ length: q === "local" ? 32 : 45 }, (_, i) => ({
    label: `Destination ${i}`, href: `/destination-${i}`, group: i < 2 ? "Pages" : "Areas",
  })).slice(0, limit),
}));

const scrollIntoView = vi.fn();
beforeEach(() => { HTMLElement.prototype.scrollIntoView = scrollIntoView; scrollIntoView.mockClear(); });
afterEach(cleanup);

function openSearch() {
  const onOpenChange = vi.fn();
  render(<MemoryRouter><SiteSearchDialog open onOpenChange={onOpenChange} /></MemoryRouter>);
  const input = screen.getByRole("combobox", { name: "Search the website" });
  fireEvent.change(input, { target: { value: "local" } });
  return { input, onOpenChange };
}

describe("site search navigation", () => {
  it("renders all 32 matches, including all area results, with an accurate count", () => {
    openSearch();
    expect(screen.getAllByRole("option")).toHaveLength(32);
    expect(screen.getByRole("status")).toHaveTextContent("32 results");
  });
  it("does not truncate searches with more than 40 matches", () => {
    const { input } = openSearch();
    fireEvent.change(input, { target: { value: "chennai" } });
    expect(screen.getAllByRole("option")).toHaveLength(45);
    expect(screen.getByRole("status")).toHaveTextContent("45 results");
  });
  it("wraps in both directions and scrolls the selected result into view", () => {
    const { input } = openSearch();
    fireEvent.keyDown(input, { key: "ArrowUp" });
    expect(input).toHaveAttribute("aria-activedescendant", "ss-opt-31");
    expect(scrollIntoView).toHaveBeenCalledWith({ block: "nearest", behavior: "instant" });
    fireEvent.keyDown(input, { key: "ArrowDown" });
    expect(input).toHaveAttribute("aria-activedescendant", "ss-opt-0");
  });
  it("handles arrows from a result button and Enter opens the selected match", () => {
    const { input, onOpenChange } = openSearch();
    const button = screen.getByRole("button", { name: "Destination 0" });
    button.focus();
    fireEvent.keyDown(button, { key: "ArrowDown" });
    expect(input).toHaveFocus();
    expect(input).toHaveAttribute("aria-activedescendant", "ss-opt-1");
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
  it("does not auto-scroll on mouse movement and resets selection for a new query", () => {
    const { input } = openSearch();
    fireEvent.mouseMove(screen.getByRole("button", { name: "Destination 20" }));
    expect(scrollIntoView).not.toHaveBeenCalled();
    fireEvent.change(input, { target: { value: "chennai" } });
    expect(input).toHaveAttribute("aria-activedescendant", "ss-opt-0");
  });
});