import React, { SyntheticEvent } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";

type ChangeHandler = (event: SyntheticEvent<HTMLSelectElement>) => void;
type Props = {
  sortOrder: number;
  onSortPropertyChange: ChangeHandler;
  onSortOrderChange: (order: number) => void;
};

export const supportedOrderProp: Record<string, string> = {
  stargazers_count: "Stars",
  forks_count: "Forks",
  watchers: "Watchers",
  open_issues: "Open issues"
};

export default function CompareListFilter({ sortOrder, onSortPropertyChange, onSortOrderChange }: Props) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mt-12 mb-6">
      <div className="flex items-center gap-2">
        <h2 className="text-2xl font-headline font-bold text-on-surface">Structural Analysis</h2>
        <button
          type="button"
          onClick={() => onSortOrderChange(sortOrder * -1)}
          aria-label={`Sort ${sortOrder === 1 ? "ascending" : "descending"}`}
          title={`Currently sorted ${sortOrder === 1 ? "descending" : "ascending"}`}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {sortOrder === 1 ? <ArrowDown size={18} /> : <ArrowUp size={18} />}
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-2 text-sm text-on-surface-variant">
          <label htmlFor="sort-property" className="sr-only sm:not-sr-only">Sort by</label>
          <select id="sort-property" aria-label="Sort repositories by" className="h-9 bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 text-xs" onChange={onSortPropertyChange}>
            {Object.entries(supportedOrderProp).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
      </div>
    </div>
  );
}
