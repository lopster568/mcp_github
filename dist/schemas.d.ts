import { z } from "zod";
export declare const repoParam: z.ZodObject<{
    repo: z.ZodOptional<z.ZodString>;
    token: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    repo?: string | undefined;
    token?: string | undefined;
}, {
    repo?: string | undefined;
    token?: string | undefined;
}>;
export declare const CreateIssueInput: z.ZodObject<{
    repo: z.ZodOptional<z.ZodString>;
    token: z.ZodOptional<z.ZodString>;
} & {
    title: z.ZodString;
    body: z.ZodOptional<z.ZodString>;
    labels: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    assignees: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    milestone: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    title: string;
    body?: string | undefined;
    labels?: string[] | undefined;
    repo?: string | undefined;
    token?: string | undefined;
    assignees?: string[] | undefined;
    milestone?: number | undefined;
}, {
    title: string;
    body?: string | undefined;
    labels?: string[] | undefined;
    repo?: string | undefined;
    token?: string | undefined;
    assignees?: string[] | undefined;
    milestone?: number | undefined;
}>;
export declare const UpdateIssueInput: z.ZodObject<{
    repo: z.ZodOptional<z.ZodString>;
    token: z.ZodOptional<z.ZodString>;
} & {
    issue_number: z.ZodNumber;
    title: z.ZodOptional<z.ZodString>;
    body: z.ZodOptional<z.ZodString>;
    state: z.ZodOptional<z.ZodEnum<["open", "closed"]>>;
    labels: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    assignees: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    milestone: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, "strip", z.ZodTypeAny, {
    issue_number: number;
    body?: string | undefined;
    labels?: string[] | undefined;
    title?: string | undefined;
    repo?: string | undefined;
    state?: "open" | "closed" | undefined;
    token?: string | undefined;
    assignees?: string[] | undefined;
    milestone?: number | null | undefined;
}, {
    issue_number: number;
    body?: string | undefined;
    labels?: string[] | undefined;
    title?: string | undefined;
    repo?: string | undefined;
    state?: "open" | "closed" | undefined;
    token?: string | undefined;
    assignees?: string[] | undefined;
    milestone?: number | null | undefined;
}>;
export declare const ListIssuesInput: z.ZodObject<{
    repo: z.ZodOptional<z.ZodString>;
    token: z.ZodOptional<z.ZodString>;
} & {
    state: z.ZodDefault<z.ZodEnum<["open", "closed", "all"]>>;
    labels: z.ZodOptional<z.ZodString>;
    assignee: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    state: "open" | "closed" | "all";
    labels?: string | undefined;
    repo?: string | undefined;
    token?: string | undefined;
    assignee?: string | undefined;
}, {
    labels?: string | undefined;
    repo?: string | undefined;
    state?: "open" | "closed" | "all" | undefined;
    token?: string | undefined;
    assignee?: string | undefined;
}>;
export declare const CreateLabelInput: z.ZodObject<{
    repo: z.ZodOptional<z.ZodString>;
    token: z.ZodOptional<z.ZodString>;
} & {
    name: z.ZodString;
    color: z.ZodDefault<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name: string;
    color: string;
    description?: string | undefined;
    repo?: string | undefined;
    token?: string | undefined;
}, {
    name: string;
    color?: string | undefined;
    description?: string | undefined;
    repo?: string | undefined;
    token?: string | undefined;
}>;
export declare const UpdateLabelInput: z.ZodObject<{
    repo: z.ZodOptional<z.ZodString>;
    token: z.ZodOptional<z.ZodString>;
} & {
    name: z.ZodString;
    new_name: z.ZodOptional<z.ZodString>;
    color: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name: string;
    color?: string | undefined;
    description?: string | undefined;
    repo?: string | undefined;
    token?: string | undefined;
    new_name?: string | undefined;
}, {
    name: string;
    color?: string | undefined;
    description?: string | undefined;
    repo?: string | undefined;
    token?: string | undefined;
    new_name?: string | undefined;
}>;
export declare const DeleteLabelInput: z.ZodObject<{
    repo: z.ZodOptional<z.ZodString>;
    token: z.ZodOptional<z.ZodString>;
} & {
    name: z.ZodString;
}, "strip", z.ZodTypeAny, {
    name: string;
    repo?: string | undefined;
    token?: string | undefined;
}, {
    name: string;
    repo?: string | undefined;
    token?: string | undefined;
}>;
export declare const ListLabelsInput: z.ZodObject<{
    repo: z.ZodOptional<z.ZodString>;
    token: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    repo?: string | undefined;
    token?: string | undefined;
}, {
    repo?: string | undefined;
    token?: string | undefined;
}>;
export declare const CreatePRInput: z.ZodObject<{
    repo: z.ZodOptional<z.ZodString>;
    token: z.ZodOptional<z.ZodString>;
} & {
    title: z.ZodString;
    head: z.ZodString;
    base: z.ZodDefault<z.ZodString>;
    body: z.ZodOptional<z.ZodString>;
    draft: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    head: string;
    title: string;
    base: string;
    body?: string | undefined;
    repo?: string | undefined;
    draft?: boolean | undefined;
    token?: string | undefined;
}, {
    head: string;
    title: string;
    body?: string | undefined;
    base?: string | undefined;
    repo?: string | undefined;
    draft?: boolean | undefined;
    token?: string | undefined;
}>;
export declare const UpdatePRInput: z.ZodObject<{
    repo: z.ZodOptional<z.ZodString>;
    token: z.ZodOptional<z.ZodString>;
} & {
    pull_number: z.ZodNumber;
    title: z.ZodOptional<z.ZodString>;
    body: z.ZodOptional<z.ZodString>;
    state: z.ZodOptional<z.ZodEnum<["open", "closed"]>>;
    base: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    pull_number: number;
    body?: string | undefined;
    title?: string | undefined;
    base?: string | undefined;
    repo?: string | undefined;
    state?: "open" | "closed" | undefined;
    token?: string | undefined;
}, {
    pull_number: number;
    body?: string | undefined;
    title?: string | undefined;
    base?: string | undefined;
    repo?: string | undefined;
    state?: "open" | "closed" | undefined;
    token?: string | undefined;
}>;
export declare const MergePRInput: z.ZodObject<{
    repo: z.ZodOptional<z.ZodString>;
    token: z.ZodOptional<z.ZodString>;
} & {
    pull_number: z.ZodNumber;
    merge_method: z.ZodDefault<z.ZodEnum<["merge", "squash", "rebase"]>>;
    commit_title: z.ZodOptional<z.ZodString>;
    commit_message: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    pull_number: number;
    merge_method: "merge" | "squash" | "rebase";
    commit_title?: string | undefined;
    commit_message?: string | undefined;
    repo?: string | undefined;
    token?: string | undefined;
}, {
    pull_number: number;
    commit_title?: string | undefined;
    commit_message?: string | undefined;
    repo?: string | undefined;
    token?: string | undefined;
    merge_method?: "merge" | "squash" | "rebase" | undefined;
}>;
export declare const ListPRsInput: z.ZodObject<{
    repo: z.ZodOptional<z.ZodString>;
    token: z.ZodOptional<z.ZodString>;
} & {
    state: z.ZodDefault<z.ZodEnum<["open", "closed", "all"]>>;
    head: z.ZodOptional<z.ZodString>;
    base: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    state: "open" | "closed" | "all";
    head?: string | undefined;
    base?: string | undefined;
    repo?: string | undefined;
    token?: string | undefined;
}, {
    head?: string | undefined;
    base?: string | undefined;
    repo?: string | undefined;
    state?: "open" | "closed" | "all" | undefined;
    token?: string | undefined;
}>;
export declare const CreateBranchInput: z.ZodObject<{
    repo: z.ZodOptional<z.ZodString>;
    token: z.ZodOptional<z.ZodString>;
} & {
    branch: z.ZodString;
    from: z.ZodDefault<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    branch: string;
    from: string;
    repo?: string | undefined;
    token?: string | undefined;
}, {
    branch: string;
    repo?: string | undefined;
    from?: string | undefined;
    token?: string | undefined;
}>;
export declare const DeleteBranchInput: z.ZodObject<{
    repo: z.ZodOptional<z.ZodString>;
    token: z.ZodOptional<z.ZodString>;
} & {
    branch: z.ZodString;
}, "strip", z.ZodTypeAny, {
    branch: string;
    repo?: string | undefined;
    token?: string | undefined;
}, {
    branch: string;
    repo?: string | undefined;
    token?: string | undefined;
}>;
export declare const ListBranchesInput: z.ZodObject<{
    repo: z.ZodOptional<z.ZodString>;
    token: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    repo?: string | undefined;
    token?: string | undefined;
}, {
    repo?: string | undefined;
    token?: string | undefined;
}>;
export declare const GetFileInput: z.ZodObject<{
    repo: z.ZodOptional<z.ZodString>;
    token: z.ZodOptional<z.ZodString>;
} & {
    path: z.ZodString;
    ref: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    path: string;
    ref?: string | undefined;
    repo?: string | undefined;
    token?: string | undefined;
}, {
    path: string;
    ref?: string | undefined;
    repo?: string | undefined;
    token?: string | undefined;
}>;
export declare const UpsertFileInput: z.ZodObject<{
    repo: z.ZodOptional<z.ZodString>;
    token: z.ZodOptional<z.ZodString>;
} & {
    path: z.ZodString;
    message: z.ZodDefault<z.ZodString>;
    content: z.ZodString;
    branch: z.ZodOptional<z.ZodString>;
    base64: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    base64: boolean;
    path: string;
    content: string;
    message: string;
    repo?: string | undefined;
    branch?: string | undefined;
    token?: string | undefined;
}, {
    path: string;
    content: string;
    base64?: boolean | undefined;
    message?: string | undefined;
    repo?: string | undefined;
    branch?: string | undefined;
    token?: string | undefined;
}>;
export declare const DeleteFileInput: z.ZodObject<{
    repo: z.ZodOptional<z.ZodString>;
    token: z.ZodOptional<z.ZodString>;
} & {
    path: z.ZodString;
    message: z.ZodDefault<z.ZodString>;
    branch: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    path: string;
    message: string;
    repo?: string | undefined;
    branch?: string | undefined;
    token?: string | undefined;
}, {
    path: string;
    message?: string | undefined;
    repo?: string | undefined;
    branch?: string | undefined;
    token?: string | undefined;
}>;
//# sourceMappingURL=schemas.d.ts.map