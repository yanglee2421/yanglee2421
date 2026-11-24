# Package Manager

包管理器是用于安装、更新、卸载和管理项目依赖的软件工具。它可以根据项目配置下载所需的软件包及其依赖，并帮助保持依赖版本一致，让团队成员和不同环境能够更可靠地复现项目。

## Corepack

Corepack 是 Node.js 生态中的包管理器版本管理工具，可根据项目 `package.json` 里的 `packageManager` 字段，下载并调用指定版本的 pnpm 或 Yarn。它用于统一团队使用的包管理器版本，不会替代包管理器来安装项目依赖。

### 安装

Corepack 通常随较新版本的 Node.js 一起发布，但不一定默认启用。先确认 Node.js 和 npm 是否可用：

```bash
node --version
npm --version
```

如果 `corepack --version` 提示找不到命令，可以通过 npm 全局安装 Corepack：

```bash
npm install --global corepack
corepack --version
corepack enable
```

安装或启用后，建议使用管理员权限以外的正常用户终端重新运行命令。如果仍提示找不到命令，请检查 npm 全局可执行目录是否已加入系统的 `PATH`：

```bash
npm config get prefix
npm prefix -g
```

较新的 Node.js 发行版可能已移除或停用 Corepack，此时应参考当前 Node.js 版本的官方文档安装或启用相应包管理器；使用其他包管理器（如 pnpm 或 Yarn）的独立安装方式也可以。建议在项目中通过 `package.json` 的 `packageManager` 字段固定版本。

### 使用方法

确认环境中可以运行 Corepack，然后启用它提供的命令代理：

```bash
corepack --version
corepack enable
```

在项目的 `package.json` 中指定包管理器及版本，例如：

```json
{
  "packageManager": "pnpm@9.0.0"
}
```

之后在项目目录运行 `pnpm install`，Corepack 会准备并调用声明的 pnpm 版本。使用 Yarn 时，可将字段设为例如 `"packageManager": "yarn@4.1.0"`，然后运行 `yarn install`。版本号应替换为项目实际采用的版本，并将 `package.json` 提交到版本控制中。

若系统提示找不到 `corepack` 命令，说明当前 Node.js 安装可能没有提供 Corepack；请查看对应 Node.js 版本的文档，按需安装或启用。Corepack 的可用命令会随版本有所不同。

### 常用命令

```bash
corepack --version                         # 查看 Corepack 版本
corepack enable                            # 启用 pnpm、Yarn 等命令代理
corepack disable                           # 禁用命令代理
corepack prepare pnpm@9.0.0 --activate     # 下载并激活指定版本（旧版 Corepack 常用）
corepack install                           # 根据 package.json 的 packageManager 字段准备包管理器
corepack install --global pnpm@9.0.0       # 全局安装并激活指定版本（新版 Corepack）
```

`prepare` 与 `install` 的支持情况和参数因 Corepack 版本而异。请运行 `corepack --help` 查看当前版本支持的命令；项目中通常只需配置 `packageManager` 字段，再运行 `pnpm install` 或 `yarn install`。

### Windows

在 PowerShell 中运行 `pnpm`、`yarn` 或 `corepack` 时，若出现“无法加载文件……因为在此系统上禁止运行脚本”等错误，通常是执行策略阻止了对应的 `.ps1` 命令代理。可先仅对当前终端临时放宽策略，然后重试：

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

按提示确认后，关闭并重新打开 PowerShell，再运行原命令。`RemoteSigned` 不会关闭所有脚本限制：本地创建的脚本可运行，带有网络来源标记的脚本通常需要可信签名；它比 `Unrestricted` 更审慎。`-Scope CurrentUser` 只影响当前用户，通常不需要管理员权限。可用 `Get-ExecutionPolicy -List` 查看各作用域策略；若组策略等更高优先级设置覆盖了该值，请联系管理员，不要尝试绕过组织策略。若只需临时运行命令，也可使用上面的 `-Scope Process` 方法，或直接调用 `.cmd` 代理。

## pnpm

pnpm 是一个高效的 Node.js 包管理器，兼容 npm 的多数工作流，并使用内容寻址存储保存包文件。依赖会以硬链接或符号链接的方式复用，通常能减少磁盘占用并加快多项目安装速度。pnpm 默认生成非扁平化的 `node_modules` 结构，也有助于避免未声明依赖被意外引用。

### 安装

可通过 Corepack、官方安装脚本或其他独立方式安装 pnpm。

通过 Corepack 安装：

```bash
corepack enable
corepack prepare pnpm@9.0.0 --activate
```

使用官方脚本时，在 Windows PowerShell 中运行：

```powershell
iwr https://get.pnpm.io/install.ps1 -useb | iex
```

在 Unix（如 macOS、Linux）终端中运行：

```bash
curl -fsSL https://get.pnpm.io/install.sh | sh -
```

脚本安装完成后，按提示将 pnpm 加入 `PATH`；必要时重新打开终端，再用 `pnpm --version` 验证安装。

建议在项目的 `package.json` 中通过 `packageManager` 字段固定 pnpm 版本，例如：

```json
{
  "packageManager": "pnpm@9.0.0"
}
```

### 管理依赖

在项目目录中使用以下命令管理依赖。添加依赖时，默认作为生产依赖保存：

```bash
pnpm add <package>        # 添加生产依赖
pnpm add -D <package>     # 添加开发依赖
pnpm add -O <package>     # 添加可选依赖
pnpm add -g <package>     # 全局安装包
pnpm remove <package>     # 删除依赖
pnpm update               # 更新依赖（遵循 package.json 中的版本范围）
pnpm update --latest      # 更新依赖到最新版本（忽略 package.json 中的版本范围）
pnpm update <package>     # 更新指定依赖
pnpm update <package> --latest # 将指定依赖更新到最新版本
pnpm list                 # 查看项目依赖
pnpm why <package>        # 查看依赖被引入的原因
pnpm fetch               # 根据锁文件将依赖包下载到 pnpm store
```

`pnpm fetch` 只根据锁文件预先下载依赖包到 pnpm store，不会像 `pnpm install` 那样完成依赖解析并将包链接到项目的 `node_modules`。当需要在安装前预热缓存时，例如在 Docker 构建中先利用锁文件缓存依赖下载层，或在网络可用时提前准备依赖供后续离线安装，可以使用 `fetch`。之后仍需运行 `pnpm install`；若 store 中已具备所需包，可使用 `pnpm install --offline`，避免访问网络。日常安装或更新项目依赖时，直接使用 `pnpm install` 即可。

例如，添加指定版本的开发依赖：

```bash
pnpm add -D typescript@^5.0.0
```

### 运行脚本

### 工作区

pnpm 工作区（Workspace）用于在一个代码仓库中管理多个相互关联的包或应用，例如一个组件库、多个前端应用以及一个共享工具包。工作区会共享一份根目录中的 `pnpm-lock.yaml`，并可使用本地包替代远程包，便于统一安装依赖、统一执行脚本和复现版本。

工作区根目录应放置 `pnpm-workspace.yaml`。工作区配置支持 Glob 格式匹配子包：

```yaml
packages:
  - "packages/*"
  - "apps/*"
  - "!**/test/**"
```

其中，以 `!` 开头的规则表示排除匹配项。根目录中的典型结构如下：

```text
.
├── pnpm-workspace.yaml
├── package.json
├── pnpm-lock.yaml
├── packages/
│   ├── ui/
│   │   └── package.json
│   └── utils/
│       └── package.json
└── apps/
    └── web/
        └── package.json
```

在根目录执行以下命令可安装整个工作区的依赖：

```bash
pnpm install
```

子包之间可以通过工作区协议引用本地包。例如，`apps/web/package.json` 可以写成：

```json
{
  "dependencies": {
    "@example/ui": "workspace:*"
  }
}
```

发布前，pnpm 会根据包管理器的规则把工作区协议转换为相应的版本范围。`workspace:*` 表示始终引用同一工作区内匹配的包版本；`workspace:^` 和 `workspace:~` 可保留语义化版本前缀。

工作区根目录的常用命令如下：

```bash
pnpm -r install                       # 在所有工作区包中安装依赖
pnpm -r add <package>                 # 为所有工作区包添加依赖
pnpm -r add -D <package>              # 为所有工作区包添加开发依赖
pnpm -F <package> add <dep> --workspace     # 安装工作区内的指定包
pnpm -r run build                     # 按依赖拓扑顺序运行所有包的 build 脚本
pnpm -F <package> add <dep>     # 为指定包添加依赖
pnpm -F <pattern> test          # 筛选包并执行脚本
pnpm -r list                          # 查看工作区包及依赖关系
pnpm -r exec <command>                # 在每个工作区包中执行命令
pnpm --recursive publish              # 发布工作区中的包
```

其中，`-r` 或 `--recursive` 表示递归处理工作区中的包。`-F` 或 `--filter` 可使用包名、目录或规则筛选目标，例如：

```bash
pnpm -F @example/ui add lodash
pnpm -F './packages/**' run test
pnpm -F ...@example/web run build
```

常用过滤规则包括：`@scope/pkg` 精确匹配包名，`./packages/**` 按目录匹配，`...@scope/pkg` 选择目标包及其依赖。运行递归脚本时，可以使用 `--workspace-concurrency` 控制并发数：

```bash
pnpm -r --workspace-concurrency=4 run build
```

配置工作区时应注意：子包也需要合法的 `package.json`，且不能把根目录或彼此包含的目录重复声明；工作区依赖应优先使用 `workspace:*`；需要发布到 npm 的包应正确设置名称、版本和 `exports` 等字段。可先使用 `pnpm list --depth -1 -r` 查看工作区识别到的包。

## yarn

Yarn 是 npm 生态中的 JavaScript 包管理器，负责解析并安装 `package.json` 声明的依赖、执行脚本和管理工作区。它通过锁文件固定依赖版本，使开发、CI 和部署环境可以使用相同的依赖关系图。Yarn 最初由 Facebook、Exponent、Google 和 Tilde 等团队发起，旨在提高 npm 当时在安装速度、确定性和离线缓存方面的体验。

Yarn 的版本主要分为两条分支：

- **Yarn Classic（Yarn 1）**：使用熟悉的 `node_modules` 布局和经典 `yarn.lock` 格式，命令简单，兼容传统工具链。
- **Yarn Berry（Yarn 2 及以后）**：现代化内核，支持插件、严格依赖隔离、PnP 或 `node_modules` 链接模式，并使用 `.yarnrc.yml` 和新版 `yarn.lock`。

除了 Yarn 之外，npm 和 pnpm 都属于同一 JavaScript 包管理工具生态。项目不应同时使用多套包管理器，否则不同的锁文件和依赖布局可能导致环境差异。

### 安装

可以使用 Corepack 下载并运行 Yarn Classic（Yarn 1）。先确认 Node.js 和 Corepack 可用：

```bash
node --version
corepack --version
```

启用 Corepack 提供的 Yarn 命令代理：

```bash
corepack enable
```

建议在项目的 `package.json` 中固定 Yarn 1 的版本，例如：

```json
{
  "packageManager": "yarn@1.22.22"
}
```

在项目目录运行以下命令，Corepack 会下载并调用指定版本的 Yarn：

```bash
yarn --version
yarn install
```

第一条命令应输出 `1.22.22`。也可以在项目外激活一个默认版本：新版 Corepack 可使用 `corepack install --global yarn@1.22.22`；较旧版本常用 `corepack prepare yarn@1.22.22 --activate`。这些命令的支持情况取决于 Corepack 版本，运行 `corepack --help` 可查看当前版本的用法。若找不到 `corepack`，请参考当前 Node.js 版本的文档安装或启用 Corepack。

### 管理依赖

Yarn 1 会将精确版本写入 `yarn.lock`，应把该文件提交到版本控制中，以便团队使用一致的依赖版本。常用命令如下：

```bash
yarn add lodash                 # 添加运行时依赖
yarn add typescript --dev       # 添加开发依赖（也可用 -D）
yarn remove lodash              # 移除依赖
yarn upgrade lodash             # 在 package.json 允许的范围内更新指定依赖
yarn upgrade                    # 更新依赖
yarn outdated                   # 查看可更新的依赖
yarn list --depth=0             # 查看顶层依赖
```

在 `package.json` 的 `scripts` 字段定义脚本后，可用 `yarn <脚本名>` 运行，例如 `yarn test`；也可用 `yarn run <脚本名>`。首次安装或更新依赖时运行 `yarn install`。CI 环境应使用 `yarn install --frozen-lockfile`：若 `package.json` 与 `yarn.lock` 不一致，命令会失败而不会改写锁文件。需要更新依赖时，在开发环境执行相应的 `yarn add` 或 `yarn upgrade`，并检查、提交更新后的 `yarn.lock`。

### Yarn 1 与其他版本的区别

Yarn 1 通常称为 **Yarn Classic**，是历史最久、生态兼容性最高的 Yarn 分支。Yarn 2 及以后由 Yarn Berry 系列维护，版本号重回主版本递增（Yarn 2、3、4 等），整体架构和使用方式都有较大变化。

主要区别如下：

- **依赖安装方式**：Yarn 1 默认把依赖解压到 `node_modules` 中，并通过 `yarn.lock` 固定依赖；Yarn Berry 默认可以启用 Plug'n'Play（PnP），依赖保存在 `.yarn/cache` 等位置，通过 `.pnp.cjs` 解析模块，不再依赖普通的 `node_modules`。PnP 也可以关闭，但不再是其默认使用方式。
- **配置文件**：Yarn 1 使用 `yarn.lock`，并可用 `.npmrc`、`package.json` 等配置；Berry 通常还会使用 `.yarnrc.yml` 管理仓库、PnP、插件和工作区等设置。
- **工作区支持**：Yarn 1 和 Berry 都支持工作区，但命令和配置存在差异。例如 Berry 通常使用 `yarn workspaces foreach` 处理多个工作区包，而 Yarn 1 使用 `yarn workspaces` 和部分递归脚本方式，具体能力还取决于版本和项目配置。
- **插件与内置命令**：Berry 是可扩展的内核，提供插件机制，并内置或重新组织了构建、版本发布等功能；Yarn 1 的命令集合和插件生态更传统，部分新特性不会反向移植。
- **兼容性**：Yarn 1 对旧工具、传统构建脚本和只依赖 `node_modules` 的项目兼容性通常更好。Berry 更严格地隔离依赖，可能暴露依赖声明不完整的包，也可能要求旧项目进行配置或代码调整。
- **锁文件格式**：Yarn 1 的 `yarn.lock` 格式是经典格式；Berry 使用新的 `yarn.lock` 格式，不能直接由 Yarn 1 或 npm 等工具复用。

在项目中使用 Berry 时，通常还会提交 `.yarnrc.yml`，并根据配置提交或忽略 `.yarn/cache`、`.pnp.cjs` 等文件。不要在同一个项目中混用 npm、pnpm 和 Yarn，除非团队明确制定了迁移规则，否则容易产生重复或冲突的锁文件。

### 为什么通常更推荐 Yarn 1

对现有项目、教学环境和中小型前后端项目而言，更推荐 Yarn 1 的原因主要是：

1. **安装和迁移成本低**：命令熟悉、配置简单，原有的 npm 或 Yarn 1 项目通常不需要重构依赖目录。
2. **兼容性更稳**：它沿用最普遍的 `node_modules` 模型，绝大多数编辑器、构建工具和部署平台都能直接识别。
3. **锁定版本可靠**：提交 `yarn.lock` 后，团队和 CI 可以使用同一组依赖版本；配合 `--frozen-lockfile` 可以防止 CI 中意外改动锁文件。
4. **适合渐进升级**：需要换成 pnpm、npm 或 Yarn Berry 时，可以先固定 Yarn 1，再根据工作区、部署和工具兼容性评估迁移，而不是一开始就引入 PnP 等新运行模型。

不过，Yarn 1 并非必然优于其他版本。Yarn Berry 更适合愿意管理 `.yarnrc.yml`、积极采用 PnP 或零安装，并需要现代插件和严格依赖隔离的团队；pnpm 则以磁盘复用和隔离式依赖布局见长。选择包管理器时应以项目现状、CI 支持和团队维护能力为准，并在整个项目内保持统一。

## npm

npm（Node Package Manager）是随 Node.js 一起提供的 JavaScript 包管理器，通常用于安装项目依赖、运行脚本和发布包。它使用 `package.json` 描述项目及依赖，并通过 `package-lock.json` 锁定依赖树。npm 与 Node.js 一起安装，通常无需单独安装。

### 安装

从 Node.js 官方渠道安装适合系统的 Node.js 版本后，npm 通常也会一并安装。打开终端检查版本：

```bash
node --version
npm --version
```

若命令不可用，请检查 Node.js 是否安装成功，以及其可执行目录是否已加入系统的 `PATH`。也可以使用 Node.js 版本管理工具安装和切换 Node.js 版本；npm 版本会随所选 Node.js 发行版提供。

### 管理依赖

在项目目录中运行 `npm install`（也可简写为 `npm i`），根据 `package.json` 安装依赖；首次安装时可用 `npm init -y` 创建基础的 `package.json`。常用依赖管理命令如下：

```bash
npm install lodash                 # 添加生产依赖
npm install typescript --save-dev  # 添加开发依赖（也可用 -D）
npm install <package>@<version>    # 安装指定版本
npm uninstall lodash               # 移除依赖
npm update                         # 在 package.json 允许的版本范围内更新依赖
npm update <package>               # 更新指定依赖
npm outdated                       # 查看可更新的依赖
npm list --depth=0                 # 查看顶层依赖
```

添加依赖后，npm 会更新 `package.json` 和 `package-lock.json`。应将这两个文件提交到版本控制；锁文件可以让团队成员和构建环境复现一致的依赖版本。克隆项目后运行 `npm install` 可安装依赖；CI 等需要严格按锁文件安装的环境应使用 `npm ci`。它要求 `package.json` 与 `package-lock.json` 一致，并在安装前清理现有的 `node_modules`，不适合用来添加或更新依赖。

在 `package.json` 的 `scripts` 字段定义脚本后，可用 `npm run <脚本名>` 运行，例如 `npm run build`；`test`、`start` 等部分常用脚本也可使用 `npm test`、`npm start`。项目依赖通常应在项目目录本地安装，避免依赖机器上未声明的全局包；只有确有需要时才使用 `npm install --global <package>`（或 `-g`）安装全局命令。

不要在同一项目中混用 npm、pnpm 和 Yarn 来安装或更新依赖，以免产生多个锁文件或不一致的依赖状态。项目应统一包管理器，并在提交变更前检查对应的锁文件。
