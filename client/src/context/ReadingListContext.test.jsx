import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  ReadingListProvider,
  useReadingList,
  reducer,
} from "./ReadingListContext";

describe("ReadingListContext reducer", () => {
  const A = { id: "1", title: "Dune" };
  const B = { id: "2", title: "Neuromancer" };

  it("ADD_BOOK appends a book", () => {
    const next = reducer({ items: [] }, { type: "ADD_BOOK", payload: A });
    expect(next.items).toEqual([A]);
  });

  it("ADD_BOOK ignores duplicates by id", () => {
    const state = { items: [A] };
    const next = reducer(state, { type: "ADD_BOOK", payload: A });
    expect(next).toBe(state);
  });

  it("REMOVE_BOOK removes by id", () => {
    const next = reducer(
      { items: [A, B] },
      { type: "REMOVE_BOOK", payload: { id: "1" } }
    );
    expect(next.items).toEqual([B]);
  });

  it("CLEAR_LIST empties the list", () => {
    const next = reducer({ items: [A, B] }, { type: "CLEAR_LIST" });
    expect(next.items).toEqual([]);
  });

  it("HYDRATE replaces the list", () => {
    const next = reducer({ items: [A] }, { type: "HYDRATE", payload: [B] });
    expect(next.items).toEqual([B]);
  });

  it("unknown action returns same state", () => {
    const state = { items: [A] };
    expect(reducer(state, { type: "NOPE" })).toBe(state);
  });
});

function TestHarness() {
  const { items, count, addBook, removeBook, clearList } = useReadingList();
  return (
    <div>
      <p>count:{count}</p>
      <ul>
        {items.map((b) => (
          <li key={b.id}>{b.title}</li>
        ))}
      </ul>
      <button onClick={() => addBook({ id: "1", title: "Dune" })}>add</button>
      <button onClick={() => removeBook("1")}>remove</button>
      <button onClick={clearList}>clear</button>
    </div>
  );
}

describe("ReadingListProvider", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it("restores items from localStorage on mount", () => {
    localStorage.setItem(
      "readingList",
      JSON.stringify([{ id: "9", title: "Moby Dick" }])
    );
    render(
      <ReadingListProvider>
        <TestHarness />
      </ReadingListProvider>
    );
    expect(screen.getByText("Moby Dick")).toBeInTheDocument();
    expect(screen.getByText("count:1")).toBeInTheDocument();
  });

  it("persists items to localStorage when they change", async () => {
    const user = userEvent.setup();
    render(
      <ReadingListProvider>
        <TestHarness />
      </ReadingListProvider>
    );
    await user.click(screen.getByText("add"));
    expect(JSON.parse(localStorage.getItem("readingList"))).toEqual([
      { id: "1", title: "Dune" },
    ]);
    expect(screen.getByText("count:1")).toBeInTheDocument();
  });

  it("removeBook removes and re-persists", async () => {
    localStorage.setItem(
      "readingList",
      JSON.stringify([{ id: "1", title: "Dune" }])
    );
    const user = userEvent.setup();
    render(
      <ReadingListProvider>
        <TestHarness />
      </ReadingListProvider>
    );
    await user.click(screen.getByText("remove"));
    expect(screen.getByText("count:0")).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem("readingList"))).toEqual([]);
  });

  it("clearList empties storage", async () => {
    localStorage.setItem(
      "readingList",
      JSON.stringify([{ id: "1", title: "Dune" }])
    );
    const user = userEvent.setup();
    render(
      <ReadingListProvider>
        <TestHarness />
      </ReadingListProvider>
    );
    await user.click(screen.getByText("clear"));
    expect(screen.getByText("count:0")).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem("readingList"))).toEqual([]);
  });

  it("useReadingList throws outside provider", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<TestHarness />)).toThrow(
      /must be used within ReadingListProvider/
    );
    spy.mockRestore();
  });
});