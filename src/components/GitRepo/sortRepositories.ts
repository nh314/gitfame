import { GitRepo } from "./Repo";

export function sortRepositories(repos: GitRepo[], sortBy: string, order: number): GitRepo[] {
  return [...repos].sort((a, b) => {
    const aValue = Number(a[sortBy] ?? 0);
    const bValue = Number(b[sortBy] ?? 0);
    return (bValue - aValue) * order;
  });
}
