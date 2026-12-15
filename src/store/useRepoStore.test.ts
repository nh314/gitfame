import { beforeEach, describe, expect, it, vi } from "vitest";
import { useRepoStore } from "./useRepoStore";
import * as GitHub from "../services/github";

vi.mock("../services/github", () => ({
  searchRepos: vi.fn(),
  ReponseError: class ReponseError extends Error {},
}));

describe("repository search store", () => {
  beforeEach(() => {
    useRepoStore.setState({
      isLoading: false,
      searchResult: undefined,
      selectedRepos: [],
      sortProperty: "stargazers_count",
      sortOrder: 1,
      additionalProperty: undefined,
      term: "",
      errorMessage: "",
      page: 1,
      maxPage: undefined,
      offLineMessage: undefined,
      passedTerm: undefined,
    });
    vi.clearAllMocks();
  });

  it("stores search results and page metadata", async () => {
    vi.mocked(GitHub.searchRepos).mockResolvedValue({
      total_count: 15,
      incomplete_results: false,
      items: [],
      message: "",
    });

    await useRepoStore.getState().searchRepo("react", 2);

    expect(useRepoStore.getState()).toMatchObject({
      isLoading: false,
      searchResult: [],
      page: 2,
      maxPage: 2,
      passedTerm: "react",
      errorMessage: "",
    });
    expect(GitHub.searchRepos).toHaveBeenCalledWith("react", 2);
  });

  it("surfaces search errors and exits loading state", async () => {
    vi.mocked(GitHub.searchRepos).mockRejectedValue(new Error("network unavailable"));

    await useRepoStore.getState().searchRepo("react", 1);

    expect(useRepoStore.getState()).toMatchObject({
      isLoading: false,
      errorMessage: "network unavailable",
    });
  });
});
