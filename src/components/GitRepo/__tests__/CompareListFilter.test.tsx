import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";
import CompareListFilter from "../CompareListFilter";

describe("CompareListFilter", () => {
  it("toggles sort direction from the icon button", () => {
    const onSortOrderChange = vi.fn();
    const { rerender } = render(
      <CompareListFilter
        sortOrder={1}
        onSortPropertyChange={() => {}}
        onSortOrderChange={onSortOrderChange}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Sort ascending" }));
    expect(onSortOrderChange).toHaveBeenCalledWith(-1);

    rerender(
      <CompareListFilter
        sortOrder={-1}
        onSortPropertyChange={() => {}}
        onSortOrderChange={onSortOrderChange}
      />
    );
    fireEvent.click(screen.getByRole("button", { name: "Sort descending" }));
    expect(onSortOrderChange).toHaveBeenLastCalledWith(1);
  });

  it("forwards the selected metric", () => {
    const onSortPropertyChange = vi.fn();
    render(
      <CompareListFilter
        sortOrder={1}
        onSortPropertyChange={onSortPropertyChange}
        onSortOrderChange={() => {}}
      />
    );

    fireEvent.change(screen.getByRole("combobox", { name: "Sort repositories by" }), {
      target: { value: "forks_count" },
    });
    expect(onSortPropertyChange).toHaveBeenCalled();
  });
});
