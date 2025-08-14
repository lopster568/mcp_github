import { Octokit } from "@octokit/rest";
export function getOctokit(token) {
    const auth = token || process.env.GITHUB_TOKEN;
    if (!auth)
        throw new Error("Missing GitHub token. Set GITHUB_TOKEN env or pass token in tool params.");
    return new Octokit({ auth });
}
export function parseRepo(repo) {
    const r = repo || process.env.GITHUB_REPO;
    if (!r)
        throw new Error("Missing repo. Set GITHUB_REPO env or pass repo like 'owner/name'.");
    const [owner, name] = r.split("/");
    if (!owner || !name)
        throw new Error("Repo must be in 'owner/name' format.");
    return { owner, repo: name };
}
//# sourceMappingURL=github.js.map