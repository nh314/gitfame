import React from "react";
import { render, screen } from "@testing-library/react";
import ArchitectSummary from "./index";
import { GitRepo } from "../GitRepo/Repo";

const repo: GitRepo = {
  id: 1,
  node_id: "1",
  name: "gitfame",
  full_name: "nh314/gitfame",
  html_url: "https://github.com/nh314/gitfame",
  private: false,
  owner: { html_url: "https://github.com/nh314" },
  stargazers_count: 10,
  forks_count: 2,
  watchers: 10,
  open_issues: 1,
  pushed_at: "2025-01-01T00:00:00Z",
};

it("handles an empty list followed by populated repositories", () => {
  const { rerender } = render(<ArchitectSummary repos={[]} />);
  expect(screen.queryByText("Architect's Summary")).not.toBeInTheDocument();

  rerender(<ArchitectSummary repos={[repo]} />);
  expect(screen.getByText("Architect's Summary")).toBeInTheDocument();
});
