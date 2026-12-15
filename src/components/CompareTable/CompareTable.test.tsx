import React from "react";
import { render, screen } from "@testing-library/react";
import CompareTable from "./index";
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
};

it("handles an empty list followed by populated repositories", () => {
  const { rerender } = render(<CompareTable repos={[]} />);
  expect(screen.queryByRole("table")).not.toBeInTheDocument();

  rerender(<CompareTable repos={[repo]} />);
  expect(screen.getByRole("table")).toBeInTheDocument();
  expect(screen.getByText("nh314/gitfame")).toBeInTheDocument();
});
