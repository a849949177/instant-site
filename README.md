# 瞬站 · Instant Site

> 一站式海外短剧官网 SAAS 生成平台 —— 输入站点名称、APP 下载链接、图标，12 套模板任选，秒级生成可对外访问的纯静态官网。

---

## ✨ 功能特性

- 🏗 **支持创建 N 个独立官网站点**，每个站点分配独立的访问路径 `/s/{随机slug}`（如 `/s/xZFeL0cAPy`）
- 🎯 **自定义域名绑定**：每个站点可绑定独立一级/二级域名，直接访问域名根路径即可打开对应站点
- 📝 **极简建站流程**：只需填写 3 项基础信息 + 选择模板，3 步完成官网发布
- 🎨 **12 套预设英文模板**（覆盖短剧主流题材：现代/古装/甜宠/悬疑/都市/商务...），支持后续无限扩展
- ♻️ **模板随时切换**：已创建的站点可一键更换模板风格，无需重新填写信息
- 🌐 **真正的 SAAS 模式**：所有站点数据存储在服务器硬盘，任何设备/浏览器通过 `https://你的域名/s/{slug}` 直接对外访问，无需部署
- 📦 **ZIP 静态导出**：一键下载完整静态站点压缩包，可自行部署到 Vercel / Netlify / OSS / 自有服务器
- 💸 **AdMob / Google Play 合规**：自定义域名根路径自动暴露 `/app-ads.txt` 和 `/delete-account` 两个合规页面
- 🔐 **管理员登录**：默认账号密码保护后台管理，公开站点访问页无需登录
- 🖼 **自动配图**：模板中所有短剧海报/APP 截图/图标均已预设好，开箱即用

---

## 🎨 12 套预设模板

| 编号 | 模板 ID | 模板名称 | 风格定位 | 适用题材 |
| :-: | :-- | :-- | :-- | :-- |
| 01 | `tpl-01-minimal` | Minimal | 极简白底，落地页风格 | 通用 / 大多数场景 |
| 02 | `tpl-02-dark` | Dark Tech | 紫色渐变深色科技 | 现代 / 科技感 / 悬疑 |
| 03 | `tpl-03-drama-list` | Drama List | 视频平台剧集墙 | 突出剧集展示 / 片库类 |
| 04 | `tpl-04-story` | Storytelling | 优雅图文长页叙事 | 沉浸式故事类 / 品牌向 |
| 05 | `tpl-05-app-show` | App Showcase | Apple 产品展示风 | 突出 APP 界面 / 下载转化 |
| 06 | `tpl-06-neon` | Neon City | 赛博朋克霓虹配色 | 都市 / 悬疑 / 现代短剧 |
| 07 | `tpl-07-classic` | Classic | 米色金边古典风 | 古装 / 年代 / 民国题材 |
| 08 | `tpl-08-vibrant` | Vibrant Youth | 彩色渐变活力风 | 甜宠 / 校园 / 青春题材 |
| 09 | `tpl-09-dark-mystery` | Dark Mystery | 纯黑+血色悬疑风 | 刑侦 / 惊悚 / 复仇题材 |
| 10 | `tpl-10-warm` | Warm Family | 柔和暖色家庭风 | 家庭 / 治愈 / 情感题材 |
| 11 | `tpl-11-business` | Business | 蓝紫商务精英风 | B 端推广 / 正式场合 |
| 12 | `tpl-12-fluid` | Fluid Gradient | 三色流动渐变 + 磨砂玻璃 | 年轻化 / 甜宠 / 娱乐向 |

> 所有模板文案均为纯英文，符合海外短剧官网风格。

---

## 🛠 技术栈

| 层级 | 技术 | 说明 |
| :-- | :-- | :-- |
| 前端框架 | **Vue 3 + Vite + TypeScript** | 现代轻量、开发体验好 |
| UI 组件库 | **Element Plus** | 管理后台组件丰富 |
| 样式 | **Tailwind CSS 3** | 响应式 + 管理后台快速开发 |
| 后端服务 | **Express 5** | 提供登录 / 站点 CRUD / 静态托管 |
| 数据存储 | **文件系统 JSON** | `sites/{slug}.json`，每个站点独立配置，持久化在服务器硬盘 |
| 会话认证 | **HttpOnly Cookie + Session** | 7 天有效，无需数据库 |
| 打包导出 | **JSZip + file-saver** | 一键导出单文件 HTML + 分离式 ZIP 压缩包 |

---

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 开发模式启动（推荐）

同时启动后端 API（Express）+ 前端开发服务器（Vite）：

```bash
npm run dev
```

启动成功后：

| 服务 | 地址 | 说明 |
| :-- | :-- | :-- |
| 🟢 前端管理后台 | **http://localhost:5173** | 登录 / 创建站点 / 管理列表 |
| 🔵 后端 API | http://localhost:3001 | 接口 + 站点 JSON 静态托管（Vite 自动代理） |
| 🌐 公开站点示例 | http://localhost:5173/s/{slug} | 任何人均可直接访问，无需登录 |

## 📁 目录结构

```
InstantSite/
├── server.cjs                  # Express 后端入口：API、会话、站点存储、静态托管
├── sites/                      # ★ 所有站点配置 JSON 存放地（持久化）
│   └── {slug}.json             # 每个站点一个独立文件
├── src/
│   ├── views/                  # 管理后台页面
│   │   ├── Login.vue           # 登录页
│   │   ├── SiteList.vue        # 站点列表（首页）
│   │   ├── SiteCreate.vue      # 创建站点向导（3步）
│   │   ├── SiteEdit.vue        # 编辑站点基础信息
│   │   ├── ChangeTemplate.vue  # 切换模板
│   │   └── SiteView.vue        # 公开站点访问页 /s/:slug
│   ├── layouts/AdminLayout.vue # 管理后台整体布局（头部导航+登出）
│   ├── router/index.ts         # 路由 + 登录守卫
│   ├── stores/
│   │   ├── authStore.ts        # 登录状态（服务端 Cookie 会话）
│   │   └── siteStore.ts        # 站点 CRUD（调用 /api/sites 接口）
│   ├── templates/              # ★ 12 套模板（新增模板在这里加目录）
│   │   ├── index.ts            # 模板统一注册入口
│   │   ├── types.ts            # 模板类型定义
│   │   ├── template-01-minimal/index.ts
│   │   ├── template-02-dark/index.ts
│   │   └── ... 共 12 个模板目录
│   ├── utils/
│   │   ├── contentGenerator.ts # 自动生成英文文案、亮点、评价
│   │   └── zipPacker.ts        # 站点静态页 → ZIP 压缩包
│   └── types/index.ts          # 全局 TS 类型（Site / Template）
├── dist/                       # 构建产物（npm run build 后生成）
├── index.html
├── vite.config.ts
├── tailwind.config.js
├── package.json
└── .gitignore
```

---

## 🚢 生产部署（对外正式运营）

### 方式一：最简单 · 一键整体部署

```bash
# 1. 构建前端静态资源
npm run build

# 2. 启动一体化服务（后端 + 前端静态 + 站点访问）
npm start
# 默认监听 3001 端口
```

然后用 Nginx / Caddy 做反向代理并绑定域名：

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header Host $host;
    }
}
```

部署完成后：
- 管理后台：`https://your-domain.com/`
- 公开站点：`https://your-domain.com/s/{slug}` （任何人可直接访问）

### 方式二：每个站点独立二级域名

系统保留了 **「导出 ZIP」** 功能。对需要独立二级域名的站点：

1. 点击站点卡片 → **导出 ZIP** → 下载 `{站点名}.zip`
2. 将 ZIP 解压内容分别部署到 Vercel / Netlify / Cloudflare Pages（免费自动分配二级域名，如 `drama-xxx.vercel.app`）
3. 或上传到阿里云 OSS / 腾讯云 COS → 绑定你自己的二级域名（如 `drama1.yourdomain.com`）

每个 ZIP 是**完全独立的纯静态单文件 HTML 页面**，双击 `index.html` 即可本地打开预览。

### 方式三：站点绑定自定义域名

本系统支持为**每个站点单独绑定一个独立域名**（一级或二级均可）。用户访问该域名根路径时，系统自动解析 Host 请求头并展示对应站点，**无需部署多个实例或手动导出 ZIP**。

#### 1. 站点后台配置

在 **创建站点 / 编辑站点** 时，在 `自定义域名 (Custom Domain)` 字段填入你的域名，例如：

```
xx.xxx.com
```

> ⚠️ 注意：仅填写域名本体，不要带 `http://`、`https://`、结尾 `/` 或端口号。多个站点不要重复绑定同一域名。

配置生效后，该域名对应的访问映射表：

| 用户访问 URL | 实际对应内容 | 说明 |
|---|---|---|
| `http(s)://你的自定义域名/` | 站点网页（同 `/s/{slug}`） | 普通访客打开的首页 |
| `http(s)://你的自定义域名/app-ads.txt` | 该站点的 `adsTxtContent` | AdMob / AdSense 平台要求的根路径文件 |
| `http(s)://你的自定义域名/delete-account` | 该站点的 GAID 数据注销申请页 | Google Play 数据安全政策要求 |

#### 2. Nginx 反向代理配置（关键 · 请严格遵循）

无论是主域名（管理后台域名）还是自定义站点域名，**最终都要反代到同一个 Express 监听端口（默认 3001）**，后端会自动根据 Host 头区分该返回管理后台还是某个站点。

> 🔥 **三大硬性要求（缺一不可）**：
> 1. `proxy_set_header Host $host;` 必须写在 `server {}` 级别（写在 `location` 里无效），后端**完全依赖此头识别自定义域名**
> 2. HTTP（80 端口）环境下 **千万不要** 设置 `proxy_cookie_flags ~ secure;` 或在 Cookie 中加 `Secure` 标记，会导致登录态失效
> 3. **绝对不能** 对 Node 反代使用 `try_files $uri $uri/ /index.php?$args;` 这类 PHP 重写规则，否则 `/app-ads.txt` 等请求会被 Nginx 直接 404 / 跳转，无法到达后端

一个完整可复用的 Nginx 配置模板（适用于主域名和任意数量的自定义站点域名）：

```nginx
server {
    listen 80;

    # ★★★ 这里可以同时写多个域名，主后台域名 + 所有绑定的站点域名(可用正则匹配避免每次都要加域名)
    # 例如：
    # server_name admin.cdf6688.com ~^.*page\.cdf6688\.com$;
    server_name 你的主域名.com  自定义站点1  自定义站点2;

    # ★★★ 必须放在 server 级！让所有请求（包括 /app-ads.txt）都能透传 Host
    proxy_set_header Host               $host;
    proxy_set_header X-Real-IP          $remote_addr;
    proxy_set_header X-Forwarded-For    $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto  $scheme;
    proxy_http_version 1.1;

    # 默认 80 端口不要设置 Secure，否则 Cookie 无法写入 → 登录无状态
    # 如果已套 HTTPS（443 端口），则可以加下面这行：
    # proxy_cookie_flags ~ secure samesite=strict;

    client_max_body_size 300m;

    location / {
        # ★ 把所有请求都交给 Express 处理，不要写 try_files
        proxy_pass http://127.0.0.1:3001;
        proxy_read_timeout 300s;
        proxy_connect_timeout 10s;
    }

    # ⚠ 不要加任何 app-ads.txt 的 rewrite！不要跳登录页！
    # 后端会按 Host 头匹配站点后直接返回纯文本内容，无需 Nginx 额外插手
}
```

---

## ➕ 如何新增模板

1. 在 `src/templates/` 下新建模板目录：

```
src/templates/template-13-yourname/
└── index.ts
```

2. 在 `index.ts` 中实现模板（可直接参考 `template-01-minimal/index.ts` 写法）：

```typescript
import type { Template, Site } from '@/types'

function render(site: Site): string {
  // 接收 site 数据，返回完整 HTML 字符串（含 <style> <body>）
  return `<!DOCTYPE html><html><head>...</head><body>...</body></html>`
}

export const tpl13YourName: Template = {
  id: 'tpl-13-yourname',         // 唯一 ID
  name: 'Your Template Name',    // 模板选择器显示的名字
  description: '描述',
  category: 'Trendy',            // 分类：Minimal / Dark / Trendy / Classic / Warm ...
  thumbnail: '',
  render
}
```

3. 在 [src/templates/index.ts](src/templates/index.ts) 的 `templateList` 数组里注册新模板即可，无需修改其他代码。

4. 可选：模板配色与对比度最佳实践：
   - 深色模板：最外层独立容器 `.shell { min-height:100vh; background:#xxxxx }`，**不要仅依赖 body 样式**（避免被注入时外层背景覆盖）
   - 正文与背景对比度 ≥ 4.5:1（WCAG AA 标准）
   - 所有文字显式写颜色和 font-weight，不要走继承

---

## 🔐 关于公开访问权限

| 路径 | 权限 | 说明 |
| :-- | :-- | :-- |
| `/login` | 公开 | 登录页 |
| `/s/:slug` | **完全公开** | 任何人访问站点，不显示管理条 |
| `/s/:slug` + **管理员已登录** | 公开 + 底部管理条 | 创建者浏览器才显示「编辑 / 换模板 / 导出ZIP」管理条 |
| 自定义域名根路径 `/` | **完全公开** | 打开对应绑定的站点 |
| 自定义域名 `/` + **管理员已登录** | 公开 + 底部管理条 | 同域名下登录过后台，访问自定义站点也会显示管理条 |
| 自定义域名 `/app-ads.txt` | 公开（纯文本） | 按 Host 匹配对应站点的 adsTxtContent，平台校验必需 |
| 自定义域名 `/delete-account` | 公开（HTML） | Google Play 要求的 GAID 数据注销表单页 |
| `/` / `/create` / `/edit/*` / `/change-template/*` | **需登录** | 管理后台路由，未登录自动跳转 `/login` |

---

## 📦 数据备份

所有站点数据存在 `sites/` 目录下的 JSON 文件中，直接备份这个目录即可。建议：

```bash
# 备份整个站点配置目录
tar -czf sites-backup-$(date +%Y%m%d).tar.gz sites/
```

---

## ⚙️ 可用 NPM 命令速查

| 命令 | 说明 |
| :-- | :-- |
| `npm run dev` | 开发模式：同时启动 API (3001) + Vite (5173) |
| `npm run api` | 仅启动后端 Express 服务 |
| `npm run web` | 仅启动前端 Vite 开发服务（需先启动 API） |
| `npm run build` | TypeScript 检查 + 构建前端生产静态资源到 dist/ |
| `npm start` | 生产模式：启动 Express，监听 3001，托管前端 + API + 站点 |
| `npm run preview` | 快捷构建 + 启动生产服务（等同于 build + start） |
