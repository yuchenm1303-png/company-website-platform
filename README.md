# Company Website Platform

企业官网、内容管理、微信小程序与访客预约门禁平台的单仓库工程。

## 当前状态

- 官网已采用原创临时品牌 **NEXORA** 完成第一版视觉与响应式排版
- 临时 Logo、品牌色和文案均集中配置，委托方提供正式样板后可快速替换
- 管理后台、API、小程序和门禁适配层已建立基础骨架
- 临时品牌替换说明见 `docs/TEMPORARY_BRAND.md`

## 工程结构

```text
apps/
├── web/          # Next.js 企业官网
├── admin/        # React + Vite 管理后台
├── api/          # Fastify 后端 API
└── miniprogram/  # 微信小程序
packages/
└── shared/       # 多端共享类型
docs/             # 架构与品牌替换文档
```

## 本地运行

```bash
npm install
npm run dev:web
```

官网默认地址：`http://localhost:3000`

```bash
npm run dev:admin
npm run dev:api
```

管理后台默认地址：`http://localhost:5173`

API 默认地址：`http://localhost:4000`

## 开发原则

1. 官网、后台和小程序共用 API 与业务数据。
2. 门禁厂家差异封装在独立适配层。
3. 微信密钥、数据库密码和门禁密钥只通过环境变量注入。
4. 正式接入真实访客数据前完成加密、脱敏、权限审计与保留期限设计。

## 注意

正式接入微信 AppSecret、数据库密码、门禁密钥和真实访客数据前，请将仓库设为 Private。
