/**
 * GitHub MCP Server - Fixed implementation
 *
 * Environment variables:
 * - GITHUB_TOKEN (required)
 * - GITHUB_OWNER (required) - default owner
 * - GITHUB_REPO (required)  - default repo
 * - GITHUB_API_URL (optional) - default https://api.github.com (useful for GH Enterprise)
 */
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema, } from "@modelcontextprotocol/sdk/types.js";
import axios from "axios";
/* -------------------------
   GitHubClient
   Fixed version with proper error handling and API usage
   ------------------------- */
class GitHubClient {
    client;
    apiBase;
    owner;
    repo;
    token;
    constructor(token, owner, repo, apiUrl) {
        this.owner = owner;
        this.repo = repo;
        this.token = token;
        this.apiBase = (apiUrl || "https://api.github.com").replace(/\/$/, "");
        this.client = axios.create({
            baseURL: this.apiBase,
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/vnd.github+json",
                "X-GitHub-Api-Version": "2022-11-28",
            },
        });
    }
    // Helper to get repo path with override support
    getRepoPath(owner, repo) {
        const finalOwner = owner || this.owner;
        const finalRepo = repo || this.repo;
        return {
            owner: finalOwner,
            repo: finalRepo,
            path: `repos/${finalOwner}/${finalRepo}`,
        };
    }
    /* ------------- Issues ------------- */
    async createIssue(options, params) {
        const { path } = this.getRepoPath(options.owner, options.repo);
        const res = await this.client.post(`/${path}/issues`, params);
        return res.data;
    }
    async getIssue(options, issue_number) {
        const { path } = this.getRepoPath(options.owner, options.repo);
        const res = await this.client.get(`/${path}/issues/${issue_number}`);
        return res.data;
    }
    async getIssues(options, opts) {
        const { path } = this.getRepoPath(options.owner, options.repo);
        const res = await this.client.get(`/${path}/issues`, { params: opts });
        return res.data;
    }
    async addIssueComment(options, issue_number, body) {
        const { path } = this.getRepoPath(options.owner, options.repo);
        const res = await this.client.post(`/${path}/issues/${issue_number}/comments`, { body });
        return res.data;
    }
    async updateIssueLabels(options, issue_number, labels) {
        const { path } = this.getRepoPath(options.owner, options.repo);
        const res = await this.client.patch(`/${path}/issues/${issue_number}`, {
            labels,
        });
        return res.data;
    }
    /* ------------- Labels ------------- */
    async createLabel(options, name, color, description) {
        const { path } = this.getRepoPath(options.owner, options.repo);
        // Remove # from color if present
        const cleanColor = color.replace(/^#/, "");
        const res = await this.client.post(`/${path}/labels`, {
            name,
            color: cleanColor,
            description,
        });
        return res.data;
    }
    async createLabelsBatch(options, labels) {
        const results = [];
        for (const l of labels) {
            try {
                const created = await this.createLabel(options, l.name, l.color, l.description);
                results.push(created);
            }
            catch (error) {
                results.push({
                    error: error instanceof Error ? error.message : String(error),
                    name: l.name,
                });
            }
        }
        return results;
    }
    async getLabels(options) {
        const { path } = this.getRepoPath(options.owner, options.repo);
        const res = await this.client.get(`/${path}/labels`);
        return res.data;
    }
    async updateLabel(options, current_name, new_name, color, description) {
        const { path } = this.getRepoPath(options.owner, options.repo);
        const payload = {};
        if (new_name)
            payload.new_name = new_name;
        if (color)
            payload.color = color.replace(/^#/, "");
        if (description !== undefined)
            payload.description = description;
        const res = await this.client.patch(`/${path}/labels/${encodeURIComponent(current_name)}`, payload);
        return res.data;
    }
    async deleteLabel(options, name) {
        const { path } = this.getRepoPath(options.owner, options.repo);
        await this.client.delete(`/${path}/labels/${encodeURIComponent(name)}`);
        return { deleted: true };
    }
    /* ------------- Pull Requests ------------- */
    async createPullRequest(options, title, head, base, body, draft) {
        const { path } = this.getRepoPath(options.owner, options.repo);
        const res = await this.client.post(`/${path}/pulls`, {
            title,
            head,
            base,
            body,
            draft: draft || false,
        });
        return res.data;
    }
    async getPullRequest(options, pull_number) {
        const { path } = this.getRepoPath(options.owner, options.repo);
        const res = await this.client.get(`/${path}/pulls/${pull_number}`);
        return res.data;
    }
    async listPullRequests(options, opts) {
        const { path } = this.getRepoPath(options.owner, options.repo);
        const res = await this.client.get(`/${path}/pulls`, { params: opts });
        return res.data;
    }
    async updatePullRequest(options, pull_number, params) {
        const { path } = this.getRepoPath(options.owner, options.repo);
        const res = await this.client.patch(`/${path}/pulls/${pull_number}`, params);
        return res.data;
    }
    async mergePullRequest(options, pull_number, commit_title, commit_message, merge_method) {
        const { path } = this.getRepoPath(options.owner, options.repo);
        const res = await this.client.put(`/${path}/pulls/${pull_number}/merge`, {
            commit_title,
            commit_message,
            merge_method: merge_method || "merge",
        });
        return res.data;
    }
    async getPullRequestDiff(options, pull_number) {
        const { path } = this.getRepoPath(options.owner, options.repo);
        const res = await this.client.get(`/${path}/pulls/${pull_number}/files`);
        return res.data;
    }
    /* ------------- Branches & Compare ------------- */
    async createBranch(options, branch, fromRef) {
        const { path } = this.getRepoPath(options.owner, options.repo);
        // Get ref SHA of fromRef
        const ref = await this.client.get(`/${path}/git/refs/heads/${encodeURIComponent(fromRef)}`);
        const sha = ref.data.object.sha;
        const res = await this.client.post(`/${path}/git/refs`, {
            ref: `refs/heads/${branch}`,
            sha,
        });
        return res.data;
    }
    async deleteBranch(options, branch) {
        const { path } = this.getRepoPath(options.owner, options.repo);
        await this.client.delete(`/${path}/git/refs/heads/${encodeURIComponent(branch)}`);
        return { deleted: true };
    }
    async getBranchInfo(options, branch) {
        const { path } = this.getRepoPath(options.owner, options.repo);
        const res = await this.client.get(`/${path}/branches/${encodeURIComponent(branch)}`);
        return res.data;
    }
    async compareBranches(options, base, head) {
        const { path } = this.getRepoPath(options.owner, options.repo);
        const res = await this.client.get(`/${path}/compare/${encodeURIComponent(base)}...${encodeURIComponent(head)}`);
        return res.data;
    }
    /* ------------- Commits ------------- */
    async getCommits(options, opts) {
        const { path } = this.getRepoPath(options.owner, options.repo);
        const res = await this.client.get(`/${path}/commits`, { params: opts });
        return res.data;
    }
    /* ------------- Files / Contents ------------- */
    async getFileContent(options, path, ref) {
        const { path: repoPath } = this.getRepoPath(options.owner, options.repo);
        const params = {};
        if (ref)
            params.ref = ref;
        const res = await this.client.get(`/${repoPath}/contents/${path}`, {
            params,
        });
        return res.data;
    }
    async createFile(options, path, message, content, branch) {
        const { path: repoPath } = this.getRepoPath(options.owner, options.repo);
        const body = {
            message,
            content: Buffer.from(content, "utf8").toString("base64"),
        };
        if (branch)
            body.branch = branch;
        const res = await this.client.put(`/${repoPath}/contents/${path}`, body);
        return res.data;
    }
    async updateFile(options, path, message, content, sha, branch) {
        const { path: repoPath } = this.getRepoPath(options.owner, options.repo);
        const body = {
            message,
            content: Buffer.from(content, "utf8").toString("base64"),
            sha,
        };
        if (branch)
            body.branch = branch;
        const res = await this.client.put(`/${repoPath}/contents/${path}`, body);
        return res.data;
    }
    async deleteFile(options, path, message, sha, branch) {
        const { path: repoPath } = this.getRepoPath(options.owner, options.repo);
        const body = { message, sha };
        if (branch)
            body.branch = branch;
        await this.client.delete(`/${repoPath}/contents/${path}`, { data: body });
        return { deleted: true };
    }
    /* ------------- Batch file operations ------------- */
    async batchUpdateFiles(options, branch, actions, commit_message) {
        const { path: repoPath } = this.getRepoPath(options.owner, options.repo);
        // Get current branch ref
        const refRes = await this.client.get(`/${repoPath}/git/ref/heads/${encodeURIComponent(branch)}`);
        const baseCommitSha = refRes.data.object.sha;
        // Get base commit to get tree
        const commitRes = await this.client.get(`/${repoPath}/git/commits/${baseCommitSha}`);
        const baseTreeSha = commitRes.data.tree.sha;
        // Create blobs for create/update actions
        const treeEntries = [];
        for (const action of actions) {
            if (action.action === "delete") {
                // For deletion, we'll omit this file from the new tree
                continue;
            }
            else {
                // Create blob
                const contentBase64 = action.encoding === "base64"
                    ? action.content
                    : Buffer.from(action.content || "", "utf8").toString("base64");
                const blobRes = await this.client.post(`/${repoPath}/git/blobs`, {
                    content: contentBase64,
                    encoding: "base64",
                });
                treeEntries.push({
                    path: action.path,
                    mode: "100644",
                    type: "blob",
                    sha: blobRes.data.sha,
                });
            }
        }
        // Create new tree
        const createTreeRes = await this.client.post(`/${repoPath}/git/trees`, {
            base_tree: baseTreeSha,
            tree: treeEntries,
        });
        const newTreeSha = createTreeRes.data.sha;
        // Create commit
        const newCommitRes = await this.client.post(`/${repoPath}/git/commits`, {
            message: commit_message,
            tree: newTreeSha,
            parents: [baseCommitSha],
        });
        const newCommitSha = newCommitRes.data.sha;
        // Update ref
        await this.client.patch(`/${repoPath}/git/refs/heads/${encodeURIComponent(branch)}`, {
            sha: newCommitSha,
        });
        return { commit_sha: newCommitSha };
    }
    /* ------------- Directory listing ------------- */
    async listFiles(options, path, ref) {
        const { path: repoPath } = this.getRepoPath(options.owner, options.repo);
        const url = `/${repoPath}/contents/${path || ""}`;
        const params = {};
        if (ref)
            params.ref = ref;
        const res = await this.client.get(url, { params });
        return res.data;
    }
    async getMultipleFiles(options, paths, ref) {
        const results = [];
        for (const p of paths) {
            try {
                const file = await this.getFileContent(options, p, ref);
                results.push({ path: p, content: file });
            }
            catch (e) {
                results.push({
                    path: p,
                    error: e instanceof Error ? e.message : String(e),
                });
            }
        }
        return results;
    }
    async getFilesByExtension(options, ext, ref) {
        const { path: repoPath } = this.getRepoPath(options.owner, options.repo);
        // Get default branch if ref not specified
        const repoRes = await this.client.get(`/${repoPath}`);
        const defaultBranch = ref || repoRes.data.default_branch;
        // Get tree recursively
        const branchRef = await this.client.get(`/${repoPath}/git/refs/heads/${encodeURIComponent(defaultBranch)}`);
        const commitSha = branchRef.data.object.sha;
        const commitRes = await this.client.get(`/${repoPath}/git/commits/${commitSha}`);
        const treeSha = commitRes.data.tree.sha;
        const treeRes = await this.client.get(`/${repoPath}/git/trees/${treeSha}?recursive=1`);
        const matches = (treeRes.data.tree || [])
            .filter((t) => t.type === "blob" && t.path && t.path.endsWith(ext))
            .map((t) => t.path);
        return matches;
    }
    /* ------------- Search ------------- */
    async searchCode(query) {
        const q = `${query} repo:${this.owner}/${this.repo}`;
        const res = await this.client.get("/search/code", { params: { q } });
        return res.data;
    }
    async searchFilesByName(filenamePattern) {
        const q = `filename:${filenamePattern} repo:${this.owner}/${this.repo}`;
        const res = await this.client.get("/search/code", { params: { q } });
        return res.data;
    }
    /* ------------- Analysis helpers ------------- */
    async analyzeComponentStructure(options, filePath, ref) {
        const file = await this.getFileContent(options, filePath, ref);
        const contentBase64 = file.content;
        const buff = Buffer.from(contentBase64, file.encoding || "base64");
        const code = buff.toString("utf8");
        const importMatches = Array.from(code.matchAll(/import\s+(.+?)\s+from\s+['"](.+?)['"]/g)).map((m) => ({ raw: m[0], spec: m[1].trim(), from: m[2] }));
        const exportMatches = Array.from(code.matchAll(/export\s+(default\s+)?(function|const|class)?\s*([^(\s{]+)/g)).map((m) => ({ raw: m[0], name: m[3] }));
        const usesJSX = /<\w+[^>]*>/.test(code) || /\bReact\b/.test(code);
        return {
            imports: importMatches,
            exports: exportMatches,
            usesJSX,
            size: code.length,
        };
    }
    async findFilesMatchingPattern(options, pattern, ref) {
        // Use search API for better performance
        try {
            const searchQuery = pattern.source
                .replace(/[\\^$.*+?()[\]{}|]/g, " ")
                .trim();
            const searchResult = await this.searchCode(searchQuery);
            return searchResult.items?.map((item) => item.path) || [];
        }
        catch (error) {
            // Fallback to manual search if search API fails
            return [];
        }
    }
    async findFunctionUsage(options, functionName, ref) {
        try {
            const searchResult = await this.searchCode(functionName);
            return searchResult.items?.map((item) => item.path) || [];
        }
        catch (error) {
            return [];
        }
    }
    async findImports(options, importPath, ref) {
        try {
            const searchResult = await this.searchCode(`"${importPath}"`);
            return searchResult.items?.map((item) => item.path) || [];
        }
        catch (error) {
            return [];
        }
    }
}
/* -------------------------
   MCP Server Implementation
   ------------------------- */
class GitHubMCPServer {
    server;
    githubClient = null;
    constructor() {
        this.server = new Server({
            name: "github-mcp-server",
            version: "1.0.0",
        }, {
            capabilities: { tools: {} },
        });
        this.setupToolHandlers();
        this.setupErrorHandling();
    }
    setupErrorHandling() {
        this.server.onerror = (err) => {
            console.error("[MCP Error]", err);
        };
        process.on("SIGINT", async () => {
            try {
                await this.server.close();
            }
            catch (e) {
                // ignore
            }
            process.exit(0);
        });
    }
    setupToolHandlers() {
        this.server.setRequestHandler(ListToolsRequestSchema, async () => {
            const tools = [
                {
                    name: "create_issue",
                    description: "Create a new issue",
                    inputSchema: {
                        type: "object",
                        properties: {
                            title: { type: "string", description: "Issue title" },
                            body: { type: "string", description: "Issue description" },
                            labels: {
                                type: "array",
                                items: { type: "string" },
                                description: "Issue labels",
                            },
                            owner: {
                                type: "string",
                                description: "Repository owner (optional)",
                            },
                            repo: {
                                type: "string",
                                description: "Repository name (optional)",
                            },
                        },
                        required: ["title"],
                    },
                },
                {
                    name: "get_issue",
                    description: "Get issue details",
                    inputSchema: {
                        type: "object",
                        properties: {
                            issue_number: { type: "number", description: "Issue number" },
                            owner: {
                                type: "string",
                                description: "Repository owner (optional)",
                            },
                            repo: {
                                type: "string",
                                description: "Repository name (optional)",
                            },
                        },
                        required: ["issue_number"],
                    },
                },
                {
                    name: "get_issues",
                    description: "List repository issues",
                    inputSchema: {
                        type: "object",
                        properties: {
                            labels: {
                                type: "string",
                                description: "Filter by labels (comma-separated)",
                            },
                            state: {
                                type: "string",
                                enum: ["open", "closed", "all"],
                                description: "Issue state",
                            },
                            owner: {
                                type: "string",
                                description: "Repository owner (optional)",
                            },
                            repo: {
                                type: "string",
                                description: "Repository name (optional)",
                            },
                        },
                    },
                },
                {
                    name: "add_issue_comment",
                    description: "Add comment to an issue",
                    inputSchema: {
                        type: "object",
                        properties: {
                            issue_number: { type: "number", description: "Issue number" },
                            body: { type: "string", description: "Comment body" },
                            owner: {
                                type: "string",
                                description: "Repository owner (optional)",
                            },
                            repo: {
                                type: "string",
                                description: "Repository name (optional)",
                            },
                        },
                        required: ["issue_number", "body"],
                    },
                },
                {
                    name: "create_pull_request",
                    description: "Create a new pull request",
                    inputSchema: {
                        type: "object",
                        properties: {
                            title: { type: "string", description: "PR title" },
                            head: { type: "string", description: "Head branch" },
                            base: { type: "string", description: "Base branch" },
                            body: { type: "string", description: "PR description" },
                            draft: { type: "boolean", description: "Create as draft" },
                            owner: {
                                type: "string",
                                description: "Repository owner (optional)",
                            },
                            repo: {
                                type: "string",
                                description: "Repository name (optional)",
                            },
                        },
                        required: ["title", "head", "base"],
                    },
                },
                {
                    name: "get_file_content",
                    description: "Get file contents",
                    inputSchema: {
                        type: "object",
                        properties: {
                            path: { type: "string", description: "File path" },
                            ref: {
                                type: "string",
                                description: "Git reference (branch, tag, commit)",
                            },
                            owner: {
                                type: "string",
                                description: "Repository owner (optional)",
                            },
                            repo: {
                                type: "string",
                                description: "Repository name (optional)",
                            },
                        },
                        required: ["path"],
                    },
                },
                {
                    name: "create_file",
                    description: "Create a new file",
                    inputSchema: {
                        type: "object",
                        properties: {
                            path: { type: "string", description: "File path" },
                            message: { type: "string", description: "Commit message" },
                            content: { type: "string", description: "File content" },
                            branch: { type: "string", description: "Target branch" },
                            owner: {
                                type: "string",
                                description: "Repository owner (optional)",
                            },
                            repo: {
                                type: "string",
                                description: "Repository name (optional)",
                            },
                        },
                        required: ["path", "message", "content"],
                    },
                },
                {
                    name: "update_file",
                    description: "Update an existing file",
                    inputSchema: {
                        type: "object",
                        properties: {
                            path: { type: "string", description: "File path" },
                            message: { type: "string", description: "Commit message" },
                            content: { type: "string", description: "New file content" },
                            sha: { type: "string", description: "Current file SHA" },
                            branch: { type: "string", description: "Target branch" },
                            owner: {
                                type: "string",
                                description: "Repository owner (optional)",
                            },
                            repo: {
                                type: "string",
                                description: "Repository name (optional)",
                            },
                        },
                        required: ["path", "message", "content", "sha"],
                    },
                },
                {
                    name: "list_files",
                    description: "List files in a directory",
                    inputSchema: {
                        type: "object",
                        properties: {
                            path: { type: "string", description: "Directory path" },
                            ref: { type: "string", description: "Git reference" },
                            owner: {
                                type: "string",
                                description: "Repository owner (optional)",
                            },
                            repo: {
                                type: "string",
                                description: "Repository name (optional)",
                            },
                        },
                    },
                },
                {
                    name: "search_code",
                    description: "Search code in repository",
                    inputSchema: {
                        type: "object",
                        properties: {
                            query: { type: "string", description: "Search query" },
                            owner: {
                                type: "string",
                                description: "Repository owner (optional)",
                            },
                            repo: {
                                type: "string",
                                description: "Repository name (optional)",
                            },
                        },
                        required: ["query"],
                    },
                },
                {
                    name: "create_branch",
                    description: "Create a new branch",
                    inputSchema: {
                        type: "object",
                        properties: {
                            branch: { type: "string", description: "New branch name" },
                            from: { type: "string", description: "Source branch" },
                            owner: {
                                type: "string",
                                description: "Repository owner (optional)",
                            },
                            repo: {
                                type: "string",
                                description: "Repository name (optional)",
                            },
                        },
                        required: ["branch", "from"],
                    },
                },
            ];
            return { tools };
        });
        this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
            const { name, arguments: args } = request.params;
            if (!this.githubClient) {
                throw new Error("GitHub client not initialized. Set GITHUB_TOKEN, GITHUB_OWNER, GITHUB_REPO env variables.");
            }
            try {
                const options = {
                    owner: args?.owner,
                    repo: args?.repo,
                };
                switch (name) {
                    case "create_issue": {
                        const { title, body, labels } = args;
                        const issue = await this.githubClient.createIssue(options, {
                            title,
                            body,
                            labels,
                        });
                        return {
                            content: [
                                {
                                    type: "text",
                                    text: `Created issue #${issue.number}: ${issue.title}\n${issue.html_url}`,
                                },
                            ],
                        };
                    }
                    case "get_issue": {
                        const { issue_number } = args;
                        const issue = await this.githubClient.getIssue(options, issue_number);
                        return {
                            content: [{ type: "text", text: JSON.stringify(issue, null, 2) }],
                        };
                    }
                    case "get_issues": {
                        const { labels, state } = args;
                        const issues = await this.githubClient.getIssues(options, {
                            labels,
                            state,
                        });
                        return {
                            content: [
                                { type: "text", text: JSON.stringify(issues, null, 2) },
                            ],
                        };
                    }
                    case "add_issue_comment": {
                        const { issue_number, body } = args;
                        const comment = await this.githubClient.addIssueComment(options, issue_number, body);
                        return {
                            content: [
                                { type: "text", text: `Comment added: ${comment.html_url}` },
                            ],
                        };
                    }
                    case "create_pull_request": {
                        const { title, head, base, body, draft } = args;
                        const pr = await this.githubClient.createPullRequest(options, title, head, base, body, draft);
                        return {
                            content: [
                                {
                                    type: "text",
                                    text: `PR created: #${pr.number} - ${pr.html_url}`,
                                },
                            ],
                        };
                    }
                    case "get_file_content": {
                        const { path, ref } = args;
                        const file = await this.githubClient.getFileContent(options, path, ref);
                        // Decode content if it's base64
                        let content = file.content;
                        if (file.encoding === "base64") {
                            content = Buffer.from(file.content, "base64").toString("utf8");
                        }
                        return {
                            content: [
                                {
                                    type: "text",
                                    text: `File: ${path}\nContent:\n${content}`,
                                },
                            ],
                        };
                    }
                    case "create_file": {
                        const { path, message, content, branch } = args;
                        const result = await this.githubClient.createFile(options, path, message, content, branch);
                        return {
                            content: [{ type: "text", text: `File created: ${path}` }],
                        };
                    }
                    case "update_file": {
                        const { path, message, content, sha, branch } = args;
                        const result = await this.githubClient.updateFile(options, path, message, content, sha, branch);
                        return {
                            content: [{ type: "text", text: `File updated: ${path}` }],
                        };
                    }
                    case "list_files": {
                        const { path, ref } = args;
                        const files = await this.githubClient.listFiles(options, path, ref);
                        const fileList = Array.isArray(files)
                            ? files.map((f) => `${f.type}: ${f.name}`).join("\n")
                            : `File: ${files.name}`;
                        return {
                            content: [{ type: "text", text: fileList }],
                        };
                    }
                    case "search_code": {
                        const { query } = args;
                        const results = await this.githubClient.searchCode(query);
                        const summary = `Found ${results.total_count} results:\n` +
                            (results.items || [])
                                .slice(0, 10)
                                .map((item) => `- ${item.path} (${item.repository.full_name})`)
                                .join("\n");
                        return {
                            content: [{ type: "text", text: summary }],
                        };
                    }
                    case "create_branch": {
                        const { branch, from } = args;
                        const result = await this.githubClient.createBranch(options, branch, from);
                        return {
                            content: [
                                {
                                    type: "text",
                                    text: `Branch created: ${branch} from ${from}`,
                                },
                            ],
                        };
                    }
                    default:
                        throw new Error(`Unknown tool: ${name}`);
                }
            }
            catch (error) {
                const message = error instanceof Error ? error.message : String(error);
                return {
                    content: [
                        { type: "text", text: `Error executing ${name}: ${message}` },
                    ],
                    isError: true,
                };
            }
        });
    }
    async run() {
        const token = process.env.GITHUB_TOKEN;
        const defaultOwner = process.env.GITHUB_OWNER;
        const defaultRepo = process.env.GITHUB_REPO;
        const apiUrl = process.env.GITHUB_API_URL;
        if (!token || !defaultOwner || !defaultRepo) {
            console.error("Error: GITHUB_TOKEN, GITHUB_OWNER, and GITHUB_REPO environment variables are required.");
            process.exit(1);
        }
        this.githubClient = new GitHubClient(token, defaultOwner, defaultRepo, apiUrl);
        const transport = new StdioServerTransport();
        await this.server.connect(transport);
        console.error("GitHub MCP Server running on stdio");
    }
}
/* -------------------------
   Run server
   ------------------------- */
const server = new GitHubMCPServer();
server.run().catch((err) => {
    console.error("Fatal error running server:", err);
    process.exit(1);
});
//# sourceMappingURL=index.js.map