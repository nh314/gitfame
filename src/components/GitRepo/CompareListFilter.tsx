import React, { SyntheticEvent } from "react";

type ChangeHandler = (event: SyntheticEvent<HTMLSelectElement>) => void;
type Props = {
  onSortPropertyChange: ChangeHandler;
  onSortOrderChange: ChangeHandler;
};

type supportedOrderPropType = {
  stargazers_count: string;
  forks_count: string;
  watchers: string;
  open_issues: string;
  [prop: string]: any;
};
export const supportedOrderProp: supportedOrderPropType = {
  stargazers_count: "Stars",
  forks_count: "Forks",
  watchers: "Watchers",
  open_issues: "Open issues"
};

export default function CompareListFilter(props: Props) {
  return (
    <div className="flex items-center justify-between mt-12 mb-6">
      <h2 className="text-2xl font-headline font-bold text-on-surface">Structural Analysis</h2>
      <div className="flex gap-2">
        <div className="flex flex-wrap items-center gap-2 text-sm text-on-surface-variant">
          <label htmlFor="sort-property" className="sr-only sm:not-sr-only">Sort by</label>
          <select id="sort-property" aria-label="Sort repositories by" className="h-9 bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 text-xs" onChange={props.onSortPropertyChange}>
            {Object.entries(supportedOrderProp).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
          <select aria-label="Sort direction" className="h-9 bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 text-xs" onChange={props.onSortOrderChange}>
            <option value="1">DESC</option>
            <option value="-1">ASC</option>
          </select>
        </div>
      </div>
    </div>
  );
}
