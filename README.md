# Company Website Platform

企业官网、内容管理后台、业务 API、微信小程序和访客预约门禁对接的一体化项目骨架。

## 当前包含

- `apps/web`：企业官网，Next.js + TypeScript，包含响应式首页、导航、产业/服务、优势、新闻和联系入口。
- `apps/admin`：运营管理后台，React + Vite，预留内容管理、预约审批和门禁记录模块。
- `apps/api`：Fastify API，包含健康检查、站点配置和访客预约示例接口。
- `apps/miniprogram`：原生微信小程序骨架，包含访客预约入口页。
- `packages/shared`：多端共享类型。
- `docker-compose.yml`：本地 PostgreSQL 与 Redis。
- `docs/ARCHITECTURE.md`：系统边界和后续开发路线。

## 本地启动

```bash
npm install
npm run dev:web
npm run dev:admin
npm run dev:api
```

默认地址：

- 官网：http://localhost:3000
- 管理后台：http://localhost:5173
- API：http://localhost:4000
- 健康检查：http://localhost:4000/health

## 开发原则

1. 官网、后台、小程序共用 API 和业务数据。
2. 门禁厂家差异封装在独立适配层，不让业务代码直接依赖某一品牌 SDK。
3. 微信密钥、数据库密码、门禁密钥只放环境变量，不提交仓库。
4. 真实访客隐私数据上线前需要加密、脱敏、权限审计和保留期限策略。
