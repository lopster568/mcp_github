import { z } from "zod";
export const repoParam = z.object({
    repo: z.string().optional().describe("Repository in 'owner/name' format."),
    token: z.string().optional().describe("GitHub token to override env."),
});
// Issues
export const CreateIssueInput = repoParam.extend({
    title: z.string(),
    body: z.string().optional(),
    labels: z.array(z.string()).optional(),
    assignees: z.array(z.string()).optional(),
    milestone: z.number().optional(),
});
export const UpdateIssueInput = repoParam.extend({
    issue_number: z.number(),
    title: z.string().optional(),
    body: z.string().optional(),
    state: z.enum(["open", "closed"]).optional(),
    labels: z.array(z.string()).optional(),
    assignees: z.array(z.string()).optional(),
    milestone: z.number().nullable().optional(),
});
export const ListIssuesInput = repoParam.extend({
    state: z.enum(["open", "closed", "all"]).default("open"),
    labels: z.string().optional(),
    assignee: z.string().optional(),
});
// Labels
export const CreateLabelInput = repoParam.extend({
    name: z.string(),
    color: z.string().regex(/^[0-9a-fA-F]{6}$/).default("ededed"),
    description: z.string().optional(),
});
export const UpdateLabelInput = repoParam.extend({
    name: z.string(),
    new_name: z.string().optional(),
    color: z.string().regex(/^[0-9a-fA-F]{6}$/).optional(),
    description: z.string().optional(),
});
export const DeleteLabelInput = repoParam.extend({ name: z.string() });
export const ListLabelsInput = repoParam;
// Pull Requests (MRs)
export const CreatePRInput = repoParam.extend({
    title: z.string(),
    head: z.string().describe("Branch or 'owner:branch'"),
    base: z.string().default("main"),
    body: z.string().optional(),
    draft: z.boolean().optional(),
});
export const UpdatePRInput = repoParam.extend({
    pull_number: z.number(),
    title: z.string().optional(),
    body: z.string().optional(),
    state: z.enum(["open", "closed"]).optional(),
    base: z.string().optional(),
});
export const MergePRInput = repoParam.extend({
    pull_number: z.number(),
    merge_method: z.enum(["merge", "squash", "rebase"]).default("squash"),
    commit_title: z.string().optional(),
    commit_message: z.string().optional(),
});
export const ListPRsInput = repoParam.extend({
    state: z.enum(["open", "closed", "all"]).default("open"),
    head: z.string().optional(),
    base: z.string().optional(),
});
// Branches
export const CreateBranchInput = repoParam.extend({
    branch: z.string(),
    from: z.string().default("main"),
});
export const DeleteBranchInput = repoParam.extend({ branch: z.string() });
export const ListBranchesInput = repoParam;
// Files (CRUD via contents API)
export const GetFileInput = repoParam.extend({ path: z.string(), ref: z.string().optional() });
export const UpsertFileInput = repoParam.extend({
    path: z.string(),
    message: z.string().default("chore: update via MCP"),
    content: z.string().describe("Raw text or base64 (set base64=true)."),
    branch: z.string().optional(),
    base64: z.boolean().default(false),
});
export const DeleteFileInput = repoParam.extend({
    path: z.string(),
    message: z.string().default("chore: delete via MCP"),
    branch: z.string().optional(),
});
//# sourceMappingURL=schemas.js.map