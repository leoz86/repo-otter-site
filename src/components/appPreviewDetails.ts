export type NodeCategory = "source" | "deps" | "build" | "vcs" | "ide" | "cache";

export interface DemoTreeNode {
  name: string;
  kind: "dir" | "file";
  size: string;
  category?: NodeCategory;
  tool?: string;
  children?: DemoTreeNode[];
}

export interface DemoCommit {
  short: string;
  hash: string;
  message: string;
  author: string;
  date: string;
  local: boolean;
}

export interface DemoBranch {
  name: string;
  current?: boolean;
  remote?: string;
  remoteBranch?: string;
  ahead: number;
  behind: number;
  commits: DemoCommit[];
}

export const PROJECT_TREES: Record<string, DemoTreeNode> = {
  "aurora-web": {
    name: "aurora-web",
    kind: "dir",
    size: "795 MB",
    children: [
      {
        name: "node_modules",
        kind: "dir",
        size: "420 MB",
        category: "deps",
        tool: "node",
        children: [
          { name: "next", kind: "dir", size: "118 MB", category: "deps" },
          { name: "@swc", kind: "dir", size: "84.2 MB", category: "deps" },
          { name: "@playwright", kind: "dir", size: "62.5 MB", category: "deps" },
          { name: "typescript", kind: "dir", size: "34.1 MB", category: "deps" },
          { name: "lucide-react", kind: "dir", size: "22.8 MB", category: "deps" },
        ],
      },
      {
        name: ".next",
        kind: "dir",
        size: "260 MB",
        category: "build",
        tool: "nextjs",
        children: [
          { name: "cache", kind: "dir", size: "174 MB", category: "build" },
          { name: "static", kind: "dir", size: "52.4 MB", category: "build" },
          { name: "server", kind: "dir", size: "33.6 MB", category: "build" },
        ],
      },
      {
        name: ".git",
        kind: "dir",
        size: "92.0 MB",
        category: "vcs",
        tool: "git",
        children: [
          { name: "objects", kind: "dir", size: "89.4 MB", category: "vcs" },
          { name: "refs", kind: "dir", size: "1.2 MB", category: "vcs" },
          { name: "index", kind: "file", size: "1.4 MB" },
        ],
      },
      {
        name: "src",
        kind: "dir",
        size: "14.6 MB",
        category: "source",
        children: [
          {
            name: "app",
            kind: "dir",
            size: "6.4 MB",
            category: "source",
            children: [
              { name: "layout.tsx", kind: "file", size: "4.8 KB" },
              { name: "page.tsx", kind: "file", size: "12.4 KB" },
              { name: "dashboard/page.tsx", kind: "file", size: "18.2 KB" },
            ],
          },
          {
            name: "components",
            kind: "dir",
            size: "5.8 MB",
            category: "source",
            children: [
              { name: "CommandPalette.tsx", kind: "file", size: "11.6 KB" },
              { name: "RepoCard.tsx", kind: "file", size: "8.9 KB" },
              { name: "SpaceTreemap.tsx", kind: "file", size: "14.3 KB" },
            ],
          },
          {
            name: "lib",
            kind: "dir",
            size: "2.4 MB",
            category: "source",
            children: [
              { name: "search.ts", kind: "file", size: "6.1 KB" },
              { name: "format.ts", kind: "file", size: "3.2 KB" },
            ],
          },
        ],
      },
      {
        name: "public",
        kind: "dir",
        size: "3.2 MB",
        category: "source",
        children: [
          { name: "og-cover.webp", kind: "file", size: "1.8 MB" },
          { name: "fonts", kind: "dir", size: "1.4 MB", category: "source" },
        ],
      },
      { name: ".vscode", kind: "dir", size: "24 KB", category: "ide", tool: "vscode" },
      { name: "package.json", kind: "file", size: "2.4 KB" },
      { name: "pnpm-lock.yaml", kind: "file", size: "286 KB" },
      { name: ".env.local", kind: "file", size: "640 B" },
      { name: ".env.production", kind: "file", size: "820 B" },
      { name: "README.md", kind: "file", size: "4.1 KB" },
    ],
  },
  "aurora-api": {
    name: "aurora-api",
    kind: "dir",
    size: "234 MB",
    children: [
      {
        name: "vendor",
        kind: "dir",
        size: "186 MB",
        category: "deps",
        tool: "go",
        children: [
          { name: "github.com/gin-gonic/gin", kind: "dir", size: "42.0 MB", category: "deps" },
          { name: "github.com/redis/go-redis", kind: "dir", size: "31.5 MB", category: "deps" },
          { name: "go.uber.org/zap", kind: "dir", size: "19.8 MB", category: "deps" },
        ],
      },
      {
        name: ".git",
        kind: "dir",
        size: "31.0 MB",
        category: "vcs",
        tool: "git",
        children: [
          { name: "objects", kind: "dir", size: "30.1 MB", category: "vcs" },
          { name: "HEAD", kind: "file", size: "23 B" },
        ],
      },
      {
        name: "bin",
        kind: "dir",
        size: "12.0 MB",
        category: "build",
        tool: "go",
        children: [{ name: "aurora-api", kind: "file", size: "12.0 MB" }],
      },
      {
        name: "internal",
        kind: "dir",
        size: "3.4 MB",
        category: "source",
        children: [
          { name: "gateway", kind: "dir", size: "1.6 MB", category: "source", children: [{ name: "router.go", kind: "file", size: "9.8 KB" }, { name: "ratelimit.go", kind: "file", size: "6.4 KB" }] },
          { name: "store", kind: "dir", size: "1.2 MB", category: "source", children: [{ name: "postgres.go", kind: "file", size: "11.2 KB" }, { name: "redis.go", kind: "file", size: "7.5 KB" }] },
          { name: "metrics", kind: "dir", size: "620 KB", category: "source" },
        ],
      },
      {
        name: "cmd/server",
        kind: "dir",
        size: "420 KB",
        category: "source",
        children: [{ name: "main.go", kind: "file", size: "4.2 KB" }],
      },
      { name: "go.mod", kind: "file", size: "1.8 KB" },
      { name: "go.sum", kind: "file", size: "42.3 KB" },
      { name: "Dockerfile", kind: "file", size: "1.1 KB" },
      { name: ".env", kind: "file", size: "510 B" },
    ],
  },
  "aurora-web-wt": {
    name: "aurora-web-wt-auth",
    kind: "dir",
    size: "278 MB",
    children: [
      {
        name: "node_modules",
        kind: "dir",
        size: "210 MB",
        category: "deps",
        tool: "node",
        children: [
          { name: "@simplewebauthn", kind: "dir", size: "14.2 MB", category: "deps" },
          { name: "next", kind: "dir", size: "118 MB", category: "deps" },
        ],
      },
      {
        name: ".next",
        kind: "dir",
        size: "48.0 MB",
        category: "build",
        tool: "nextjs",
        children: [{ name: "cache", kind: "dir", size: "34.0 MB", category: "build" }],
      },
      {
        name: "src",
        kind: "dir",
        size: "18.0 MB",
        category: "source",
        children: [
          {
            name: "auth",
            kind: "dir",
            size: "1.8 MB",
            category: "source",
            children: [
              { name: "passkey.ts", kind: "file", size: "8.4 KB" },
              { name: "challenge.ts", kind: "file", size: "5.2 KB" },
            ],
          },
          { name: "app", kind: "dir", size: "6.4 MB", category: "source" },
        ],
      },
      { name: ".git", kind: "file", size: "76 B" },
      { name: ".env.local", kind: "file", size: "612 B" },
      { name: "package.json", kind: "file", size: "2.5 KB" },
    ],
  },
  "aurora-lab": {
    name: "aurora-lab",
    kind: "dir",
    size: "3.00 GB",
    children: [
      {
        name: "weights",
        kind: "dir",
        size: "3.00 GB",
        category: "source",
        children: [
          { name: "qwen3-8b.gguf", kind: "file", size: "2.98 GB" },
          { name: "tokenizer.json", kind: "file", size: "11.4 MB" },
        ],
      },
      {
        name: "benchmarks",
        kind: "dir",
        size: "6.2 MB",
        category: "source",
        children: [
          { name: "eval_latency.py", kind: "file", size: "6.8 KB" },
          { name: "prompts.jsonl", kind: "file", size: "4.1 MB" },
        ],
      },
      { name: "requirements.txt", kind: "file", size: "420 B" },
      { name: "README.md", kind: "file", size: "1.9 KB" },
    ],
  },
  "aurora-web-archive": {
    name: "aurora-web",
    kind: "dir",
    size: "709 MB",
    children: [
      { name: "node_modules", kind: "dir", size: "390 MB", category: "deps", tool: "node" },
      { name: ".next", kind: "dir", size: "210 MB", category: "build", tool: "nextjs" },
      { name: ".git", kind: "dir", size: "88.0 MB", category: "vcs", tool: "git" },
      { name: "src", kind: "dir", size: "17.0 MB", category: "source" },
      { name: "package.json", kind: "file", size: "2.1 KB" },
    ],
  },
  "cosmos-mobile": {
    name: "cosmos-mobile",
    kind: "dir",
    size: "667 MB",
    children: [
      {
        name: "ios",
        kind: "dir",
        size: "348 MB",
        category: "source",
        children: [
          { name: "Pods", kind: "dir", size: "340 MB", category: "deps", tool: "cocoapods" },
          { name: "Runner", kind: "dir", size: "8.0 MB", category: "source" },
        ],
      },
      { name: ".dart_tool", kind: "dir", size: "180 MB", category: "build", tool: "dart" },
      { name: ".git", kind: "dir", size: "120 MB", category: "vcs", tool: "git" },
      {
        name: "lib",
        kind: "dir",
        size: "16.0 MB",
        category: "source",
        children: [
          { name: "main.dart", kind: "file", size: "3.4 KB" },
          { name: "router.dart", kind: "file", size: "7.8 KB" },
          { name: "features", kind: "dir", size: "14.2 MB", category: "source" },
        ],
      },
      { name: "pubspec.yaml", kind: "file", size: "3.1 KB" },
    ],
  },
  "lumen-cli": {
    name: "lumen-cli",
    kind: "dir",
    size: "606 MB",
    children: [
      {
        name: "target",
        kind: "dir",
        size: "520 MB",
        category: "build",
        tool: "rust",
        children: [
          { name: "debug", kind: "dir", size: "382 MB", category: "build" },
          { name: "release", kind: "dir", size: "138 MB", category: "build" },
        ],
      },
      { name: ".git", kind: "dir", size: "18.0 MB", category: "vcs", tool: "git" },
      {
        name: "src",
        kind: "dir",
        size: "2.8 MB",
        category: "source",
        children: [
          { name: "main.rs", kind: "file", size: "5.6 KB" },
          { name: "walker.rs", kind: "file", size: "11.2 KB" },
          { name: "cli.rs", kind: "file", size: "4.9 KB" },
        ],
      },
      { name: "Cargo.toml", kind: "file", size: "1.4 KB" },
      { name: "Cargo.lock", kind: "file", size: "64.8 KB" },
    ],
  },
  "data-pipeline": {
    name: "data-pipeline",
    kind: "dir",
    size: "283 MB",
    children: [
      { name: ".venv", kind: "dir", size: "240 MB", category: "deps", tool: "python" },
      { name: ".git", kind: "dir", size: "14.0 MB", category: "vcs", tool: "git" },
      {
        name: "dags",
        kind: "dir",
        size: "1.6 MB",
        category: "source",
        children: [
          { name: "daily_rollup.py", kind: "file", size: "9.4 KB" },
          { name: "duckdb_sync.py", kind: "file", size: "7.2 KB" },
        ],
      },
      { name: "pyproject.toml", kind: "file", size: "1.3 KB" },
      { name: "Dockerfile", kind: "file", size: "980 B" },
      { name: ".env", kind: "file", size: "440 B" },
    ],
  },
  rustlings: {
    name: "rustlings",
    kind: "dir",
    size: "446 MB",
    children: [
      { name: "target", kind: "dir", size: "380 MB", category: "build", tool: "rust" },
      { name: ".git", kind: "dir", size: "40.0 MB", category: "vcs", tool: "git" },
      {
        name: "exercises",
        kind: "dir",
        size: "5.4 MB",
        category: "source",
        children: [
          { name: "01_variables", kind: "dir", size: "38 KB", category: "source" },
          { name: "12_options", kind: "dir", size: "54 KB", category: "source" },
          { name: "18_iterators", kind: "dir", size: "62 KB", category: "source" },
        ],
      },
      { name: "Cargo.toml", kind: "file", size: "1.9 KB" },
    ],
  },
};

export const PROJECT_HISTORY: Record<string, DemoBranch[]> = {
  "aurora-web": [
    {
      name: "main",
      current: true,
      remote: "origin",
      remoteBranch: "main",
      ahead: 1,
      behind: 0,
      commits: [
        { short: "9f4c2a1", hash: "9f4c2a1d8b5e4012a9834c01e62d1b2041f8b901", message: "feat: add command palette & dependency filter", author: "Ada Lin", date: "2026-12-05", local: true },
        { short: "7e2b910", hash: "7e2b910c3a4412bf9a1204c5128a99e71b3020cd", message: "style: align treemap legend contrast in dark mode", author: "Ada Lin", date: "2026-12-03", local: false },
        { short: "4a8d0f6", hash: "4a8d0f61e0c439a812b3847f6e104c92a55e82d3", message: "refactor: split workspace scope filter into hook", author: "Ada Lin", date: "2026-12-01", local: false },
        { short: "2c1e7b4", hash: "2c1e7b4f9031b8e2d74a15628c90f3b14a7c2291", message: "fix: avoid duplicate fetch when switching detail tabs", author: "Chen Wei", date: "2026-11-28", local: false },
        { short: "e91a3d8", hash: "e91a3d8c22f7140ab39821e6d4b71a209c3f1184", message: "chore: upgrade next 15.3 & tailwindcss 4.1", author: "Ada Lin", date: "2026-11-25", local: false },
      ],
    },
    {
      name: "feat/passkey-auth",
      remote: "origin",
      remoteBranch: "feat/passkey-auth",
      ahead: 3,
      behind: 0,
      commits: [
        { short: "b31e9c2", hash: "b31e9c210f4a82b1e7c3d901a4b2c68f1e72d440", message: "wip: webauthn challenge verification", author: "Ada Lin", date: "2026-12-04", local: true },
        { short: "a08f4d5", hash: "a08f4d59c1e3b82d4f0a19c7b2e641d80a53f219", message: "feat: add passkey enrollment modal", author: "Ada Lin", date: "2026-12-04", local: true },
        { short: "6d2c1a9", hash: "6d2c1a93b8f04e2a7c1d59b3e804f1a2c693d780", message: "chore: install @simplewebauthn/browser", author: "Ada Lin", date: "2026-12-03", local: true },
        { short: "7e2b910", hash: "7e2b910c3a4412bf9a1204c5128a99e71b3020cd", message: "style: align treemap legend contrast in dark mode", author: "Ada Lin", date: "2026-12-03", local: false },
      ],
    },
    {
      name: "release/v2",
      remote: "origin",
      remoteBranch: "release/v2",
      ahead: 0,
      behind: 0,
      commits: [
        { short: "5c9e1b2", hash: "5c9e1b24a8f10d3e7c9b2a4f61d8e302b7a9c154", message: "release: v2.4.0 production rollout", author: "Ada Lin", date: "2026-11-22", local: false },
        { short: "1f7a8d3", hash: "1f7a8d38c2b4e91f0a6d3c7b8e14a529f0c3d682", message: "perf: preload hero webp & subset fonts", author: "Chen Wei", date: "2026-11-20", local: false },
      ],
    },
  ],
  "aurora-api": [
    {
      name: "main",
      current: true,
      remote: "origin",
      remoteBranch: "main",
      ahead: 0,
      behind: 2,
      commits: [
        { short: "d42a7f1", hash: "d42a7f19c8e3b204a6d1f7c9e2b5804a1c3f6e29", message: "perf: reduce redis pipeline allocations", author: "Ada Lin", date: "2026-12-04", local: false },
        { short: "8b1e4c9", hash: "8b1e4c92a7f30d5e1c8b4a2f69d0e371b5a2c840", message: "fix: propagate context cancellation in pg pool", author: "Li Ming", date: "2026-12-02", local: false },
        { short: "3f9c2e6", hash: "3f9c2e61b4a80d7e2c5f9a1b38d6e402c7a9f153", message: "feat: expose /healthz latency breakdown", author: "Ada Lin", date: "2026-11-29", local: false },
      ],
    },
    {
      name: "feat/grpc-gateway",
      remote: "origin",
      remoteBranch: "feat/grpc-gateway",
      ahead: 2,
      behind: 0,
      commits: [
        { short: "f12c9a4", hash: "f12c9a48e2b70d3c6f1a9e4b82d5c037a1e6f492", message: "feat: add protobuf schema for repo telemetry", author: "Ada Lin", date: "2026-12-04", local: true },
        { short: "c78b3e1", hash: "c78b3e15a4f90d2c8b6e1a3f75d2c904e8a1b637", message: "build: wire buf generate into Makefile", author: "Ada Lin", date: "2026-12-03", local: true },
        { short: "d42a7f1", hash: "d42a7f19c8e3b204a6d1f7c9e2b5804a1c3f6e29", message: "perf: reduce redis pipeline allocations", author: "Ada Lin", date: "2026-12-04", local: false },
      ],
    },
  ],
  "aurora-web-wt": [
    {
      name: "feat/passkey-auth",
      current: true,
      remote: "origin",
      remoteBranch: "feat/passkey-auth",
      ahead: 3,
      behind: 0,
      commits: [
        { short: "b31e9c2", hash: "b31e9c210f4a82b1e7c3d901a4b2c68f1e72d440", message: "wip: webauthn challenge verification", author: "Ada Lin", date: "2026-12-04", local: true },
        { short: "a08f4d5", hash: "a08f4d59c1e3b82d4f0a19c7b2e641d80a53f219", message: "feat: add passkey enrollment modal", author: "Ada Lin", date: "2026-12-04", local: true },
        { short: "6d2c1a9", hash: "6d2c1a93b8f04e2a7c1d59b3e804f1a2c693d780", message: "chore: install @simplewebauthn/browser", author: "Ada Lin", date: "2026-12-03", local: true },
      ],
    },
    {
      name: "main",
      remote: "origin",
      remoteBranch: "main",
      ahead: 0,
      behind: 0,
      commits: [
        { short: "7e2b910", hash: "7e2b910c3a4412bf9a1204c5128a99e71b3020cd", message: "style: align treemap legend contrast in dark mode", author: "Ada Lin", date: "2026-12-03", local: false },
      ],
    },
  ],
  "aurora-web-archive": [
    {
      name: "release",
      current: true,
      remote: "origin",
      remoteBranch: "release",
      ahead: 0,
      behind: 0,
      commits: [
        { short: "0e4b2c1", hash: "0e4b2c19a8f3d704e1b6c2a9f5d803e4b7c1a296", message: "release: v1.9.2 final snapshot before archive", author: "Ada Lin", date: "2026-03-02", local: false },
        { short: "9a3f1d7", hash: "9a3f1d72c8e4b015a6f2d9c3e7b104a8f5c2d639", message: "fix: safari flex overflow on mobile drawer", author: "Ada Lin", date: "2026-02-24", local: false },
      ],
    },
  ],
  "cosmos-mobile": [
    {
      name: "develop",
      current: true,
      remote: "origin",
      remoteBranch: "develop",
      ahead: 0,
      behind: 0,
      commits: [
        { short: "e72c4a8", hash: "e72c4a81b9f03d5e2c6a8f1b49d0e732c5a1f864", message: "feat: riverpod offline cache persistence", author: "Ada Lin", date: "2026-11-29", local: false },
        { short: "5b8d1f3", hash: "5b8d1f39e2a40c7b6f1d8e3a92c5b047f1e6d823", message: "fix: iOS 18 keyboard inset jump on chat input", author: "Zhou Qi", date: "2026-11-26", local: false },
      ],
    },
    {
      name: "main",
      remote: "origin",
      remoteBranch: "main",
      ahead: 0,
      behind: 0,
      commits: [
        { short: "2d4a9e0", hash: "2d4a9e07c1b83f5e4d2a9c6b08f1e374a5c2d916", message: "chore: bump version to 3.2.1+48", author: "Zhou Qi", date: "2026-11-18", local: false },
      ],
    },
  ],
  "lumen-cli": [
    {
      name: "main",
      current: true,
      remote: "origin",
      remoteBranch: "main",
      ahead: 0,
      behind: 0,
      commits: [
        { short: "c39f8a2", hash: "c39f8a21d7e4b065f2a8c9e3d1b704f6a2c5e819", message: "perf: switch directory walker to ignore crate", author: "Ada Lin", date: "2026-11-21", local: false },
        { short: "7a1d5e4", hash: "7a1d5e48b2c90f3e6a1d8b4c72f9e053a6b1d482", message: "feat: json output flag for scripting pipelines", author: "Ada Lin", date: "2026-11-15", local: false },
      ],
    },
  ],
  "data-pipeline": [
    {
      name: "main",
      current: true,
      remote: "origin",
      remoteBranch: "main",
      ahead: 0,
      behind: 0,
      commits: [
        { short: "a64e2b9", hash: "a64e2b93f1c80d5e7a2b6f4c91d8e035b7a2c648", message: "feat: incremental duckdb parquet compaction", author: "Ada Lin", date: "2026-11-25", local: false },
        { short: "4e9b7c1", hash: "4e9b7c12d8a30f6e5c1b9a4d72f8e301c6b4a957", message: "test: add schema drift assertion for events", author: "Ada Lin", date: "2026-11-19", local: false },
      ],
    },
  ],
  rustlings: [
    {
      name: "main",
      current: true,
      remote: "origin",
      remoteBranch: "main",
      ahead: 0,
      behind: 0,
      commits: [
        { short: "8f2c1a0", hash: "8f2c1a04e7b93d5f2c8a1e6b40d9f372a5c8b146", message: "solve: iterators4 and smart_pointers exercises", author: "Ada Lin", date: "2025-11-12", local: false },
      ],
    },
  ],
};
