# @sunyfg/ui

一套基于 React 19 + TypeScript 的现代化组件库 Monorepo，覆盖开发、文档、预览全流程。

## 技术栈

| 层 | 技术 |
|---|---|
| 框架 | React 19 + TypeScript |
| 构建 | Rollup (ESM) + PostCSS |
| 文档 | Nextra 4 + MDX |
| 预览 | Storybook 8 + Vite |
| 调试 | Vite HMR |
| 包管理 | pnpm workspace |
| 编排 | Turbo |

## 项目结构

```
react-turbo-rollup-lib/
├── packages/
│   └── ui/          # @sunyfg/ui 组件库 — Rollup ESM 构建
│   └── tsconfig/    # @sunyfg/tsconfig 共享 TypeScript 配置
├── apps/
│   ├── playground/  # Vite 开发调试 (HMR)
│   ├── storybook/   # Storybook 8 组件预览
│   └── docs/        # Nextra 4 文档站点
├── pnpm-workspace.yaml
├── turbo.json
└── package.json
```

## 快速开始

```bash
# 安装依赖
pnpm install

# 启动所有开发服务器
pnpm dev

# 构建组件库
pnpm --filter @sunyfg/ui build
```

### 各应用端口

| 应用 | 命令 | 端口 |
|------|------|------|
| Playground | `pnpm --filter playground dev` | 5173 |
| Storybook | `pnpm --filter storybook dev` | 6006 |
| Docs | `pnpm --filter docs dev` | 3000 |

## 组件开发

每个组件独立目录，包含组件源码和样式文件：

```
packages/ui/src/
├── index.ts           # 总入口，添加新组件需在此 re-export
├── declarations.d.ts  # CSS module 类型声明
├── Button/
│   ├── index.tsx      # 组件实现 + Props 类型
│   └── style.css      # 组件样式
└── Card/
    ├── index.tsx
    └── style.css
```

组件样式使用 PostCSS 提取，构建产物为 `dist/index.css`。消费者通过以下方式使用：

```tsx
import { Button } from '@sunyfg/ui';
import '@sunyfg/ui/styles.css';
```

### 开发模式 HMR

Playground 和 Storybook 都将 `@sunyfg/ui` 源码目录（`packages/ui/src`）配置了别名，修改组件源码后自动热更新。

## 构建

```bash
# 构建所有包
pnpm build

# 仅构建组件库
pnpm --filter @sunyfg/ui build
```

构建产物位于 `packages/ui/dist/`：

```
dist/
├── index.js       # ESM 入口
├── index.css      # 合并后的样式文件
└── index.d.ts     # 类型定义
```

## 预览工具

### Playground (Vite)

轻量级开发调试环境，适合快速验证组件行为。

### Storybook

交互式组件文档与预览。

```bash
pnpm --filter storybook dev
```

Stories 位于 `apps/storybook/src/stories/*.stories.tsx`，格式 `Components/Button`。

## 文档

```bash
pnpm --filter docs dev
```

基于 Nextra 4 构建的文档站点，使用页面文件约定（`app/*/page.mdx`），导航由 `_meta.ts` 控制。

## 发布

```bash
# 更新版本号
pnpm --filter @sunyfg/ui version <major|minor|patch>

# 构建
pnpm --filter @sunyfg/ui build

# 发布
pnpm --filter @sunyfg/ui publish
```

## 环境要求

- Node.js >= 18
- pnpm >= 9（推荐 pnpm@9.15.0）
