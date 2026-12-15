import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";
import Repo, { GitRepo } from "../Repo";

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

it("renders search results as keyboard-accessible buttons", () => {
  const onClick = vi.fn();
  render(<Repo repo={repo} onClick={onClick} />);

  const result = screen.getByRole("button", { name: /nh314\/gitfame/ });
  fireEvent.click(result);
  expect(onClick).toHaveBeenCalledWith(expect.anything(), repo);
});
