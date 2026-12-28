import { createElement, forwardRef } from "react";

import {
  ClaudeCode,
  CloudflareIcon,
  CursorIcon,
  Dart,
  DockerIcon,
  DrizzleOrm,
  Edgedb,
  Flutter,
  GitIcon,
  GithubActions,
  GithubCopilot,
  GoogleGmail,
  Hono,
  Java,
  MysqlIcon,
  Nestjs,
  NextjsIcon,
  NodejsIcon,
  OpenaiIcon,
  Postgresql,
  Prisma,
  RedisIcon,
  SpringIcon,
  SqliteIcon,
  SupabaseIcon,
  TailwindIcon,
  TypescriptIcon,
  VercelIcon,
  Vite,
  _React,
  _Vue,
  type Icon,
  type IconProps,
} from "@dev.icons/react";

// Trim the padding in the source so the dolphin matches other inline logos.
const MysqlColor = forwardRef<SVGSVGElement, IconProps>((props, ref) =>
  createElement(MysqlIcon, {
    viewBox: "165 167 270 270",
    ...props,
    ref,
  }),
);
MysqlColor.displayName = "MysqlColor";

// The package's color Linux component contains non-React SVG attributes.
// Embed its original SVG to retain the colors without DOM warnings.
const LinuxColor = forwardRef<SVGSVGElement, IconProps>(
  ({ size = "1em", alt, ...props }, ref) =>
    createElement(
      "svg",
      { viewBox: "0 0 600 600", width: size, height: size, ...props, ref },
      alt ? createElement("title", null, alt) : null,
      createElement("image", {
        href: "/icons/linux.svg",
        width: 600,
        height: 600,
      }),
    ),
);
LinuxColor.displayName = "LinuxColor";

export type Technology = {
  name: string;
  icon: Icon;
  themeAdaptive?: boolean;
};

export const technologies = {
  typescript: { name: "TypeScript", icon: TypescriptIcon },
  java: { name: "Java", icon: Java },
  dart: { name: "Dart", icon: Dart },
  react: { name: "React", icon: _React },
  vue: { name: "Vue", icon: _Vue },
  nextjs: {
    name: "Next.js",
    icon: NextjsIcon,
    themeAdaptive: true,
  },
  flutter: { name: "Flutter", icon: Flutter },
  tailwind: {
    name: "Tailwind CSS",
    icon: TailwindIcon,
  },
  vite: { name: "Vite", icon: Vite },
  nodejs: {
    name: "Node.js",
    icon: NodejsIcon,
  },
  nestjs: { name: "NestJS", icon: Nestjs },
  hono: { name: "Hono", icon: Hono },
  springBoot: { name: "Spring Boot", icon: SpringIcon },
  postgresql: { name: "PostgreSQL", icon: Postgresql },
  mysql: { name: "MySQL", icon: MysqlColor },
  redis: { name: "Redis", icon: RedisIcon },
  sqlite: { name: "SQLite", icon: SqliteIcon },
  supabase: { name: "Supabase", icon: SupabaseIcon },
  prisma: { name: "Prisma", icon: Prisma, themeAdaptive: true },
  drizzle: {
    name: "Drizzle",
    icon: DrizzleOrm,
    themeAdaptive: true,
  },
  edgedb: { name: "EdgeDB", icon: Edgedb, themeAdaptive: true },
  codex: { name: "Codex", icon: OpenaiIcon, themeAdaptive: true },
  claudeCode: { name: "Claude Code", icon: ClaudeCode },
  githubCopilot: {
    name: "GitHub Copilot",
    icon: GithubCopilot,
    themeAdaptive: true,
  },
  cursor: { name: "Cursor", icon: CursorIcon, themeAdaptive: true },
  docker: { name: "Docker", icon: DockerIcon },
  git: { name: "Git", icon: GitIcon },
  githubActions: { name: "GitHub Actions", icon: GithubActions },
  cloudflare: { name: "Cloudflare", icon: CloudflareIcon },
  vercel: { name: "Vercel", icon: VercelIcon, themeAdaptive: true },
  linux: { name: "Linux", icon: LinuxColor },
  gmail: { name: "Gmail", icon: GoogleGmail },
} satisfies Record<string, Technology>;
