import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";
import CompareList from "../CompareList";
import { GitRepo } from "../Repo";

function makeRepo(id: number, stars: number): GitRepo {
  return {
    id,
    node_id: String(id),
    name: `repo-${id}`,
    full_name: `owner/repo-${id}`,
    html_url: `https://github.com/owner/repo-${id}`,
    private: false,
    owner: { html_url: "https://github.com/owner" },
    stargazers_count: stars,
    forks_count: 0,
    watchers: 0,
    open_issues: 0,
  };
}

it("removes the selected repository by its original index after sorting", () => {
  const repos = [makeRepo(1, 5), makeRepo(2, 20)];
  const onRemoveButton = vi.fn().mockResolvedValue(repos[1]);

  render(
    <CompareList
      repos={repos}
      sortBy="stargazers_count"
      order={1}
      onRemoveButton={onRemoveButton}
      onSortPropertyChange={() => {}}
      onSortOrderChange={() => {}}
    />
  );

  fireEvent.click(screen.getByRole("button", { name: "Remove owner/repo-2" }));
  expect(onRemoveButton).toHaveBeenCalledWith(1);
});
