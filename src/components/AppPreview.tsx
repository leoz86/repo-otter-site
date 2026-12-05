import { useMemo, useState } from "react";
import {
  Check,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  Code2,
  Copy,
  Download,
  Eye,
  File,
  FileCode2,
  FileSpreadsheet,
  FileText,
  Folder,
  FolderOpen,
  FolderX,
  GitBranch,
  HardDrive,
  Moon,
  Pin,
  RefreshCw,
  Search,
  ShieldAlert,
  Square,
  Star,
  Sun,
  Terminal,
  Trash2,
  Upload,
  Wand2,
  X,
} from "lucide-react";
import { useI18n } from "../i18n";
import { useTheme } from "../lib/theme";
import { useToast } from "../lib/toast";
import { useRelease } from "../lib/release";
import {
  PROJECT_HISTORY,
  PROJECT_TREES,
  type DemoTreeNode,
  type NodeCategory,
} from "./appPreviewDetails";

type AppTab = "list" | "space" | "cleanup" | "about";
type SpaceSubTab = "usage" | "reclaim";
type DetailTab = "overview" | "readme" | "deps" | "structure" | "history";
type ProjectView = "all" | "attention" | "pinned" | "recent";

const TREE_CLASS_COLORS: Record<NodeCategory, string> = {
  source: "text-indigo-500",
  deps: "text-amber-500",
  build: "text-slate-400",
  vcs: "text-violet-500",
  ide: "text-cyan-500",
  cache: "text-zinc-400",
};

function categoryLabel(cat: NodeCategory, isZh: boolean): string {
  switch (cat) {
    case "deps":
      return isZh ? "依赖" : "deps";
    case "build":
      return isZh ? "构建" : "build";
    case "vcs":
      return isZh ? "版本库" : "vcs";
    case "ide":
      return "IDE";
    case "cache":
      return isZh ? "缓存" : "cache";
    default:
      return isZh ? "源码" : "source";
  }
}

function collectDirKeys(node: DemoTreeNode, prefix = ""): string[] {
  const key = prefix ? `${prefix}/${node.name}` : node.name;
  if (node.kind !== "dir" || !node.children?.length) return [];
  const res = [key];
  for (const child of node.children) {
    res.push(...collectDirKeys(child, key));
  }
  return res;
}

function TreeRows({
  node,
  prefix,
  depth,
  basePath,
  openKeys,
  onToggle,
  onCopyPath,
  isZh,
  hoverRow,
  muted,
  faint,
}: {
  node: DemoTreeNode;
  prefix: string;
  depth: number;
  basePath: string;
  openKeys: Set<string>;
  onToggle: (key: string) => void;
  onCopyPath: (fullPath: string) => void;
  isZh: boolean;
  hoverRow: string;
  muted: string;
  faint: string;
}) {
  const key = prefix ? `${prefix}/${node.name}` : node.name;
  const fullPath = depth === 0 ? basePath : `${basePath}/${key.split("/").slice(1).join("/")}`;
  const isDir = node.kind === "dir";
  const children = node.children ?? [];
  const isOpen = openKeys.has(key);
  const known = Boolean(node.tool) && node.category && node.category !== "source";
  const folderColor = node.category ? TREE_CLASS_COLORS[node.category] : "text-amber-500";

  return (
    <div>
      <div
        onClick={() => {
          if (isDir && children.length > 0) onToggle(key);
          else onCopyPath(fullPath);
        }}
        style={{ paddingLeft: depth * 14 + 4 }}
        title={isDir && children.length > 0 ? (isZh ? "点击展开/折叠目录" : "Click to toggle folder") : fullPath}
        className={`group flex items-center gap-1.5 rounded-md pr-2 py-1 cursor-pointer transition ${hoverRow}`}
      >
        {isDir && children.length > 0 ? (
          <span className={`grid h-4 w-4 shrink-0 place-items-center ${faint}`}>
            {isOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
          </span>
        ) : (
          <span className="h-4 w-4 shrink-0" />
        )}

        {isDir ? (
          isOpen ? (
            <FolderOpen size={13} className={`shrink-0 ${folderColor}`} />
          ) : (
            <Folder size={13} className={`shrink-0 ${folderColor}`} />
          )
        ) : (
          <File size={12} className={`shrink-0 ${faint}`} />
        )}

        <span className={`min-w-0 truncate ${isDir ? "font-medium" : muted}`}>
          {node.name}
        </span>

        {known && node.category && (
          <span className={`shrink-0 text-[10px] ${faint}`}>
            {node.tool} · {categoryLabel(node.category, isZh)}
          </span>
        )}

        {children.length > 0 && (
          <span className={`shrink-0 text-[10px] tabular-nums ${faint}`}>{children.length}</span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onCopyPath(fullPath);
          }}
          title={isZh ? "复制路径" : "Copy path"}
          className={`ml-auto opacity-0 group-hover:opacity-100 p-0.5 rounded ${faint} hover:text-indigo-500 transition cursor-pointer`}
        >
          <Copy size={11} />
        </button>

        <span className={`w-16 shrink-0 text-right font-mono text-[11px] tabular-nums ${faint}`}>
          {node.size}
        </span>
      </div>

      {isDir && isOpen &&
        children.map((child) => (
          <TreeRows
            key={`${key}/${child.name}`}
            node={child}
            prefix={key}
            depth={depth + 1}
            basePath={basePath}
            openKeys={openKeys}
            onToggle={onToggle}
            onCopyPath={onCopyPath}
            isZh={isZh}
            hoverRow={hoverRow}
            muted={muted}
            faint={faint}
          />
        ))}
    </div>
  );
}

interface DemoProject {
  id: string;
  name: string;
  dir: "Workspace" | "Archive";
  shortPath: string;
  fullPath: string;
  primaryLang: string;
  langColor: string;
  ecosystem: string;
  branch: string;
  remote: string;
  host: string;
  manifests: string[];
  stack: string[];
  dependencies: string[];
  tags: string[];
  sizeText: string;
  sizeMB: number;
  sourceSize: string;
  depSize: string;
  buildSize: string;
  vcsSize: string;
  goCacheSize?: string;
  ratios: { src: number; deps: number; build: number; git: number };
  lastActive: string;
  note: string;
  pinned: boolean;
  recent: boolean;
  isWorktree?: boolean;
  worktreeMain?: string;
  gitEmail?: string;
  envFiles?: string[];
  dirty?: number;
  unpushed?: number;
  behind?: number;
  untracked?: number;
  lastCommitMsg?: string;
  depGroups: { label: string; tool: string; size: string; path: string; count?: number }[];
  readme: string;
}

interface CleanableItem {
  path: string;
  projectName: string;
  name: string;
  root: "Workspace" | "Archive";
  sizeMB: number;
  sizeText: string;
  days: number;
  stale: boolean;
}

interface CacheItem {
  key: string;
  nameZh: string;
  nameEn: string;
  path: string;
  sizeMB: number;
  sizeText: string;
  cmd?: string;
  canTrash?: boolean;
}

interface OpenerItem {
  id: string;
  name: string;
  kind: "editor" | "terminal";
  custom?: boolean;
  cmd: string;
  installed: boolean;
}

const INITIAL_PROJECTS: DemoProject[] = [
  {
    id: "aurora-lab",
    name: "aurora-lab",
    dir: "Workspace",
    shortPath: "…/Workspace/aurora-lab",
    fullPath: "/Users/ada/Workspace/aurora-lab",
    primaryLang: "Python",
    langColor: "#3572A5",
    ecosystem: "Python",
    branch: "",
    remote: "",
    host: "",
    manifests: ["requirements.txt"],
    stack: ["PyTorch", "AI 模型", "GGUF"],
    dependencies: ["torch", "transformers", "httpx"],
    tags: ["实验"],
    sizeText: "3.00 GB",
    sizeMB: 3072,
    sourceSize: "3.00 GB",
    depSize: "0 B",
    buildSize: "0 B",
    vcsSize: "0 B",
    ratios: { src: 100, deps: 0, build: 0, git: 0 },
    lastActive: "1 年前",
    note: "本地 LLM 量化评测实验（无远端仓库）",
    pinned: false,
    recent: false,
    depGroups: [],
    readme: "# aurora-lab\n\n本地 LLM 量化评测实验目录，包含 `qwen3-8b.gguf`（3.00 GB）。",
  },
  {
    id: "aurora-web",
    name: "aurora-web",
    dir: "Workspace",
    shortPath: "…/Workspace/aurora-web",
    fullPath: "/Users/ada/Workspace/aurora-web",
    primaryLang: "TypeScript",
    langColor: "#3178C6",
    ecosystem: "Node.js",
    branch: "main",
    remote: "github.com/ada/aurora-web",
    host: "GitHub",
    manifests: ["package.json"],
    stack: ["React", "Next.js", "Tailwind CSS", "Playwright"],
    dependencies: [
      "next",
      "react",
      "react-dom",
      "tailwindcss",
      "typescript",
      "zod",
      "lucide-react",
      "@playwright/test",
      "vitest",
    ],
    tags: ["个人项目"],
    sizeText: "795 MB",
    sizeMB: 795,
    sourceSize: "18.0 MB",
    depSize: "420 MB",
    buildSize: "260 MB",
    vcsSize: "92.0 MB",
    ratios: { src: 4, deps: 53, build: 32, git: 11 },
    lastActive: "今天",
    note: "主站与控制台前端，发布走 release/v2 分支",
    pinned: true,
    recent: true,
    gitEmail: "ada@personal.dev",
    envFiles: [".env.local", ".env.production"],
    dirty: 4,
    unpushed: 1,
    untracked: 2,
    lastCommitMsg: "feat: add command palette & dependency filter",
    depGroups: [
      { label: "依赖包", tool: "node", count: 2, size: "420 MB", path: "/Users/ada/Workspace/aurora-web/node_modules" },
      { label: "构建产物", tool: "nextjs", size: "260 MB", path: "/Users/ada/Workspace/aurora-web/.next" },
      { label: "版本库", tool: "git", size: "92.0 MB", path: "/Users/ada/Workspace/aurora-web/.git" },
    ],
    readme: "# aurora-web\n\nModern React 19 + Next.js web console with Tailwind CSS 4.",
  },
  {
    id: "aurora-web-archive",
    name: "aurora-web",
    dir: "Archive",
    shortPath: "…/Archive/aurora-web",
    fullPath: "/Users/ada/Archive/aurora-web",
    primaryLang: "TypeScript",
    langColor: "#3178C6",
    ecosystem: "Node.js",
    branch: "release",
    remote: "github.com/ada/aurora-web",
    host: "GitHub",
    manifests: ["package.json"],
    stack: ["React", "Next.js"],
    dependencies: ["next", "react", "react-dom", "tailwindcss"],
    tags: ["个人项目"],
    sizeText: "709 MB",
    sizeMB: 709,
    sourceSize: "17.0 MB",
    depSize: "390 MB",
    buildSize: "210 MB",
    vcsSize: "88.0 MB",
    ratios: { src: 3, deps: 55, build: 30, git: 12 },
    lastActive: "9 个月前",
    note: "",
    pinned: false,
    recent: false,
    gitEmail: "ada@personal.dev",
    depGroups: [
      { label: "依赖包", tool: "node", size: "390 MB", path: "/Users/ada/Archive/aurora-web/node_modules" },
      { label: "构建产物", tool: "nextjs", size: "210 MB", path: "/Users/ada/Archive/aurora-web/.next" },
    ],
    readme: "# aurora-web (archive)\n\n早期归档副本，与 Workspace/aurora-web 指向同一远程仓库。",
  },
  {
    id: "cosmos-mobile",
    name: "cosmos-mobile",
    dir: "Workspace",
    shortPath: "…/Workspace/cosmos-mobile",
    fullPath: "/Users/ada/Workspace/cosmos-mobile",
    primaryLang: "Dart",
    langColor: "#00B4AB",
    ecosystem: "Flutter",
    branch: "develop",
    remote: "gitlab.com/acme/cosmos-mobile",
    host: "GitLab",
    manifests: ["pubspec.yaml"],
    stack: ["Flutter", "Dart", "Riverpod"],
    dependencies: ["flutter_riverpod", "dio", "go_router", "freezed"],
    tags: ["公司项目"],
    sizeText: "667 MB",
    sizeMB: 667,
    sourceSize: "24.0 MB",
    depSize: "340 MB",
    buildSize: "180 MB",
    vcsSize: "120 MB",
    ratios: { src: 4, deps: 51, build: 27, git: 18 },
    lastActive: "6 天前",
    note: "",
    pinned: false,
    recent: false,
    gitEmail: "ada@acme.io",
    depGroups: [
      { label: "依赖包", tool: "cocoapods", size: "340 MB", path: "/Users/ada/Workspace/cosmos-mobile/ios/Pods" },
      { label: "构建产物", tool: "dart", size: "180 MB", path: "/Users/ada/Workspace/cosmos-mobile/.dart_tool" },
    ],
    readme: "# cosmos-mobile\n\n跨平台移动端客户端（Flutter + Riverpod）。",
  },
  {
    id: "lumen-cli",
    name: "lumen-cli",
    dir: "Workspace",
    shortPath: "…/Workspace/lumen-cli",
    fullPath: "/Users/ada/Workspace/lumen-cli",
    primaryLang: "Rust",
    langColor: "#DEA584",
    ecosystem: "Rust",
    branch: "main",
    remote: "github.com/ada/lumen-cli",
    host: "GitHub",
    manifests: ["Cargo.toml"],
    stack: ["clap", "Tokio", "Serde"],
    dependencies: ["clap", "tokio", "serde", "serde_json", "anyhow"],
    tags: ["个人项目"],
    sizeText: "606 MB",
    sizeMB: 606,
    sourceSize: "3.0 MB",
    depSize: "64.0 MB",
    buildSize: "520 MB",
    vcsSize: "18.0 MB",
    ratios: { src: 1, deps: 11, build: 85, git: 3 },
    lastActive: "14 天前",
    note: "",
    pinned: false,
    recent: false,
    gitEmail: "ada@personal.dev",
    depGroups: [
      { label: "构建产物", tool: "rust", size: "520 MB", path: "/Users/ada/Workspace/lumen-cli/target" },
    ],
    readme: "# lumen-cli\n\n高速本地文件处理命令行工具。",
  },
  {
    id: "data-pipeline",
    name: "data-pipeline",
    dir: "Workspace",
    shortPath: "…/Workspace/data-pipeline",
    fullPath: "/Users/ada/Workspace/data-pipeline",
    primaryLang: "Python",
    langColor: "#3572A5",
    ecosystem: "Python",
    branch: "main",
    remote: "github.com/acme/data-pipeline",
    host: "GitHub",
    manifests: ["pyproject.toml", "Dockerfile"],
    stack: ["FastAPI", "Pandas", "Pydantic", "Docker"],
    dependencies: ["fastapi", "pandas", "duckdb", "pydantic", "httpx", "pytest"],
    tags: ["公司项目"],
    sizeText: "283 MB",
    sizeMB: 283,
    sourceSize: "2.0 MB",
    depSize: "240 MB",
    buildSize: "8.0 MB",
    vcsSize: "14.0 MB",
    ratios: { src: 1, deps: 89, build: 4, git: 6 },
    lastActive: "10 天前",
    note: "数仓 ETL 调度脚本",
    pinned: false,
    recent: false,
    gitEmail: "ada@personal.dev",
    envFiles: [".env"],
    depGroups: [
      { label: "依赖包", tool: "python", size: "240 MB", path: "/Users/ada/Workspace/data-pipeline/.venv" },
    ],
    readme: "# data-pipeline\n\n数仓 ETL 定时任务与 DuckDB 聚合管道。",
  },
  {
    id: "aurora-web-wt",
    name: "aurora-web",
    dir: "Workspace",
    shortPath: "…/Workspace/aurora-web-wt-auth",
    fullPath: "/Users/ada/Workspace/aurora-web-wt-auth",
    primaryLang: "TypeScript",
    langColor: "#3178C6",
    ecosystem: "Node.js",
    branch: "feat/passkey-auth",
    remote: "github.com/ada/aurora-web",
    host: "GitHub",
    manifests: ["package.json"],
    stack: ["React", "Next.js", "Tailwind CSS"],
    dependencies: ["next", "react", "react-dom", "tailwindcss", "zod"],
    tags: ["个人项目"],
    sizeText: "278 MB",
    sizeMB: 278,
    sourceSize: "18.0 MB",
    depSize: "210 MB",
    buildSize: "48.0 MB",
    vcsSize: "0 B",
    ratios: { src: 7, deps: 76, build: 17, git: 0 },
    lastActive: "昨天",
    note: "Passkey 登录特性分支的并行 Worktree（不计入重复克隆）",
    pinned: false,
    recent: true,
    isWorktree: true,
    worktreeMain: "/Users/ada/Workspace/aurora-web",
    gitEmail: "ada@personal.dev",
    envFiles: [".env.local"],
    dirty: 2,
    unpushed: 3,
    untracked: 1,
    lastCommitMsg: "wip: webauthn challenge verification",
    depGroups: [
      { label: "依赖包", tool: "node", size: "210 MB", path: "/Users/ada/Workspace/aurora-web-wt-auth/node_modules" },
      { label: "构建产物", tool: "nextjs", size: "48.0 MB", path: "/Users/ada/Workspace/aurora-web-wt-auth/.next" },
    ],
    readme: "# aurora-web (Worktree: feat/passkey-auth)\n\n通过 `git worktree add` 检出的独立分支目录。",
  },
  {
    id: "aurora-api",
    name: "aurora-api",
    dir: "Workspace",
    shortPath: "…/Workspace/aurora-api",
    fullPath: "/Users/ada/Workspace/aurora-api",
    primaryLang: "Go",
    langColor: "#00ADD8",
    ecosystem: "Go",
    branch: "main",
    remote: "github.com/acme/aurora-api",
    host: "GitHub",
    manifests: ["go.mod", "Dockerfile"],
    stack: ["Gin", "PostgreSQL", "Redis", "Docker"],
    dependencies: [
      "github.com/gin-gonic/gin",
      "github.com/redis/go-redis/v9",
      "github.com/lib/pq",
      "go.uber.org/zap",
    ],
    tags: ["公司项目"],
    sizeText: "234 MB",
    sizeMB: 234,
    sourceSize: "4.0 MB",
    depSize: "186 MB",
    buildSize: "12.0 MB",
    vcsSize: "31.0 MB",
    goCacheSize: "312 MB",
    ratios: { src: 2, deps: 80, build: 5, git: 13 },
    lastActive: "昨天",
    note: "核心网关服务，生产环境部署于 Kubernetes",
    pinned: true,
    recent: true,
    gitEmail: "ada@acme.io",
    envFiles: [".env"],
    behind: 2,
    lastCommitMsg: "perf: reduce redis pipeline allocations",
    depGroups: [
      { label: "版本库", tool: "git", size: "31.0 MB", path: "/Users/ada/Workspace/aurora-api/.git" },
    ],
    readme: "# aurora-api\n\n核心 Go 微服务网关。",
  },
  {
    id: "rustlings",
    name: "rustlings",
    dir: "Archive",
    shortPath: "…/Archive/rustlings",
    fullPath: "/Users/ada/Archive/rustlings",
    primaryLang: "Rust",
    langColor: "#DEA584",
    ecosystem: "Rust",
    branch: "main",
    remote: "github.com/rust-lang/rustlings",
    host: "GitHub",
    manifests: ["Cargo.toml"],
    stack: ["Rust", "Cargo"],
    dependencies: ["clap", "notify"],
    tags: ["开源项目"],
    sizeText: "446 MB",
    sizeMB: 446,
    sourceSize: "6.0 MB",
    depSize: "20.0 MB",
    buildSize: "380 MB",
    vcsSize: "40.0 MB",
    ratios: { src: 2, deps: 5, build: 84, git: 9 },
    lastActive: "1 年前",
    note: "",
    pinned: false,
    recent: false,
    depGroups: [
      { label: "构建产物", tool: "rust", size: "380 MB", path: "/Users/ada/Archive/rustlings/target" },
    ],
    readme: "# rustlings\n\nRust 官方练习题集。",
  },
];

const INITIAL_CLEANABLE: CleanableItem[] = [
  { path: "/Users/ada/Workspace/lumen-cli/target", projectName: "lumen-cli", name: "target", root: "Workspace", sizeMB: 520, sizeText: "520 MB", days: 14, stale: false },
  { path: "/Users/ada/Workspace/aurora-web/node_modules", projectName: "aurora-web", name: "node_modules", root: "Workspace", sizeMB: 420, sizeText: "420 MB", days: 0, stale: false },
  { path: "/Users/ada/Archive/aurora-web/node_modules", projectName: "aurora-web", name: "node_modules", root: "Archive", sizeMB: 390, sizeText: "390 MB", days: 278, stale: true },
  { path: "/Users/ada/Archive/rustlings/target", projectName: "rustlings", name: "target", root: "Archive", sizeMB: 380, sizeText: "380 MB", days: 596, stale: true },
  { path: "/Users/ada/Workspace/aurora-web/.next", projectName: "aurora-web", name: ".next", root: "Workspace", sizeMB: 260, sizeText: "260 MB", days: 0, stale: false },
  { path: "/Users/ada/Archive/aurora-web/.next", projectName: "aurora-web", name: ".next", root: "Archive", sizeMB: 210, sizeText: "210 MB", days: 278, stale: true },
  { path: "/Users/ada/Archive/old-etl/.venv", projectName: "old-etl", name: ".venv", root: "Archive", sizeMB: 185, sizeText: "185 MB", days: 697, stale: true },
  { path: "/Users/ada/Archive/vue-starter/node_modules", projectName: "vue-starter", name: "node_modules", root: "Archive", sizeMB: 68, sizeText: "68.0 MB", days: 297, stale: true },
];

const INITIAL_CACHES: CacheItem[] = [
  { key: "npm", nameZh: "npm 缓存", nameEn: "npm cache", path: "/Users/ada/.npm", sizeMB: 1180, sizeText: "1.15 GB", cmd: "npm cache clean --force" },
  { key: "go", nameZh: "Go 模块缓存", nameEn: "Go module cache", path: "/Users/ada/go/pkg/mod", sizeMB: 820, sizeText: "820 MB", cmd: "go clean -modcache" },
  { key: "pnpm", nameZh: "pnpm 缓存", nameEn: "pnpm store", path: "/Users/ada/.pnpm-store", sizeMB: 648, sizeText: "648 MB", cmd: "pnpm store prune" },
  { key: "gradle", nameZh: "Gradle 缓存", nameEn: "Gradle caches", path: "/Users/ada/.gradle/caches", sizeMB: 488, sizeText: "488 MB" },
  { key: "xcode", nameZh: "Xcode 编译缓存", nameEn: "Xcode DerivedData", path: "/Users/ada/Library/Developer/Xcode/DerivedData", sizeMB: 401, sizeText: "401 MB", canTrash: true },
  { key: "homebrew", nameZh: "Homebrew 缓存", nameEn: "Homebrew cache", path: "/Users/ada/Library/Caches/Homebrew", sizeMB: 205, sizeText: "205 MB", cmd: "brew cleanup -s" },
  { key: "pip", nameZh: "pip 缓存", nameEn: "pip cache", path: "/Users/ada/Library/Caches/pip", sizeMB: 91.6, sizeText: "91.6 MB", cmd: "pip cache purge" },
];

const OPENERS: OpenerItem[] = [
  { id: "cursor", name: "Cursor", kind: "editor", cmd: "cursor", installed: true },
  { id: "vscode", name: "Visual Studio Code", kind: "editor", cmd: "code", installed: true },
  { id: "zed", name: "Zed", kind: "editor", cmd: "zed", installed: true },
  { id: "goland", name: "GoLand", kind: "editor", cmd: "goland", installed: true },
  { id: "ghostty", name: "Ghostty", kind: "terminal", cmd: "ghostty", installed: true },
  { id: "iterm2", name: "iTerm2", kind: "terminal", cmd: "iTerm.app", installed: true },
  { id: "terminal", name: "Terminal", kind: "terminal", cmd: "Terminal.app", installed: true },
  { id: "nvim", name: "Neovim", kind: "editor", custom: true, cmd: "nvim {path}", installed: true },
  { id: "windsurf", name: "Windsurf", kind: "editor", cmd: "windsurf", installed: false },
  { id: "idea", name: "IntelliJ IDEA", kind: "editor", cmd: "idea", installed: false },
];

const SIDEBAR_TAGS = [
  { name: "个人项目", count: 5, color: "#6366f1" },
  { name: "公司项目", count: 4, color: "#f59e0b" },
  { name: "开源项目", count: 2, color: "#10b981" },
  { name: "实验", count: 1, color: "#ec4899" },
];

const ECOSYSTEMS = ["Flutter", "Go", "Node.js", "Python", "Rust"];

function matchDemoQuery(p: DemoProject, raw: string): boolean {
  const q = raw.trim().toLowerCase();
  if (!q) return true;
  for (const tok of q.split(/\s+/)) {
    if (tok.startsWith("dep:")) {
      const needle = tok.slice(4);
      if (needle && !p.dependencies.some((d) => d.toLowerCase().includes(needle))) return false;
      continue;
    }
    if (tok.startsWith("email:")) {
      const needle = tok.slice(6);
      if (needle && !(p.gitEmail ?? "").toLowerCase().includes(needle)) return false;
      continue;
    }
    if (tok === "has:env") {
      if (!(p.envFiles && p.envFiles.length > 0)) return false;
      continue;
    }
    if (tok === "is:worktree") {
      if (!p.isWorktree) return false;
      continue;
    }
    const hit =
      p.name.toLowerCase().includes(tok) ||
      p.fullPath.toLowerCase().includes(tok) ||
      p.ecosystem.toLowerCase().includes(tok) ||
      p.stack.some((s) => s.toLowerCase().includes(tok)) ||
      p.tags.some((t) => t.toLowerCase().includes(tok)) ||
      p.note.toLowerCase().includes(tok) ||
      (p.gitEmail ?? "").toLowerCase().includes(tok) ||
      p.dependencies.some((d) => d.toLowerCase().includes(tok));
    if (!hit) return false;
  }
  return true;
}

function formatMB(mb: number): string {
  if (mb >= 1024) return `${(mb / 1024).toFixed(2)} GB`;
  return `${mb.toFixed(mb < 100 ? 1 : 0)} MB`;
}

export function AppPreview() {
  const { lang } = useI18n();
  const isZh = lang === "zh";
  const { appDark, toggleAppTheme } = useTheme();
  const { showToast, copyText } = useToast();
  const { version } = useRelease();

  // Main navigation & filters
  const [tab, setTab] = useState<AppTab>("list");
  const [spaceSub, setSpaceSub] = useState<SpaceSubTab>("usage");
  const [detailTab, setDetailTab] = useState<DetailTab>("overview");
  const [projectView, setProjectView] = useState<ProjectView>("all");
  const [scopeDir, setScopeDir] = useState<"Workspace" | "Archive" | null>(null);
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [activeEco, setActiveEco] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  // Sidebar collapsible sections (0.1.7+)
  const [collapsed, setCollapsed] = useState({ dirs: false, tags: false, eco: false });

  // Interactive project state
  const [projects, setProjects] = useState<DemoProject[]>(INITIAL_PROJECTS);
  const [selectedId, setSelectedId] = useState<string>("aurora-web");
  const [refreshingId, setRefreshingId] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);

  // Open With menu + Default Editor/Terminal
  const [openWithOpen, setOpenWithOpen] = useState(false);
  const [defaultEditor, setDefaultEditor] = useState("cursor");
  const [defaultTerminal, setDefaultTerminal] = useState("ghostty");

  // Command Palette (inside window)
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState("");
  const [paletteIdx, setPaletteIdx] = useState(0);

  // Green-light cleanable dirs (interactive trash!)
  const [cleanable, setCleanable] = useState<CleanableItem[]>(INITIAL_CLEANABLE);
  const [onlyStale, setOnlyStale] = useState(true);
  const [checkedPaths, setCheckedPaths] = useState<Set<string>>(
    () => new Set(INITIAL_CLEANABLE.filter((c) => c.stale).map((c) => c.path)),
  );
  const [trashConfirmOpen, setTrashConfirmOpen] = useState(false);

  // Yellow-light system caches
  const [caches, setCaches] = useState<CacheItem[]>(INITIAL_CACHES);
  const [copiedCache, setCopiedCache] = useState<string | null>(null);
  const [dupOpen, setDupOpen] = useState(true);

  // Interactive code structure tree & git history states
  const [treeOpenByProject, setTreeOpenByProject] = useState<Record<string, Set<string>>>({});
  const [historyBranchByProject, setHistoryBranchByProject] = useState<Record<string, string>>({});
  const [copiedCommit, setCopiedCommit] = useState<string | null>(null);

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      if (scopeDir && p.dir !== scopeDir) return false;
      if (activeTag && !p.tags.includes(activeTag)) return false;
      if (activeEco && p.ecosystem !== activeEco && p.primaryLang !== activeEco) return false;
      if (projectView === "attention" && !(p.dirty || p.unpushed || p.behind)) return false;
      if (projectView === "pinned" && !p.pinned) return false;
      if (projectView === "recent" && !p.recent) return false;
      return matchDemoQuery(p, query);
    });
  }, [projects, scopeDir, activeTag, activeEco, projectView, query]);

  const activeProject = useMemo(
    () => filteredProjects.find((p) => p.id === selectedId) ?? filteredProjects[0] ?? projects[1]!,
    [filteredProjects, selectedId, projects],
  );

  const visibleCleanable = useMemo(
    () =>
      cleanable.filter((c) => {
        if (scopeDir && c.root !== scopeDir) return false;
        if (onlyStale && !c.stale) return false;
        return true;
      }),
    [cleanable, scopeDir, onlyStale],
  );

  const selectedCleanable = useMemo(
    () => visibleCleanable.filter((c) => checkedPaths.has(c.path)),
    [visibleCleanable, checkedPaths],
  );
  const selectedCleanableMB = useMemo(
    () => selectedCleanable.reduce((s, c) => s + c.sizeMB, 0),
    [selectedCleanable],
  );

  const paletteMatches = useMemo(
    () => projects.filter((p) => matchDemoQuery(p, paletteQuery)).slice(0, 7),
    [projects, paletteQuery],
  );

  const totalCacheMB = useMemo(() => caches.reduce((s, c) => s + c.sizeMB, 0), [caches]);
  const totalCleanableMB = useMemo(
    () => cleanable.filter((c) => !scopeDir || c.root === scopeDir).reduce((s, c) => s + c.sizeMB, 0),
    [cleanable, scopeDir],
  );
  const totalProjectsMB = useMemo(() => projects.reduce((s, p) => s + p.sizeMB, 0), [projects]);

  const activeTreemap = useMemo(() => {
    const list = (scopeDir ? projects.filter((p) => p.dir === scopeDir) : projects)
      .slice()
      .sort((a, b) => b.sizeMB - a.sizeMB)
      .slice(0, 6);
    const total = list.reduce((s, p) => s + p.sizeMB, 0) || 1;
    const palette = ["#4f46e5", "#0ea5e9", "#10b981", "#f59e0b", "#ec4899", "#8b5cf6"];
    const spans =
      list.length <= 2
        ? ["col-span-6 row-span-3", "col-span-6 row-span-3"]
        : [
            "col-span-5 row-span-3",
            "col-span-4 row-span-2",
            "col-span-3 row-span-2",
            "col-span-3 row-span-1",
            "col-span-2 row-span-1",
            "col-span-2 row-span-1",
          ];
    return list.map((p, idx) => ({
      id: p.id,
      name: p.isWorktree ? `${p.name} (WT)` : p.name,
      size: p.sizeText,
      pct: `${((p.sizeMB / total) * 100).toFixed(1)}%`,
      color: palette[idx % palette.length]!,
      col: spans[idx] ?? "col-span-2 row-span-1",
    }));
  }, [projects, scopeDir]);

  const activeTree = PROJECT_TREES[activeProject.id] ?? null;
  const activeTreeOpenKeys = useMemo(() => {
    const saved = treeOpenByProject[activeProject.id];
    if (saved) return saved;
    if (!activeTree) return new Set<string>();
    const defaults = new Set<string>([activeTree.name]);
    const srcChild = activeTree.children?.find((c) => c.name === "src" || c.name === "internal" || c.name === "weights");
    if (srcChild) defaults.add(`${activeTree.name}/${srcChild.name}`);
    return defaults;
  }, [treeOpenByProject, activeProject.id, activeTree]);

  const toggleTreeKey = (key: string) => {
    setTreeOpenByProject((prev) => {
      const next = new Set(activeTreeOpenKeys);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return { ...prev, [activeProject.id]: next };
    });
  };

  const expandAllTree = () => {
    if (!activeTree) return;
    setTreeOpenByProject((prev) => ({
      ...prev,
      [activeProject.id]: new Set(collectDirKeys(activeTree)),
    }));
  };

  const collapseAllTree = () => {
    if (!activeTree) return;
    setTreeOpenByProject((prev) => ({
      ...prev,
      [activeProject.id]: new Set([activeTree.name]),
    }));
  };

  const activeBranches = PROJECT_HISTORY[activeProject.id] ?? [];
  const selectedHistoryBranch =
    activeBranches.find((b) => b.name === historyBranchByProject[activeProject.id]) ??
    activeBranches.find((b) => b.current) ??
    activeBranches[0] ??
    null;

  // Quick tour presets replacing all static screenshots + interactive code tree & git history
  const jumpTour = (scene: string) => {
    setOpenWithOpen(false);
    setPaletteOpen(false);
    setTrashConfirmOpen(false);
    switch (scene) {
      case "list":
        setTab("list");
        setDetailTab("overview");
        setScopeDir(null);
        setActiveTag(null);
        setActiveEco(null);
        setProjectView("all");
        setQuery("");
        setSelectedId("aurora-web");
        break;
      case "structure":
        setTab("list");
        setSelectedId("aurora-web");
        setDetailTab("structure");
        break;
      case "history":
        setTab("list");
        setSelectedId("aurora-web");
        setDetailTab("history");
        break;
      case "reclaim":
        setTab("space");
        setSpaceSub("reclaim");
        setScopeDir(null);
        setOnlyStale(true);
        break;
      case "cleanup":
        setTab("cleanup");
        break;
      case "palette":
        setTab("list");
        setSelectedId("aurora-web");
        setPaletteQuery("");
        setPaletteIdx(0);
        setPaletteOpen(true);
        break;
      case "openwith":
        setTab("list");
        setDetailTab("overview");
        setSelectedId("aurora-web");
        setOpenWithOpen(true);
        break;
      case "deps":
        setTab("list");
        setSelectedId("aurora-web");
        setDetailTab("deps");
        break;
      case "space":
        setTab("space");
        setSpaceSub("usage");
        setScopeDir("Workspace");
        break;
      case "backup":
        setTab("about");
        break;
    }
  };

  const activeTourKey = paletteOpen
    ? "palette"
    : openWithOpen && tab === "list"
      ? "openwith"
      : tab === "list" && detailTab === "structure"
        ? "structure"
        : tab === "list" && detailTab === "history"
          ? "history"
          : tab === "list" && detailTab === "deps"
            ? "deps"
            : tab === "list"
              ? "list"
              : tab === "space" && spaceSub === "reclaim"
                ? "reclaim"
                : tab === "space"
                  ? "space"
                  : tab === "cleanup"
                    ? "cleanup"
                    : "backup";

  const handleScan = () => {
    if (scanning) return;
    setScanning(true);
    window.setTimeout(() => {
      setScanning(false);
      showToast(
        isZh
          ? `扫描完成：${projects.length} 个项目 · 38ms · 仅只读解析`
          : `Scan complete: ${projects.length} projects indexed in 38ms (read-only)`,
      );
    }, 450);
  };

  const handleRefreshSingle = (p: DemoProject) => {
    setRefreshingId(p.id);
    window.setTimeout(() => {
      setRefreshingId(null);
      showToast(
        isZh ? `已单独刷新 ${p.name} 的体积、依赖与 Git 状态` : `Refreshed ${p.name} size, deps & git state`,
      );
    }, 400);
  };

  const handleConfirmTrash = () => {
    const pathsToRemove = new Set(selectedCleanable.map((c) => c.path));
    const freed = formatMB(selectedCleanableMB);
    const count = pathsToRemove.size;
    setCleanable((prev) => prev.filter((c) => !pathsToRemove.has(c.path)));
    setCheckedPaths(new Set());
    setTrashConfirmOpen(false);
    showToast(
      isZh
        ? `已将 ${count} 个可重建目录移入系统废纸篓，释放 ${freed}（可随时恢复）`
        : `Moved ${count} regeneratable folder(s) to OS Trash, freeing ${freed}`,
    );
  };

  const handleTrashDerivedData = () => {
    setCaches((prev) => prev.filter((c) => c.key !== "xcode"));
    showToast(
      isZh
        ? "已将 Xcode DerivedData (401 MB) 移入系统废纸篓"
        : "Moved Xcode DerivedData (401 MB) to OS Trash",
    );
  };

  const togglePin = (id: string) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, pinned: !p.pinned } : p)));
  };

  const updateNote = (id: string, note: string) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, note } : p)));
  };

  const openEditorName = (id: string) => OPENERS.find((o) => o.id === id)?.name ?? "Cursor";
  const openTermName = (id: string) => OPENERS.find((o) => o.id === id)?.name ?? "Ghostty";

  // Styling helpers for app light / dark preview themes
  const border = appDark ? "border-zinc-800" : "border-slate-200";
  const panelBg = appDark ? "bg-[#141720]" : "bg-white";
  const subBg = appDark ? "bg-[#0F1117]" : "bg-slate-50/75";
  const muted = appDark ? "text-zinc-400" : "text-slate-500";
  const faint = appDark ? "text-zinc-500" : "text-slate-400";
  const hoverInk = appDark ? "hover:text-zinc-100" : "hover:text-slate-900";
  const hoverRow = appDark ? "hover:bg-zinc-800/70" : "hover:bg-slate-100";

  const TOUR_PILLS = [
    { key: "list", zh: "项目台账与体检", en: "Projects & Health" },
    { key: "structure", zh: "代码目录树", en: "Code Structure" },
    { key: "history", zh: "分支与提交记录", en: "Branches & History" },
    { key: "reclaim", zh: "绿灯废纸篓清理", en: "Safe Trash Cleanup" },
    { key: "cleanup", zh: "系统缓存官方命令", en: "Machine Caches" },
    { key: "palette", zh: "⌘K 命令面板", en: "⌘K Palette" },
    { key: "openwith", zh: "IDE 与终端直达", en: "IDEs & Terminals" },
    { key: "deps", zh: "依赖反查 (dep:)", en: "Dependency Lookup" },
    { key: "space", zh: "空间 Treemap", en: "Space Treemap" },
    { key: "backup", zh: "备份与换机迁移", en: "Backup & Migration" },
  ];

  return (
    <div id="preview" className="max-w-6xl mx-auto text-left">
      {/* 顶部快速场景切换导览栏 */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-1">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-zinc-400">
          <span className="px-2 py-0.5 rounded bg-indigo-600 dark:bg-indigo-500 text-white font-semibold">
            INTERACTIVE DEMO
          </span>
          <span>
            {isZh
              ? "1:1 还原 0.2.0-beta 实机界面 · 点击下方功能点直达体验，也可自由操作窗口内所有控件"
              : "Interactive 0.2.0-beta replica · Jump to any workflow or explore freely inside the window"}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-3.5">
        {TOUR_PILLS.map((pill) => {
          const active = activeTourKey === pill.key;
          return (
            <button
              key={pill.key}
              type="button"
              onClick={() => jumpTour(pill.key)}
              className={
                active
                  ? "px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-600 text-white shadow-xs transition-all cursor-pointer"
                  : "px-3 py-1.5 rounded-xl text-xs font-medium bg-white dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 border border-slate-200 dark:border-zinc-800 hover:border-indigo-400 hover:text-slate-900 dark:hover:text-zinc-100 transition-all cursor-pointer"
              }
            >
              {isZh ? pill.zh : pill.en}
            </button>
          );
        })}
      </div>

      {/* 桌面应用主窗口 */}
      <div
        className={`relative rounded-2xl overflow-hidden app-window-shadow transition-colors duration-200 border ${border} ${
          appDark ? "bg-[#0F1117] text-zinc-100" : "bg-white text-slate-900"
        }`}
      >
        {/* 顶栏 */}
        <div className={`px-3.5 py-2 border-b ${border} ${panelBg} flex flex-wrap items-center gap-2.5`}>
          <div className="flex items-center gap-1.5 mr-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
          </div>

          <div className="flex items-center gap-2 pr-1">
            <img src="/images/icon-small.png" alt="RepoOtter" className="w-6 h-6 rounded-md" />
            <div className="leading-tight">
              <div className="text-xs font-bold">RepoOtter</div>
              <div className={`text-[10px] font-mono ${faint}`}>
                {isZh
                  ? `${projects.length} 个项目 · 共 ${formatMB(totalProjectsMB)}`
                  : `${projects.length} projects · ${formatMB(totalProjectsMB)}`}
              </div>
            </div>
          </div>

          {/* 四个真实顶栏页签 */}
          <div className={`flex items-center p-0.5 rounded-lg border ${border} text-xs`}>
            {(
              [
                { key: "list", zh: "项目列表", en: "Projects" },
                { key: "space", zh: "空间分析", en: "Space" },
                { key: "cleanup", zh: "系统清理", en: "Cleanup" },
                { key: "about", zh: "关于", en: "About" },
              ] as const
            ).map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  setTab(item.key);
                  setOpenWithOpen(false);
                }}
                className={`px-2.5 py-1 rounded-md transition cursor-pointer ${
                  tab === item.key
                    ? appDark
                      ? "bg-indigo-500/20 text-indigo-300 font-semibold"
                      : "bg-indigo-50 text-indigo-600 font-semibold"
                    : `${muted} ${hoverInk}`
                }`}
              >
                {isZh ? item.zh : item.en}
              </button>
            ))}
          </div>

          {/* 搜索框 + ⌘K 按钮 */}
          <div className="relative flex-1 min-w-[180px] max-w-sm">
            <Search size={12} className={`absolute left-2.5 top-1/2 -translate-y-1/2 ${faint}`} />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (tab !== "list") setTab("list");
              }}
              placeholder={isZh ? "搜索项目、技术栈、dep:包名 或 has:env" : "Search repos, dep:pkg, email:, has:env"}
              className={`w-full pl-7 pr-14 py-1 rounded-lg border text-xs outline-none transition ${
                appDark
                  ? "bg-zinc-900 border-zinc-700 text-zinc-100 placeholder:text-zinc-500 focus:border-indigo-500"
                  : "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white"
              }`}
            />
            <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className={`p-0.5 rounded ${faint} hover:text-indigo-500 cursor-pointer`}
                >
                  <X size={11} />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setPaletteQuery("");
                  setPaletteIdx(0);
                  setPaletteOpen(true);
                }}
                title={isZh ? "打开命令面板" : "Open Command Palette"}
                className={`px-1.5 py-px rounded border font-mono text-[10px] cursor-pointer transition ${
                  appDark
                    ? "border-zinc-700 bg-zinc-800 text-zinc-300 hover:border-indigo-400"
                    : "border-slate-200 bg-white text-slate-500 hover:border-indigo-400 hover:text-indigo-600"
                }`}
              >
                ⌘K
              </button>
            </div>
          </div>

          {/* 右侧主题与扫描 */}
          <div className="ml-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleAppTheme}
              title={isZh ? "切换预览明暗主题" : "Toggle Preview Theme"}
              className={`p-1.5 rounded-lg border ${border} ${muted} hover:text-indigo-500 transition cursor-pointer`}
            >
              {appDark ? <Sun size={13} className="text-amber-400" /> : <Moon size={13} />}
            </button>
            <button
              type="button"
              onClick={handleScan}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium cursor-pointer transition"
            >
              <RefreshCw size={12} className={scanning ? "animate-spin" : ""} />
              <span>{isZh ? "扫描" : "Scan"}</span>
            </button>
          </div>
        </div>

        {/* 主体区域 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[560px]">
          {/* 左侧导航栏（列表与空间分析共用，与实机 0.2.0-beta 一致） */}
          {(tab === "list" || tab === "space") && (
            <aside className={`lg:col-span-2 border-b lg:border-b-0 lg:border-r ${border} ${panelBg} p-2.5 text-xs space-y-4`}>
              {/* 扫描目录 */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <button
                    type="button"
                    onClick={() => setCollapsed((c) => ({ ...c, dirs: !c.dirs }))}
                    className={`flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider ${faint} ${hoverInk} cursor-pointer`}
                  >
                    {collapsed.dirs ? <ChevronRight size={11} /> : <ChevronDown size={11} />}
                    <span>{isZh ? "扫描目录 2" : "Folders 2"}</span>
                  </button>
                  {scopeDir && (
                    <button
                      type="button"
                      onClick={() => setScopeDir(null)}
                      className="text-[10px] text-indigo-500 hover:underline cursor-pointer"
                    >
                      {isZh ? "全部" : "All"}
                    </button>
                  )}
                </div>
                {!collapsed.dirs && (
                  <div className="space-y-0.5">
                    {(
                      [
                        { name: "Workspace" as const, count: projects.filter((p) => p.dir === "Workspace").length, excludes: "archives, tmp" },
                        { name: "Archive" as const, count: projects.filter((p) => p.dir === "Archive").length, excludes: "" },
                      ]
                    ).map((d) => {
                      const active = scopeDir === d.name;
                      return (
                        <div
                          key={d.name}
                          className={`group flex items-center justify-between gap-1 rounded-md px-1.5 py-1 transition ${
                            active
                              ? appDark
                                ? "bg-indigo-500/20 text-indigo-300 font-medium"
                                : "bg-indigo-50 text-indigo-600 font-medium"
                              : hoverRow
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setScopeDir(active ? null : d.name)}
                            className="flex min-w-0 flex-1 items-center gap-1.5 text-left cursor-pointer"
                          >
                            {active ? <FolderOpen size={12} className="text-indigo-500 shrink-0" /> : <Folder size={12} className={`${faint} shrink-0`} />}
                            <span className="truncate">{d.name}</span>
                          </button>
                          {d.excludes && (
                            <button
                              type="button"
                              title={isZh ? `已排除子目录：${d.excludes}` : `Excludes: ${d.excludes}`}
                              onClick={() =>
                                showToast(
                                  isZh
                                    ? `${d.name} 扫描排除规则：${d.excludes}`
                                    : `${d.name} scan excludes: ${d.excludes}`,
                                )
                              }
                              className="text-indigo-500 p-0.5 rounded hover:bg-indigo-500/10 cursor-pointer"
                            >
                              <FolderX size={11} />
                            </button>
                          )}
                          <span className={`text-[10px] tabular-nums ${faint}`}>{d.count}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 标签与技术生态（仅在项目列表显示） */}
              {tab === "list" && (
                <>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <button
                        type="button"
                        onClick={() => setCollapsed((c) => ({ ...c, tags: !c.tags }))}
                        className={`flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider ${faint} ${hoverInk} cursor-pointer`}
                      >
                        {collapsed.tags ? <ChevronRight size={11} /> : <ChevronDown size={11} />}
                        <span>{isZh ? "标签 4" : "Tags 4"}</span>
                      </button>
                      <button
                        type="button"
                        title={isZh ? "自动标签规则" : "Auto-tag rules"}
                        onClick={() =>
                          showToast(
                            isZh
                              ? "自动标签规则已启用：3 条规则（按仓库所属用户与远程地址自动归类）"
                              : "Auto-tag rules active: 3 rules matching org/remote automatically",
                          )
                        }
                        className={`p-0.5 rounded ${faint} hover:text-indigo-500 cursor-pointer`}
                      >
                        <Wand2 size={11} />
                      </button>
                    </div>
                    {!collapsed.tags && (
                      <div className="space-y-0.5">
                        {SIDEBAR_TAGS.map((tag) => {
                          const active = activeTag === tag.name;
                          return (
                            <button
                              key={tag.name}
                              type="button"
                              onClick={() => setActiveTag(active ? null : tag.name)}
                              className={`w-full flex items-center justify-between gap-1.5 rounded-md px-1.5 py-1 transition cursor-pointer ${
                                active
                                  ? appDark
                                    ? "bg-indigo-500/20 text-indigo-300 font-medium"
                                    : "bg-indigo-50 text-indigo-600 font-medium"
                                  : hoverRow
                              }`}
                            >
                              <span className="flex items-center gap-1.5 truncate">
                                <span
                                  className="w-2 h-2 rounded-full shrink-0"
                                  style={{ background: tag.color }}
                                />
                                <span className="truncate">{tag.name}</span>
                              </span>
                              <span className={`text-[10px] tabular-nums ${faint}`}>
                                {projects.filter((p) => p.tags.includes(tag.name)).length}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => setCollapsed((c) => ({ ...c, eco: !c.eco }))}
                      className={`flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider ${faint} ${hoverInk} mb-1.5 cursor-pointer`}
                    >
                      {collapsed.eco ? <ChevronRight size={11} /> : <ChevronDown size={11} />}
                      <span>{isZh ? `技术生态 ${ECOSYSTEMS.length}` : `Stacks ${ECOSYSTEMS.length}`}</span>
                    </button>
                    {!collapsed.eco && (
                      <div className="flex flex-wrap gap-1">
                        {ECOSYSTEMS.map((eco) => {
                          const active = activeEco === eco;
                          return (
                            <button
                              key={eco}
                              type="button"
                              onClick={() => setActiveEco(active ? null : eco)}
                              className={`px-1.5 py-0.5 rounded border text-[10px] font-mono transition cursor-pointer ${
                                active
                                  ? "bg-indigo-600 text-white border-indigo-600"
                                  : appDark
                                    ? "bg-zinc-900 border-zinc-700 text-zinc-300 hover:border-zinc-500"
                                    : "bg-slate-50 border-slate-200 text-slate-600 hover:border-indigo-300"
                              }`}
                            >
                              {eco}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </>
              )}
            </aside>
          )}

          {/* ===================== TAB 1: 项目列表 + 详情面板 ===================== */}
          {tab === "list" && (
            <div className="lg:col-span-10 grid grid-cols-1 md:grid-cols-12 min-h-[560px]">
              {/* 中栏：项目卡片列表 */}
              <div className={`md:col-span-5 border-b md:border-b-0 md:border-r ${border} ${subBg} flex flex-col max-h-[580px]`}>
                {/* 状态分组栏 */}
                <div className={`px-3 py-2 border-b ${border} ${panelBg} flex flex-wrap items-center gap-1 text-[11px]`}>
                  {(
                    [
                      { key: "all", zh: "全部", en: "All", count: projects.length },
                      { key: "attention", zh: "需要关注", en: "Attention", count: projects.filter((p) => p.dirty || p.unpushed || p.behind).length },
                      { key: "pinned", zh: "置顶", en: "Pinned", count: projects.filter((p) => p.pinned).length },
                      { key: "recent", zh: "最近打开", en: "Recent", count: projects.filter((p) => p.recent).length },
                    ] as const
                  ).map((v) => (
                    <button
                      key={v.key}
                      type="button"
                      onClick={() => setProjectView(v.key)}
                      className={`px-2 py-0.5 rounded-md transition cursor-pointer ${
                        projectView === v.key
                          ? appDark
                            ? "bg-indigo-500/20 text-indigo-300 font-semibold"
                            : "bg-indigo-50 text-indigo-600 font-semibold"
                          : `${muted} ${hoverInk}`
                      }`}
                    >
                      {isZh ? v.zh : v.en} <span className="opacity-70 tabular-nums">{v.count}</span>
                    </button>
                  ))}
                </div>

                {/* 卡片流 */}
                <div className="p-2.5 space-y-2 overflow-y-auto flex-1">
                  {filteredProjects.length === 0 ? (
                    <div className={`py-12 text-center text-xs ${faint}`}>
                      {isZh ? "没有匹配的项目，试试清空筛选" : "No matching projects"}
                    </div>
                  ) : (
                    filteredProjects.map((p, idx) => {
                      const sel = p.id === activeProject.id;
                      return (
                        <div
                          key={p.id}
                          onClick={() => {
                            setSelectedId(p.id);
                            setOpenWithOpen(false);
                          }}
                          onDoubleClick={() =>
                            showToast(
                              isZh
                                ? `双击直达：正在使用默认编辑器 ${openEditorName(defaultEditor)} 打开 ${p.name}`
                                : `Double-click launch: Opening ${p.name} in ${openEditorName(defaultEditor)}`,
                            )
                          }
                          title={isZh ? "双击用默认编辑器打开" : "Double-click to open in default editor"}
                          className={`p-3 rounded-xl border transition cursor-pointer ${
                            sel
                              ? appDark
                                ? "border-indigo-500 bg-indigo-950/35"
                                : "border-indigo-500 bg-indigo-50/45"
                              : appDark
                                ? "border-zinc-800 bg-[#141720] hover:border-zinc-700"
                                : "border-slate-200 bg-white hover:border-slate-300"
                          }`}
                        >
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`w-4 h-4 rounded text-[10px] font-mono font-semibold flex items-center justify-center shrink-0 ${
                                sel
                                  ? "bg-indigo-600 text-white"
                                  : appDark
                                    ? "bg-zinc-800 text-zinc-400"
                                    : "bg-slate-100 text-slate-500"
                              }`}
                            >
                              {idx + 1}
                            </span>
                            <span className="font-semibold text-xs truncate flex-1">{p.name}</span>
                            {p.pinned && <Pin size={10} className="text-amber-500 shrink-0" fill="currentColor" />}
                            {p.isWorktree && (
                              <span className="px-1 py-px rounded border border-violet-500/30 bg-violet-500/10 text-violet-500 text-[9px] font-medium shrink-0">
                                WT
                              </span>
                            )}
                            {(p.dirty || p.unpushed || p.behind) && (
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                            )}
                            <span
                              className="px-1 py-px rounded text-[10px] shrink-0"
                              style={{ background: `${p.langColor}20`, color: p.langColor }}
                            >
                              {p.primaryLang}
                            </span>
                            {p.branch && (
                              <span className={`inline-flex items-center gap-0.5 text-[10px] ${faint} max-w-[78px] truncate`}>
                                <GitBranch size={9} className="shrink-0" />
                                <span className="truncate">{p.branch}</span>
                              </span>
                            )}
                          </div>

                          <div className={`mt-1 truncate font-mono text-[10px] ${faint}`}>{p.shortPath}</div>
                          {p.note && (
                            <div className={`mt-0.5 truncate text-[10px] ${muted}`}>{p.note}</div>
                          )}

                          <div className="mt-2 flex flex-wrap gap-1">
                            {p.stack.slice(0, 3).map((s) => (
                              <span
                                key={s}
                                className={`px-1.5 py-px rounded text-[10px] ${
                                  appDark ? "bg-zinc-800 text-zinc-300" : "bg-slate-100 text-slate-600"
                                }`}
                              >
                                {s}
                              </span>
                            ))}
                          </div>

                          <div className="mt-2 flex items-baseline justify-between text-xs font-mono">
                            <span className="font-semibold">{p.sizeText}</span>
                            <span className={`text-[10px] font-sans ${faint}`}>{p.lastActive}</span>
                          </div>
                          <div className={`mt-1 h-1.5 rounded-full overflow-hidden flex ${appDark ? "bg-zinc-800" : "bg-slate-200/70"}`}>
                            <div className="bg-indigo-500 h-full" style={{ width: `${p.ratios.src}%` }} />
                            <div className="bg-amber-500 h-full" style={{ width: `${p.ratios.deps}%` }} />
                            <div className="bg-slate-400 h-full" style={{ width: `${p.ratios.build}%` }} />
                            <div className="bg-violet-400 h-full" style={{ width: `${p.ratios.git}%` }} />
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* 右栏：项目深度详情面板 */}
              <div className={`md:col-span-7 ${panelBg} flex flex-col max-h-[580px]`}>
                {/* 详情头部 */}
                <div className={`px-4 py-3 border-b ${border}`}>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold truncate">{activeProject.name}</h3>
                    {activeProject.branch && (
                      <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded border ${border} text-[10px] font-mono ${muted}`}>
                        <GitBranch size={9} />
                        {activeProject.branch}
                      </span>
                    )}
                    {activeProject.isWorktree && (
                      <span className="px-1.5 py-0.5 rounded border border-violet-500/30 bg-violet-500/10 text-violet-500 text-[10px] font-medium">
                        Worktree
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => togglePin(activeProject.id)}
                      title={isZh ? "置顶 / 取消置顶" : "Pin / Unpin"}
                      className={`p-1 rounded transition cursor-pointer ${
                        activeProject.pinned ? "text-amber-500" : `${faint} ${hoverInk}`
                      }`}
                    >
                      <Pin size={12} fill={activeProject.pinned ? "currentColor" : "none"} />
                    </button>
                  </div>

                  <div className="mt-1.5 flex items-center gap-1.5">
                    <span className={`min-w-0 flex-1 truncate font-mono text-[11px] ${faint}`}>
                      {activeProject.fullPath}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText(activeProject.fullPath)}
                      title={isZh ? "复制路径" : "Copy path"}
                      className={`p-1 rounded ${faint} hover:text-indigo-500 cursor-pointer`}
                    >
                      <Copy size={12} />
                    </button>
                    <button
                      type="button"
                      onClick={() => showToast(`Finder: ${activeProject.fullPath}`)}
                      title={isZh ? "在文件管理器打开" : "Reveal in Finder"}
                      className={`p-1 rounded ${faint} hover:text-indigo-500 cursor-pointer`}
                    >
                      <FolderOpen size={12} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRefreshSingle(activeProject)}
                      title={isZh ? "刷新该项目（单项目即时刷新）" : "Refresh project"}
                      className={`p-1 rounded ${faint} hover:text-indigo-500 cursor-pointer`}
                    >
                      <RefreshCw size={12} className={refreshingId === activeProject.id ? "animate-spin text-indigo-500" : ""} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        showToast(
                          isZh
                            ? `正在使用默认终端 ${openTermName(defaultTerminal)} 打开 ${activeProject.fullPath}`
                            : `Opening ${activeProject.fullPath} in ${openTermName(defaultTerminal)}`,
                        )
                      }
                      title={isZh ? "在终端打开" : "Open in terminal"}
                      className={`p-1 rounded ${faint} hover:text-indigo-500 cursor-pointer`}
                    >
                      <Terminal size={12} />
                    </button>

                    {/* 打开方式下拉菜单（还原 app-openwith-v5） */}
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setOpenWithOpen((v) => !v)}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border ${border} text-[11px] ${muted} hover:border-indigo-400 cursor-pointer`}
                      >
                        <Code2 size={11} />
                        <span>{isZh ? "打开方式" : "Open with"}</span>
                        <ChevronDown size={10} />
                      </button>

                      {openWithOpen && (
                        <div
                          className={`absolute right-0 top-7 z-30 w-60 max-h-80 overflow-y-auto rounded-xl border ${border} ${panelBg} p-1.5 shadow-xl text-xs`}
                        >
                          {(
                            [
                              { title: isZh ? "编辑器" : "EDITORS", items: OPENERS.filter((o) => o.installed && !o.custom && o.kind === "editor") },
                              { title: isZh ? "终端" : "TERMINALS", items: OPENERS.filter((o) => o.installed && !o.custom && o.kind === "terminal") },
                              { title: isZh ? "自定义" : "CUSTOM", items: OPENERS.filter((o) => o.custom) },
                            ]
                          ).map((group) => (
                            <div key={group.title} className="mb-1 last:mb-0">
                              <div className={`px-2 pt-1 pb-0.5 text-[10px] font-semibold uppercase tracking-wider ${faint}`}>
                                {group.title}
                              </div>
                              {group.items.map((op) => {
                                const isDef =
                                  op.kind === "terminal"
                                    ? defaultTerminal === op.id
                                    : defaultEditor === op.id;
                                return (
                                  <div
                                    key={op.id}
                                    className={`group flex items-center gap-1 rounded-md pr-1 ${
                                      appDark ? "hover:bg-zinc-800" : "hover:bg-slate-100"
                                    }`}
                                  >
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setOpenWithOpen(false);
                                        showToast(`${op.name} → ${op.cmd.replace("{path}", activeProject.fullPath)}`);
                                      }}
                                      className="flex min-w-0 flex-1 items-center gap-2 px-2 py-1.5 text-left cursor-pointer"
                                    >
                                      {op.kind === "terminal" ? (
                                        <Terminal size={12} className="text-indigo-500 shrink-0" />
                                      ) : (
                                        <Code2 size={12} className="text-indigo-500 shrink-0" />
                                      )}
                                      <span className="truncate flex-1">{op.name}</span>
                                      {isDef ? (
                                        <span className="px-1 rounded bg-indigo-500/15 text-indigo-500 text-[9px] font-medium shrink-0">
                                          {isZh ? "默认" : "Default"}
                                        </span>
                                      ) : (
                                        <span className={`text-[10px] font-mono ${faint} shrink-0`}>{op.cmd}</span>
                                      )}
                                    </button>
                                    <button
                                      type="button"
                                      title={isZh ? "设为默认" : "Set as default"}
                                      onClick={() => {
                                        if (op.kind === "terminal") setDefaultTerminal(op.id);
                                        else setDefaultEditor(op.id);
                                        showToast(
                                          isZh
                                            ? `已将 ${op.name} 设为默认${op.kind === "terminal" ? "终端" : "编辑器"}`
                                            : `Set ${op.name} as default ${op.kind}`,
                                        );
                                      }}
                                      className={`p-1 rounded cursor-pointer ${
                                        isDef ? "text-amber-500" : `${faint} opacity-40 hover:opacity-100`
                                      }`}
                                    >
                                      <Star size={11} fill={isDef ? "currentColor" : "none"} />
                                    </button>
                                  </div>
                                );
                              })}
                            </div>
                          ))}

                          <div className={`my-1 h-px ${appDark ? "bg-zinc-800" : "bg-slate-200"}`} />
                          {OPENERS.filter((o) => !o.installed).map((op) => (
                            <div
                              key={op.id}
                              className={`flex items-center justify-between px-2 py-1 text-[11px] ${faint} opacity-60`}
                            >
                              <span>{op.name}</span>
                              <span className="text-[10px]">{isZh ? "未安装" : "Not installed"}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* 详情页签（与实机 DetailPanel.tsx 一致） */}
                <div className={`px-3 py-1.5 border-b ${border} flex flex-wrap gap-1 text-xs`}>
                  {(
                    [
                      { key: "overview", zh: "概览", en: "Overview" },
                      { key: "readme", zh: "README", en: "README" },
                      { key: "deps", zh: "依赖占用", en: "Dependencies" },
                      { key: "structure", zh: "代码目录", en: "Structure" },
                      { key: "history", zh: "提交记录", en: "History" },
                    ] as const
                  ).map((dt) => (
                    <button
                      key={dt.key}
                      type="button"
                      onClick={() => setDetailTab(dt.key)}
                      className={`px-2.5 py-1 rounded-md transition cursor-pointer ${
                        detailTab === dt.key
                          ? appDark
                            ? "bg-indigo-500/20 text-indigo-300 font-medium"
                            : "bg-indigo-50 text-indigo-600 font-medium"
                          : `${muted} ${hoverInk}`
                      }`}
                    >
                      {isZh ? dt.zh : dt.en}
                    </button>
                  ))}
                </div>

                {/* 详情内容区 */}
                <div className="p-4 overflow-y-auto flex-1 space-y-4 text-xs">
                  {detailTab === "overview" && (
                    <>
                      {/* 来源 */}
                      <div className="space-y-1">
                        <div className={`text-[11px] font-semibold ${muted}`}>{isZh ? "来源" : "Source"}</div>
                        <div className="flex items-center gap-3">
                          <span className={`w-16 shrink-0 ${faint}`}>{isZh ? "名称" : "Name"}</span>
                          <span className="font-mono">{activeProject.name}</span>
                        </div>
                        {activeProject.remote && (
                          <div className="flex items-center gap-3">
                            <span className={`w-16 shrink-0 ${faint}`}>{isZh ? "远程仓库" : "Remote"}</span>
                            <span className="font-mono text-indigo-500">{activeProject.remote}</span>
                          </div>
                        )}
                      </div>

                      {/* 备注（可直接编辑体验） */}
                      <div>
                        <div className={`text-[11px] font-semibold ${muted} mb-1`}>{isZh ? "备注" : "Note"}</div>
                        <textarea
                          rows={2}
                          value={activeProject.note}
                          onChange={(e) => updateNote(activeProject.id, e.target.value)}
                          placeholder={isZh ? "记一句这个项目是做什么的…" : "Add a local note…"}
                          className={`w-full resize-none rounded-lg border px-2.5 py-1.5 text-xs outline-none ${
                            appDark
                              ? "bg-zinc-900 border-zinc-700 text-zinc-100 focus:border-indigo-500"
                              : "bg-slate-50 border-slate-200 text-slate-800 focus:border-indigo-500 focus:bg-white"
                          }`}
                        />
                      </div>

                      {/* 仓库状态 */}
                      {activeProject.branch && (
                        <div>
                          <div className={`text-[11px] font-semibold ${muted} mb-1`}>{isZh ? "仓库状态" : "Git state"}</div>
                          <div className="space-y-0.5 text-[11px]">
                            {activeProject.dirty ? (
                              <div className="text-amber-500">
                                {isZh ? `${activeProject.dirty} 个文件有未提交的改动` : `${activeProject.dirty} uncommitted changes`}
                              </div>
                            ) : null}
                            {activeProject.unpushed ? (
                              <div className="text-amber-500">
                                {isZh ? `${activeProject.unpushed} 个提交还没有推送` : `${activeProject.unpushed} unpushed commit(s)`}
                              </div>
                            ) : null}
                            {activeProject.behind ? (
                              <div className="text-sky-500">
                                {isZh ? `落后远端 ${activeProject.behind} 个提交` : `${activeProject.behind} commit(s) behind remote`}
                              </div>
                            ) : null}
                            {!activeProject.dirty && !activeProject.unpushed && !activeProject.behind && (
                              <div className="text-emerald-500">{isZh ? "工作区干净，与远端同步" : "Working tree clean"}</div>
                            )}
                            {activeProject.lastCommitMsg && (
                              <div className={`${faint} font-mono text-[10px]`}>
                                {activeProject.lastCommitMsg}
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* 工程体检（只读）— 还原 app-list-v5 */}
                      <div>
                        <div className={`text-[11px] font-semibold ${muted} mb-1.5`}>
                          {isZh ? "工程体检（只读）" : "Engineering health (read-only)"}
                        </div>
                        <div className={`rounded-xl border ${border} ${subBg} p-3 space-y-2`}>
                          {activeProject.branch && (
                            <div className="flex items-center gap-3">
                              <span className={`w-20 shrink-0 ${faint}`}>{isZh ? "项目 Git 邮箱" : "Git email"}</span>
                              {activeProject.gitEmail ? (
                                <button
                                  type="button"
                                  onClick={() => setQuery(`email:${activeProject.gitEmail}`)}
                                  className="font-mono text-indigo-500 hover:underline cursor-pointer"
                                  title={isZh ? "点击按此邮箱筛选项目" : "Click to filter by this email"}
                                >
                                  {activeProject.gitEmail}
                                </button>
                              ) : (
                                <span className={faint}>{isZh ? "沿用全局配置" : "Uses global config"}</span>
                              )}
                            </div>
                          )}
                          {activeProject.isWorktree && activeProject.worktreeMain && (
                            <div className="flex items-center gap-3">
                              <span className={`w-20 shrink-0 ${faint}`}>{isZh ? "主仓库" : "Main repo"}</span>
                              <button
                                type="button"
                                onClick={() => setSelectedId("aurora-web")}
                                className="font-mono text-indigo-500 hover:underline truncate cursor-pointer"
                              >
                                {activeProject.worktreeMain}
                              </button>
                            </div>
                          )}
                          {activeProject.untracked ? (
                            <div className="flex items-center gap-3">
                              <span className={`w-20 shrink-0 ${faint}`}>{isZh ? "未跟踪文件" : "Untracked"}</span>
                              <span className="text-amber-500">
                                {isZh ? `${activeProject.untracked} 个未跟踪文件` : `${activeProject.untracked} untracked files`}
                              </span>
                            </div>
                          ) : null}
                          {activeProject.envFiles && activeProject.envFiles.length > 0 && (
                            <div className="pt-1">
                              <div className="flex items-center gap-1.5 text-amber-500 font-medium text-[11px]">
                                <ShieldAlert size={12} />
                                <span>{isZh ? "本地环境文件" : "Local env files"}</span>
                              </div>
                              <div className="mt-1 flex flex-wrap gap-1">
                                {activeProject.envFiles.map((f) => (
                                  <span
                                    key={f}
                                    className="px-1.5 py-px rounded border border-amber-500/30 bg-amber-500/10 font-mono text-[10px] text-amber-600 dark:text-amber-400"
                                  >
                                    {f}
                                  </span>
                                ))}
                              </div>
                              <p className={`mt-1 text-[10px] ${faint}`}>
                                {isZh ? "检测到本地 .env 文件，换机或清理前请留意备份" : "Local .env files found — remember to back up before migrating"}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* 空间构成 */}
                      <div>
                        <div className={`text-[11px] font-semibold ${muted} mb-1.5`}>{isZh ? "占用空间" : "Disk usage"}</div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-[11px]">
                          <div className={`p-2 rounded-lg border ${border} ${subBg}`}>
                            <div className={`${faint} text-[10px]`}>{isZh ? "源代码" : "Source"}</div>
                            <div className="font-bold mt-0.5">{activeProject.sourceSize}</div>
                          </div>
                          <div className={`p-2 rounded-lg border ${border} ${subBg}`}>
                            <div className={`${faint} text-[10px]`}>{isZh ? "依赖" : "Deps"}</div>
                            <div className="font-bold text-amber-500 mt-0.5">{activeProject.depSize}</div>
                          </div>
                          <div className={`p-2 rounded-lg border ${border} ${subBg}`}>
                            <div className={`${faint} text-[10px]`}>{isZh ? "构建产物" : "Build"}</div>
                            <div className="font-bold mt-0.5">{activeProject.buildSize}</div>
                          </div>
                          <div className={`p-2 rounded-lg border ${border} ${subBg}`}>
                            <div className={`${faint} text-[10px]`}>{isZh ? "版本库" : "Git"}</div>
                            <div className="font-bold mt-0.5">{activeProject.vcsSize}</div>
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {/* 依赖占用 + 直接依赖反查（还原 app-deps-v5） */}
                  {detailTab === "deps" && (
                    <div className="space-y-4">
                      {activeProject.depGroups.length > 0 ? (
                        <div className="space-y-2">
                          {activeProject.depGroups.map((g) => (
                            <div key={g.path} className={`rounded-lg border ${border} p-2.5`}>
                              <div className="flex items-baseline justify-between gap-2">
                                <span className="flex items-baseline gap-1.5">
                                  <span className="font-medium">{g.label}</span>
                                  <span className={`text-[11px] ${faint}`}>{g.tool}</span>
                                  {g.count && g.count > 1 && (
                                    <span className={`text-[10px] ${faint}`}>×{g.count}</span>
                                  )}
                                </span>
                                <span className="font-mono font-medium">{g.size}</span>
                              </div>
                              <div className={`mt-1 truncate font-mono text-[10px] ${faint}`}>{g.path}</div>
                            </div>
                          ))}
                          {activeProject.goCacheSize && (
                            <div className={`rounded-lg border ${border} p-2.5`}>
                              <div className="flex items-baseline justify-between">
                                <span className="font-medium">{isZh ? "模块缓存" : "Go module cache"}</span>
                                <span className="font-mono font-medium">{activeProject.goCacheSize}</span>
                              </div>
                              <div className={`mt-1 text-[10px] ${faint}`}>
                                {isZh ? "依赖在共享模块缓存中，不占项目目录" : "Stored in shared Go module cache"}
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <p className={faint}>{isZh ? "没有识别到独立依赖目录" : "No separate dependency folders"}</p>
                      )}

                      {activeProject.dependencies.length > 0 && (
                        <div>
                          <div className="flex items-baseline justify-between mb-1">
                            <span className="text-[12px] font-semibold">
                              {isZh ? "直接依赖包" : "Direct dependencies"}
                            </span>
                            <span className={`text-[10px] ${faint}`}>
                              {activeProject.dependencies.length} {isZh ? "个依赖" : "packages"}
                            </span>
                          </div>
                          <p className={`text-[11px] ${faint} mb-2`}>
                            {isZh
                              ? "点击任意依赖名，立即用 dep: 反查本机所有使用该包的项目"
                              : "Click any package to reverse-lookup every local project using it"}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {activeProject.dependencies.map((dep) => (
                              <button
                                key={dep}
                                type="button"
                                onClick={() => {
                                  setQuery(`dep:${dep}`);
                                  showToast(
                                    isZh ? `已按 dep:${dep} 反查本机项目` : `Filtering local projects by dep:${dep}`,
                                  );
                                }}
                                className={`px-2 py-0.5 rounded-md border font-mono text-[11px] transition cursor-pointer ${
                                  appDark
                                    ? "bg-zinc-900 border-zinc-700 text-zinc-300 hover:border-indigo-400 hover:text-indigo-300"
                                    : "bg-slate-50 border-slate-200 text-slate-700 hover:border-indigo-500 hover:text-indigo-600"
                                }`}
                              >
                                {dep}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {detailTab === "readme" && (
                    <div className={`rounded-xl border ${border} ${subBg} p-4 font-mono text-xs whitespace-pre-wrap leading-6`}>
                      {activeProject.readme}
                    </div>
                  )}

                  {/* 代码目录（1:1 复刻 StructureTree.tsx） */}
                  {detailTab === "structure" && (
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className={`text-[11px] ${faint}`}>
                          {isZh
                            ? "仅只读解析目录结构与体积，不读取代码正文 · 点击文件夹可展开/折叠"
                            : "Read-only folder tree & sizes · Click folders to expand or collapse"}
                        </span>
                        <div className="flex items-center gap-1.5 text-[11px]">
                          <button
                            type="button"
                            onClick={expandAllTree}
                            className={`px-2 py-0.5 rounded border ${border} ${muted} ${hoverInk} cursor-pointer`}
                          >
                            {isZh ? "全部展开" : "Expand all"}
                          </button>
                          <button
                            type="button"
                            onClick={collapseAllTree}
                            className={`px-2 py-0.5 rounded border ${border} ${muted} ${hoverInk} cursor-pointer`}
                          >
                            {isZh ? "折叠" : "Collapse"}
                          </button>
                        </div>
                      </div>

                      {activeTree ? (
                        <div className={`rounded-xl border ${border} ${subBg} p-2`}>
                          <TreeRows
                            node={activeTree}
                            prefix=""
                            depth={0}
                            basePath={activeProject.fullPath}
                            openKeys={activeTreeOpenKeys}
                            onToggle={toggleTreeKey}
                            onCopyPath={(fullPath) => {
                              copyText(fullPath);
                              showToast(
                                isZh ? `已复制路径：${fullPath}` : `Copied path: ${fullPath}`,
                              );
                            }}
                            isZh={isZh}
                            hoverRow={hoverRow}
                            muted={muted}
                            faint={faint}
                          />
                        </div>
                      ) : (
                        <p className={faint}>{isZh ? "没有可展示的目录结构" : "No directory structure"}</p>
                      )}
                    </div>
                  )}

                  {/* 提交记录（1:1 复刻 DetailPanel.tsx 分支 + 提交历史双栏布局） */}
                  {detailTab === "history" && (
                    !activeProject.branch || activeBranches.length === 0 ? (
                      <div className={`rounded-xl border ${border} ${subBg} p-6 text-center text-xs ${faint}`}>
                        {isZh
                          ? "不是 Git 仓库（该目录仅包含本地文件与模型权重）"
                          : "Not a Git repository"}
                      </div>
                    ) : (
                      <div className="flex flex-col sm:flex-row gap-3">
                        {/* 左侧本地分支列表 */}
                        <div className="sm:w-36 shrink-0">
                          <div className={`pb-1.5 text-[10px] font-semibold uppercase tracking-wider ${faint}`}>
                            {isZh ? "本地分支" : "Branches"}
                          </div>
                          <div className="space-y-0.5">
                            {activeBranches.map((br) => {
                              const active = selectedHistoryBranch?.name === br.name;
                              return (
                                <button
                                  key={br.name}
                                  type="button"
                                  onClick={() =>
                                    setHistoryBranchByProject((prev) => ({
                                      ...prev,
                                      [activeProject.id]: br.name,
                                    }))
                                  }
                                  className={`flex w-full items-center gap-1.5 rounded-md px-2 py-1.5 text-left transition cursor-pointer ${
                                    active
                                      ? appDark
                                        ? "bg-indigo-500/20 text-indigo-300 font-medium"
                                        : "bg-indigo-50 text-indigo-600 font-medium"
                                      : `${muted} ${hoverRow} ${hoverInk}`
                                  }`}
                                >
                                  <GitBranch size={11} className="shrink-0" />
                                  <span className="min-w-0 flex-1 truncate text-[11px] font-mono">
                                    {br.name}
                                  </span>
                                  {br.current && (
                                    <span className="shrink-0 text-[9px] text-indigo-500" title={isZh ? "当前分支" : "Current"}>
                                      ●
                                    </span>
                                  )}
                                  {br.ahead > 0 && (
                                    <span className="shrink-0 rounded bg-amber-500/15 px-1 text-[9px] text-amber-600 dark:text-amber-400">
                                      {br.ahead}
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* 右侧提交时间线 */}
                        {selectedHistoryBranch && (
                          <div className="min-w-0 flex-1 space-y-2">
                            <div className={`flex flex-wrap items-center gap-2 rounded-lg border ${border} ${subBg} px-3 py-2 text-[11px]`}>
                              <GitBranch size={12} className={`shrink-0 ${faint}`} />
                              <span className="font-mono font-semibold">{selectedHistoryBranch.name}</span>
                              {selectedHistoryBranch.remote && (
                                <span className={`truncate font-mono ${faint}`}>
                                  {selectedHistoryBranch.remote}/{selectedHistoryBranch.remoteBranch}
                                </span>
                              )}
                              <span className={`ml-auto shrink-0 ${faint}`}>
                                {selectedHistoryBranch.ahead > 0
                                  ? isZh
                                    ? `领先 ${selectedHistoryBranch.ahead} 个提交`
                                    : `${selectedHistoryBranch.ahead} ahead`
                                  : isZh
                                    ? "无未推送提交"
                                    : "Up to date"}
                                {selectedHistoryBranch.behind > 0 &&
                                  (isZh
                                    ? ` · 落后 ${selectedHistoryBranch.behind} 个提交`
                                    : ` · ${selectedHistoryBranch.behind} behind`)}
                              </span>
                            </div>

                            <div className="space-y-0.5">
                              {selectedHistoryBranch.commits.map((commit) => (
                                <div
                                  key={commit.hash}
                                  className={`rounded-lg px-2.5 py-1.5 transition ${hoverRow}`}
                                >
                                  <div className="flex items-baseline gap-2">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        copyText(commit.hash);
                                        setCopiedCommit(commit.hash);
                                        showToast(
                                          isZh
                                            ? `已复制完整提交哈希 ${commit.short}`
                                            : `Copied commit hash ${commit.short}`,
                                        );
                                        window.setTimeout(
                                          () => setCopiedCommit((h) => (h === commit.hash ? null : h)),
                                          1400,
                                        );
                                      }}
                                      title={isZh ? "点击复制完整 Commit SHA" : "Click to copy full commit SHA"}
                                      className={`shrink-0 font-mono text-[10px] hover:text-indigo-500 cursor-pointer ${
                                        copiedCommit === commit.hash ? "text-emerald-500" : faint
                                      }`}
                                    >
                                      {copiedCommit === commit.hash ? "copied" : commit.short}
                                    </button>
                                    <span className="min-w-0 flex-1 truncate text-[12px]">
                                      {commit.message}
                                    </span>
                                    {commit.local ? (
                                      <span className="shrink-0 rounded bg-amber-500/15 px-1.5 py-px text-[10px] text-amber-600 dark:text-amber-400">
                                        {isZh ? "仅本地" : "Local"}
                                      </span>
                                    ) : (
                                      <span className="shrink-0 rounded bg-emerald-500/15 px-1.5 py-px text-[10px] text-emerald-600 dark:text-emerald-400">
                                        {isZh ? "已推送" : "Remote"}
                                      </span>
                                    )}
                                  </div>
                                  <div className={`mt-0.5 flex items-center gap-2 pl-[54px] text-[10px] ${faint}`}>
                                    <span className="truncate">{commit.author}</span>
                                    <span className="shrink-0 font-mono">{commit.date}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ===================== TAB 2: 空间分析 + 绿灯废纸篓清理 ===================== */}
          {tab === "space" && (
            <div className="lg:col-span-10 flex flex-col min-h-[560px]">
              {/* 子页签切换 */}
              <div className={`px-4 py-2 border-b ${border} ${panelBg} flex items-center gap-2 text-xs`}>
                <span className="font-semibold">{scopeDir ?? (isZh ? "全部目录" : "All folders")}</span>
                <div className={`flex items-center p-0.5 rounded-lg border ${border}`}>
                  <button
                    type="button"
                    onClick={() => setSpaceSub("usage")}
                    className={`px-2.5 py-0.5 rounded-md cursor-pointer transition ${
                      spaceSub === "usage"
                        ? appDark
                          ? "bg-indigo-500/20 text-indigo-300 font-semibold"
                          : "bg-indigo-50 text-indigo-600 font-semibold"
                        : muted
                    }`}
                  >
                    {isZh ? "占用分布" : "Disk usage"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSpaceSub("reclaim")}
                    className={`px-2.5 py-0.5 rounded-md cursor-pointer transition ${
                      spaceSub === "reclaim"
                        ? appDark
                          ? "bg-indigo-500/20 text-indigo-300 font-semibold"
                          : "bg-indigo-50 text-indigo-600 font-semibold"
                        : muted
                    }`}
                  >
                    {isZh ? "可回收空间" : "Reclaimable"}
                  </button>
                </div>
              </div>

              {/* 占用分布 Treemap（还原 app-space-root-v5） */}
              {spaceSub === "usage" && (
                <div className="p-4 grid grid-cols-1 md:grid-cols-12 gap-5 flex-1">
                  <div className="md:col-span-8 flex flex-col">
                    <div className="grid grid-cols-12 grid-rows-3 gap-1.5 h-[390px]">
                      {activeTreemap.map((tile) => (
                        <button
                          key={tile.id}
                          type="button"
                          onClick={() => {
                            setSelectedId(tile.id);
                            setTab("list");
                            setDetailTab("overview");
                            showToast(isZh ? `已下钻定位到 ${tile.name}` : `Jumped to ${tile.name}`);
                          }}
                          style={{ background: tile.color }}
                          className={`${tile.col} rounded-lg p-3 text-left text-white flex flex-col justify-between hover:brightness-110 transition cursor-pointer overflow-hidden`}
                        >
                          <div>
                            <div className="font-bold text-xs truncate">{tile.name}</div>
                            <div className="font-mono text-[11px] opacity-90">{tile.size}</div>
                          </div>
                          <div className="font-mono text-[10px] opacity-75">{tile.pct}</div>
                        </button>
                      ))}
                    </div>
                    <p className={`mt-2 text-[11px] ${faint}`}>
                      {isZh
                        ? "点击任意色块直接跳转项目详情 · 图里只画前 15 项（不做伪合并桶）"
                        : "Click any block to inspect the project · Top 15 items shown without synthetic 'Other' bucket"}
                    </p>
                  </div>

                  <div className="md:col-span-4 space-y-2.5">
                    <div className={`text-[11px] font-semibold uppercase tracking-wider ${faint}`}>
                      {isZh ? "占用排行" : "Top Usage"}
                    </div>
                    {activeTreemap.map((tile, i) => (
                      <button
                        key={tile.id}
                        type="button"
                        onClick={() => {
                          setSelectedId(tile.id);
                          setTab("list");
                        }}
                        className="w-full text-left group cursor-pointer"
                      >
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="flex items-center gap-2 truncate">
                            <span className={`font-mono text-[10px] ${faint}`}>{i + 1}</span>
                            <span className="font-medium group-hover:text-indigo-500 truncate">{tile.name}</span>
                          </span>
                          <span className="font-mono text-[11px] shrink-0">
                            {tile.size} <span className={`${faint} ml-1`}>{tile.pct}</span>
                          </span>
                        </div>
                        <div className={`h-1 rounded-full overflow-hidden ${appDark ? "bg-zinc-800" : "bg-slate-200"}`}>
                          <div
                            className="h-full rounded-full"
                            style={{ width: tile.pct, background: tile.color }}
                          />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 绿灯可回收空间（还原 app-reclaim-v5） */}
              {spaceSub === "reclaim" && (
                <div className="p-4 space-y-4 overflow-y-auto max-h-[520px]">
                  <div className={`rounded-xl border ${border} ${panelBg} px-4 py-3`}>
                    <div className="flex items-baseline gap-2">
                      <HardDrive size={14} className={faint} />
                      <span className="text-xl font-bold font-mono">
                        {formatMB(totalCleanableMB + 709)}
                      </span>
                      <span className={`text-xs ${muted}`}>{isZh ? "可以清出来" : "reclaimable"}</span>
                    </div>
                    <div className={`mt-1 flex flex-wrap gap-4 text-[11px] ${faint}`}>
                      <span>{isZh ? "可清理的依赖与构建产物" : "Cleanable deps/builds"} · {formatMB(totalCleanableMB)}</span>
                      <span>{isZh ? "重复项目" : "Duplicates"} · 709 MB</span>
                      <span>{isZh ? "久未动过的项目" : "Stale repos"} · 4</span>
                    </div>
                  </div>

                  {/* 绿灯清理区块 */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className={`text-[10px] font-semibold uppercase tracking-wider ${faint}`}>
                        {isZh ? "可清理的依赖与构建产物（绿灯安全区）" : "Cleanable dependencies & build folders"}
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                        <div className={`flex rounded-md border ${border} p-0.5`}>
                          <button
                            type="button"
                            onClick={() => setOnlyStale(false)}
                            className={`px-2 py-0.5 rounded cursor-pointer ${
                              !onlyStale ? "bg-indigo-500/15 text-indigo-500 font-semibold" : muted
                            }`}
                          >
                            {isZh ? `全部 (${cleanable.length})` : `All (${cleanable.length})`}
                          </button>
                          <button
                            type="button"
                            onClick={() => setOnlyStale(true)}
                            className={`px-2 py-0.5 rounded cursor-pointer ${
                              onlyStale ? "bg-indigo-500/15 text-indigo-500 font-semibold" : muted
                            }`}
                          >
                            {isZh
                              ? `仅久未动过 (${cleanable.filter((c) => c.stale).length})`
                              : `Stale (${cleanable.filter((c) => c.stale).length})`}
                          </button>
                        </div>

                        {visibleCleanable.length > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              if (selectedCleanable.length === visibleCleanable.length) {
                                setCheckedPaths(new Set());
                              } else {
                                setCheckedPaths(new Set(visibleCleanable.map((c) => c.path)));
                              }
                            }}
                            className={`px-2 py-1 rounded-md border ${border} ${muted} ${hoverInk} cursor-pointer`}
                          >
                            {selectedCleanable.length === visibleCleanable.length
                              ? isZh ? "取消全选" : "Clear"
                              : isZh ? "全选" : "Select all"}
                          </button>
                        )}

                        {selectedCleanable.length > 0 && (
                          <button
                            type="button"
                            onClick={() => setTrashConfirmOpen(true)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white font-medium cursor-pointer"
                          >
                            <Trash2 size={11} />
                            <span>
                              {isZh
                                ? `移入废纸篓（${selectedCleanable.length} 项 · ${formatMB(selectedCleanableMB)}）`
                                : `Move to Trash (${selectedCleanable.length} · ${formatMB(selectedCleanableMB)})`}
                            </span>
                          </button>
                        )}

                        {cleanable.length < INITIAL_CLEANABLE.length && (
                          <button
                            type="button"
                            onClick={() => {
                              setCleanable(INITIAL_CLEANABLE);
                              setCheckedPaths(new Set(INITIAL_CLEANABLE.filter((c) => c.stale).map((c) => c.path)));
                            }}
                            className="text-indigo-500 hover:underline px-1 cursor-pointer"
                          >
                            {isZh ? "重置演示" : "Reset demo"}
                          </button>
                        )}
                      </div>
                    </div>

                    <p className={`text-[11px] ${faint} mb-2`}>
                      {isZh
                        ? "仅列出通过清单校验且不含 Git 跟踪文件的可重建目录；清理时默认移入系统废纸篓，可随时恢复。"
                        : "Only lists regeneratable folders verified by manifest & git-tracked gates; always moved to OS Trash."}
                    </p>

                    <div className={`rounded-xl border ${border} ${panelBg} divide-y ${appDark ? "divide-zinc-800" : "divide-slate-100"}`}>
                      {visibleCleanable.length === 0 ? (
                        <div className={`p-4 text-center text-xs ${faint}`}>
                          {isZh ? "当前筛选下已全部清理完毕！" : "All cleaned!"}
                        </div>
                      ) : (
                        visibleCleanable.map((item) => {
                          const checked = checkedPaths.has(item.path);
                          return (
                            <div
                              key={item.path}
                              onClick={() =>
                                setCheckedPaths((prev) => {
                                  const next = new Set(prev);
                                  if (next.has(item.path)) next.delete(item.path);
                                  else next.add(item.path);
                                  return next;
                                })
                              }
                              className="flex items-center gap-2 px-3 py-2 text-xs cursor-pointer hover:bg-indigo-500/5"
                            >
                              <span className={checked ? "text-indigo-500" : faint}>
                                {checked ? <CheckSquare size={14} /> : <Square size={14} />}
                              </span>
                              <span className="font-semibold shrink-0">{item.projectName}</span>
                              <span className={`px-1.5 py-px rounded font-mono text-[10px] ${appDark ? "bg-zinc-800 text-zinc-300" : "bg-slate-100 text-slate-600"}`}>
                                {item.name}
                              </span>
                              {item.stale && (
                                <span className="px-1.5 py-px rounded border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] shrink-0">
                                  {isZh ? `${item.days} 天未动` : `${item.days}d idle`}
                                </span>
                              )}
                              <span className={`min-w-0 flex-1 truncate font-mono text-[11px] ${faint}`}>
                                {item.path}
                              </span>
                              <span className="font-mono text-xs shrink-0">{item.sizeText}</span>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ===================== TAB 3: 系统清理（黄灯区，还原 app-cleanup-v5） ===================== */}
          {tab === "cleanup" && (
            <div className="lg:col-span-12 p-5 space-y-5 overflow-y-auto max-h-[580px]">
              <div className={`rounded-xl border ${border} ${panelBg} px-4 py-3`}>
                <div className="flex items-baseline gap-2">
                  <HardDrive size={14} className={faint} />
                  <span className="text-xl font-bold font-mono">{formatMB(totalCacheMB + 709)}</span>
                  <span className={`text-xs ${muted}`}>{isZh ? "可以清出来" : "reclaimable"}</span>
                </div>
                <div className={`mt-1 flex flex-wrap gap-4 text-[11px] ${faint}`}>
                  <span>{isZh ? "重复项目（已自动排除 Worktree）" : "Duplicate clones (Worktrees excluded)"} · 709 MB</span>
                  <span>{isZh ? "系统缓存" : "Machine caches"} · {formatMB(totalCacheMB)}</span>
                </div>
              </div>

              {/* 重复项目 */}
              <div>
                <div className={`text-[10px] font-semibold uppercase tracking-wider ${faint} mb-1.5`}>
                  {isZh ? "重复项目" : "Duplicate repositories"}
                </div>
                <div className={`rounded-xl border ${border} ${panelBg} px-3.5 py-2 text-xs`}>
                  <button
                    type="button"
                    onClick={() => setDupOpen((v) => !v)}
                    className="w-full flex items-center gap-2 py-1 text-left cursor-pointer"
                  >
                    <span className="font-semibold flex-1">aurora-web</span>
                    <span className={`text-[11px] ${faint}`}>{isZh ? "2 份（不含 Worktree）" : "2 copies"}</span>
                    <span className="font-mono font-medium">709 MB</span>
                    {dupOpen ? <ChevronDown size={12} className={faint} /> : <ChevronRight size={12} className={faint} />}
                  </button>
                  {dupOpen && (
                    <div className="mt-1.5 space-y-1 pl-2 border-t border-slate-200/60 dark:border-zinc-800 pt-2 font-mono text-[11px]">
                      <div className="flex items-center gap-2">
                        <span className="w-10 text-indigo-500 font-sans text-[10px] font-semibold">{isZh ? "保留" : "Keep"}</span>
                        <span className={`flex-1 truncate ${faint}`}>/Users/ada/Workspace/aurora-web</span>
                        <span>795 MB</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-10" />
                        <span className={`flex-1 truncate ${faint}`}>/Users/ada/Archive/aurora-web</span>
                        <span>709 MB</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* 黄灯系统缓存列表 */}
              <div>
                <div className={`text-[10px] font-semibold uppercase tracking-wider ${faint} mb-1.5`}>
                  {isZh ? "系统缓存（官方清理命令 + 目录定位）" : "Machine caches (official CLI commands)"}
                </div>
                <div className={`rounded-xl border ${border} ${panelBg} divide-y ${appDark ? "divide-zinc-800" : "divide-slate-100"}`}>
                  {caches.map((cache) => (
                    <div key={cache.key} className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 px-3.5 py-2.5 text-xs">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{isZh ? cache.nameZh : cache.nameEn}</span>
                          <span className={`truncate font-mono text-[11px] ${faint}`}>{cache.path}</span>
                        </div>
                        {cache.cmd && (
                          <div className={`mt-0.5 font-mono text-[10px] ${muted}`}>$ {cache.cmd}</div>
                        )}
                      </div>
                      <span className="font-mono text-xs shrink-0">{cache.sizeText}</span>
                      {cache.cmd && (
                        <button
                          type="button"
                          onClick={() => {
                            copyText(cache.cmd!);
                            setCopiedCache(cache.key);
                            window.setTimeout(() => setCopiedCache((c) => (c === cache.key ? null : c)), 1500);
                          }}
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-md border ${border} text-[11px] ${muted} hover:border-indigo-400 cursor-pointer shrink-0`}
                        >
                          {copiedCache === cache.key ? (
                            <>
                              <Check size={11} className="text-emerald-500" />
                              <span className="text-emerald-500">{isZh ? "已复制命令" : "Copied"}</span>
                            </>
                          ) : (
                            <>
                              <Copy size={11} />
                              <span>{isZh ? "复制清理命令" : "Copy command"}</span>
                            </>
                          )}
                        </button>
                      )}
                      {cache.canTrash && (
                        <button
                          type="button"
                          onClick={handleTrashDerivedData}
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-md border ${border} text-[11px] ${muted} hover:border-indigo-400 hover:text-indigo-500 cursor-pointer shrink-0`}
                        >
                          <Trash2 size={11} />
                          <span>{isZh ? "移入废纸篓" : "Move to Trash"}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => showToast(`Finder: ${cache.path}`)}
                        title={isZh ? "在文件管理器打开" : "Reveal in Finder"}
                        className={`p-1 rounded ${faint} hover:text-indigo-500 cursor-pointer shrink-0`}
                      >
                        <FolderOpen size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ===================== TAB 4: 关于 · 备份与换机迁移（还原 app-backup-v5） ===================== */}
          {tab === "about" && (
            <div className="lg:col-span-12 p-6 space-y-6 overflow-y-auto max-h-[580px]">
              <div className="flex items-center gap-4">
                <img src="/images/icon-small.png" alt="RepoOtter" className="w-14 h-14 rounded-2xl" />
                <div>
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-lg font-bold">{isZh ? "獭库 RepoOtter" : "RepoOtter"}</h3>
                    <span className={`px-2 py-0.5 rounded-md border ${border} font-mono text-[11px] ${faint}`}>
                      v{version}
                    </span>
                  </div>
                  <p className={`text-xs ${muted} mt-1`}>
                    {isZh
                      ? "扫描本机目录里的项目，弄清它们叫什么、占多大空间、用什么技术写的；所有分析在本地完成。"
                      : "Local-first developer repository inventory, space X-Ray, safe Trash cleanup & launcher."}
                  </p>
                </div>
              </div>

              <div className={`rounded-xl border ${border} ${panelBg} p-4`}>
                <div className={`text-[10px] font-semibold uppercase tracking-wider ${faint} mb-1.5`}>
                  {isZh ? "备份与换机迁移" : "Backup & Machine Migration"}
                </div>
                <p className={`text-xs ${muted} mb-3`}>
                  {isZh
                    ? "导出或合并导入你的标签、自动规则、备注、置顶、排除目录与自定义打开方式；也可生成项目清单或换机 clone 脚本。"
                    : "Export/import tags, rules, notes, pins, excludes & custom openers, or generate inventories and clone scripts."}
                </p>
                <div className="flex flex-wrap gap-2 text-xs">
                  {[
                    { icon: Download, zh: "导出配置 (JSON)", en: "Export Config (JSON)", msg: "repootter-config-2026-12-05.json" },
                    { icon: Upload, zh: "导入配置 (JSON)", en: "Import Config (JSON)", msg: isZh ? "已合并导入 18 项配置" : "Merged 18 config items" },
                    { icon: FileText, zh: "导出清单 (Markdown)", en: "Export Markdown", msg: "repootter-inventory-2026-12-05.md" },
                    { icon: FileSpreadsheet, zh: "导出清单 (CSV)", en: "Export CSV", msg: "repootter-inventory-2026-12-05.csv" },
                    { icon: FileCode2, zh: "生成换机 Clone 脚本", en: "Generate Clone Script (.sh)", msg: "repootter-migrate-2026-12-05.sh（含仅本机项目备份提醒）" },
                  ].map((btn) => {
                    const Icon = btn.icon;
                    return (
                      <button
                        key={btn.zh}
                        type="button"
                        onClick={() => showToast(`${isZh ? btn.zh : btn.en} → ${btn.msg}`)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ${border} ${subBg} hover:border-indigo-400 transition cursor-pointer`}
                      >
                        <Icon size={13} className={muted} />
                        <span>{isZh ? btn.zh : btn.en}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className={`rounded-xl border ${border} ${panelBg} p-4 space-y-2`}>
                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className="font-bold">v{version}</span>
                  <span className={faint}>2026-12-05</span>
                </div>
                <ul className={`space-y-1.5 text-xs ${muted} list-disc pl-4 leading-relaxed`}>
                  <li>{isZh ? "绿灯安全清理：独立白名单 + 清单佐证 + Git 跟踪只读拦截，批量移入废纸篓。" : "Green-light Trash cleanup with manifest & git-tracked safety gates."}</li>
                  <li>{isZh ? "黄灯系统清理：整机缓存补齐打开目录与一键复制官方 CLI 清理命令。" : "Yellow-light machine caches with reveal & 1-click official CLI commands."}</li>
                  <li>{isZh ? "终端自动探测、自定义打开方式、默认编辑器/终端星标、Cmd/Ctrl+K 命令面板。" : "Terminal detection, custom openers, defaults, and Cmd/Ctrl+K Command Palette."}</li>
                  <li>{isZh ? "直接依赖反查（dep:）、Git Worktree 识别、只读工程体检与换机迁移导出。" : "Dependency reverse lookup, Worktree detection, health checks & migration exports."}</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* ===================== 窗口内悬浮：Cmd+K 命令面板（还原 app-palette-v5） ===================== */}
        {paletteOpen && (
          <div
            className="absolute inset-0 z-40 bg-black/40 flex items-start justify-center px-4 pt-14"
            onClick={() => setPaletteOpen(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-[540px] rounded-xl border ${border} ${panelBg} shadow-2xl overflow-hidden`}
            >
              <div className={`flex items-center gap-2 px-3.5 py-2.5 border-b ${border}`}>
                <Search size={14} className={faint} />
                <input
                  autoFocus
                  value={paletteQuery}
                  onChange={(e) => {
                    setPaletteQuery(e.target.value);
                    setPaletteIdx(0);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setPaletteOpen(false);
                    else if (e.key === "ArrowDown" && paletteMatches.length) {
                      e.preventDefault();
                      setPaletteIdx((i) => (i + 1) % paletteMatches.length);
                    } else if (e.key === "ArrowUp" && paletteMatches.length) {
                      e.preventDefault();
                      setPaletteIdx((i) => (i - 1 + paletteMatches.length) % paletteMatches.length);
                    } else if (e.key === "Enter" && paletteMatches[paletteIdx]) {
                      e.preventDefault();
                      const target = paletteMatches[paletteIdx]!;
                      setPaletteOpen(false);
                      showToast(
                        e.shiftKey
                          ? `${openTermName(defaultTerminal)} → ${target.fullPath}`
                          : `${openEditorName(defaultEditor)} → ${target.fullPath}`,
                      );
                    }
                  }}
                  placeholder={isZh ? "快速跳转项目、标签、备注或依赖（支持 dep:包名）…" : "Jump to project, tag, note, or dep:pkg…"}
                  className="flex-1 bg-transparent text-xs outline-none"
                />
                <button
                  type="button"
                  onClick={() => setPaletteOpen(false)}
                  className={`p-0.5 rounded ${faint} ${hoverInk} cursor-pointer`}
                >
                  <X size={13} />
                </button>
              </div>

              <div className="p-1.5 max-h-72 overflow-y-auto">
                {paletteMatches.map((p, idx) => {
                  const active = idx === paletteIdx;
                  return (
                    <div
                      key={p.id}
                      onMouseEnter={() => setPaletteIdx(idx)}
                      onClick={() => {
                        setSelectedId(p.id);
                        setTab("list");
                        setPaletteOpen(false);
                      }}
                      className={`flex items-center gap-2 px-2.5 py-2 rounded-lg cursor-pointer transition ${
                        active
                          ? appDark
                            ? "bg-indigo-500/20"
                            : "bg-indigo-50"
                          : ""
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 text-xs">
                          <span className="font-semibold truncate">{p.name}</span>
                          {p.ecosystem && (
                            <span className={`px-1 py-px rounded text-[10px] ${appDark ? "bg-zinc-800 text-zinc-300" : "bg-slate-100 text-slate-600"}`}>
                              {p.ecosystem}
                            </span>
                          )}
                          {p.isWorktree && (
                            <span className="px-1 py-px rounded bg-violet-500/15 text-violet-500 text-[9px]">
                              Worktree
                            </span>
                          )}
                          {p.branch && (
                            <span className={`text-[10px] ${faint} font-mono`}>⎇ {p.branch}</span>
                          )}
                        </div>
                        <div className={`text-[10px] font-mono ${faint} truncate`}>
                          {p.shortPath} {p.note ? `· ${p.note}` : ""}
                        </div>
                      </div>
                      <span className="font-mono text-[11px] shrink-0">{p.sizeText}</span>
                      <div className="flex items-center gap-0.5 shrink-0" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={() => {
                            setPaletteOpen(false);
                            showToast(`${openEditorName(defaultEditor)} → ${p.fullPath}`);
                          }}
                          className={`p-1 rounded ${faint} hover:text-indigo-500 cursor-pointer`}
                          title={isZh ? "用默认编辑器打开" : "Open in editor"}
                        >
                          <Code2 size={12} />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setPaletteOpen(false);
                            showToast(`${openTermName(defaultTerminal)} → ${p.fullPath}`);
                          }}
                          className={`p-1 rounded ${faint} hover:text-indigo-500 cursor-pointer`}
                          title={isZh ? "在终端打开" : "Open in terminal"}
                        >
                          <Terminal size={12} />
                        </button>
                        <button
                          type="button"
                          onClick={() => copyText(p.fullPath)}
                          className={`p-1 rounded ${faint} hover:text-indigo-500 cursor-pointer`}
                          title={isZh ? "复制路径" : "Copy path"}
                        >
                          <Copy size={12} />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedId(p.id);
                            setTab("list");
                            setPaletteOpen(false);
                          }}
                          className={`p-1 rounded ${faint} hover:text-indigo-500 cursor-pointer`}
                          title={isZh ? "查看详情" : "Inspect"}
                        >
                          <Eye size={12} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className={`px-3.5 py-2 border-t ${border} ${subBg} flex flex-wrap items-center justify-between gap-2 text-[10px] ${faint}`}>
                <span>{isZh ? "支持 dep:包名、email:邮箱、has:env、is:worktree" : "Try dep:pkg, email:, has:env, is:worktree"}</span>
                <span>{isZh ? "Enter 进编辑器 · Shift+Enter 进终端 · Esc 关闭" : "Enter Editor · Shift+Enter Terminal · Esc Close"}</span>
              </div>
            </div>
          </div>
        )}

        {/* ===================== 窗口内悬浮：移入废纸篓二次确认弹窗 ===================== */}
        {trashConfirmOpen && (
          <div
            className="absolute inset-0 z-40 bg-black/45 flex items-center justify-center p-4"
            onClick={() => setTrashConfirmOpen(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-md rounded-xl border ${border} ${panelBg} p-5 shadow-2xl`}
            >
              <h4 className="text-sm font-bold">
                {isZh ? "确认移入系统废纸篓" : "Move folders to OS Trash?"}
              </h4>
              <p className={`mt-1.5 text-xs ${muted} leading-relaxed`}>
                {isZh
                  ? `以下 ${selectedCleanable.length} 个目录（共 ${formatMB(selectedCleanableMB)}）均通过清单校验且不含 Git 跟踪文件，将移入系统废纸篓，随时可恢复。`
                  : `These ${selectedCleanable.length} regeneratable folders (${formatMB(selectedCleanableMB)}) hold zero git-tracked files and will move to OS Trash.`}
              </p>
              <div className={`mt-3 max-h-40 overflow-y-auto rounded-lg border ${border} ${subBg} p-2 space-y-1 font-mono text-[11px]`}>
                {selectedCleanable.map((item) => (
                  <div key={item.path} className="flex items-center justify-between gap-2">
                    <span className="truncate">{item.path}</span>
                    <span className="shrink-0">{item.sizeText}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex justify-end gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setTrashConfirmOpen(false)}
                  className={`px-3 py-1.5 rounded-lg border ${border} ${muted} cursor-pointer`}
                >
                  {isZh ? "取消" : "Cancel"}
                </button>
                <button
                  type="button"
                  onClick={handleConfirmTrash}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold cursor-pointer"
                >
                  <Trash2 size={12} />
                  <span>{isZh ? "确认移入废纸篓" : "Move to Trash"}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
