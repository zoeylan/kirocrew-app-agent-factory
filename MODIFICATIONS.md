# 修改说明（MODIFICATIONS）

本仓库是 [colorzhang/kirocrew-app-agent-factory](https://github.com/colorzhang/kirocrew-app-agent-factory) 的修改版本，基于上游 commit `f3d2152`（app 版本 0.3.0）。
README、docs、guide、LICENSE 等说明文件全部保留上游原样，使用方法请看 [README.md](README.md) / [README.zh-CN.md](README.zh-CN.md)。
上游以 Apache-2.0 许可发布，本修改版沿用同一许可（见 [LICENSE](LICENSE)）。

## 修改目的

让 Kiro Crew 通过远程入口（CloudFront、隧道、中继等公开地址）访问时，也能在 app 页面里打开 Agent Factory 控制室。
原来的方式需要 app 自己的 origin（localhost），远程入口下没有这个 origin，控制室无法嵌入。

## 改了什么

| 部分 | 改动 |
|---|---|
| 后端 | 新加 `/api/ui/`，经 Kiro Crew 的 API 代理送出控制室页面，只给 dashboard 所有者本人 |
| 控制室页面 | 资源路径和 API 路径可以带前缀 |
| app 页面 | 走 CloudFront 时，改为嵌入这个代理地址 |

原来走 `localhost` 的方式没变。

## 改动的文件

- `factory/webindex.py`（新增）：送出 `web/dist`，把 `index.html` 里的相对路径改成绝对路径；走代理时注入 `window.__AF_MOUNT__`（路由前缀和 API 前缀）。
- `factory/main.py`：单页应用入口改用 `webindex.serve()`；把 `web/dist` 路径传给 Kiro Crew 路由。
- `factory/kirocrew/routes.py`：新增 `GET /api/ui` 和 `GET /api/ui/{path}`，只允许所有者访问，响应带 `Referrer-Policy: no-referrer`。
- `web/dist/`：重新构建的控制室页面（相对路径 `./`，支持 `__AF_MOUNT__` 前缀）。
- `ui/dist/index.mjs`：重新构建的 app 页面，远程入口（`remote-front-door`）下嵌入 `/apps/agent-factory/api/ui`，"新标签页打开"也指向该地址。

## 注意

`ui/src/` 和 `web/src/`（含 `web/vite.config.ts`）仍是上游源码，本次改动只包含在构建产物 `ui/dist/`、`web/dist/` 中。
如果在本仓库里重新执行 `npm run build`，前端改动会被上游版本覆盖。
