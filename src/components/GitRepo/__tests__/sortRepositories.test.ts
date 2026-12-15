import { GitRepo } from "../Repo";
import { sortRepositories } from "../sortRepositories";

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

describe("sortRepositories", () => {
  const repos = [makeRepo(1, 5), makeRepo(2, 20), makeRepo(3, 10)];

  it("sorts by descending metric without mutating the source list", () => {
    expect(sortRepositories(repos, "stargazers_count", 1).map((repo) => repo.id)).toEqual([2, 3, 1]);
    expect(repos.map((repo) => repo.id)).toEqual([1, 2, 3]);
  });

  it("sorts by ascending metric", () => {
    expect(sortRepositories(repos, "stargazers_count", -1).map((repo) => repo.id)).toEqual([1, 3, 2]);
  });
});
