# 锐见投研 (AlphaLens) · AI 算力产业链投研工作台

> 本站点为 Beater 的个人专属静态交互展示站（HTML + CSS + 原生 JS），聚焦 **AI 算力产业链投研**（GPU 算力龙头、定制 ASIC 与高速光互连、超大规模云算力 CapEx 与端侧算力芯片），内置真实美股延迟行情快照、K 线与均线分析、组合敞口诊断、深度研究与只读 Agent 副驾驶，无需后端数据库与 API Key 即可运行。

## 目录结构

```text
alphalens-demo/
├── public/                 # 静态站点目录（Cloudflare Pages / Vercel 直接指向这里）
│   ├── index.html          # 桌面端投研工作台入口
│   ├── mobile.html         # 移动端演示入口（/mobile）
│   ├── styles.css          # 桌面端样式与商务靛蓝配色变量（:root / [data-theme="dark"]）
│   ├── mobile.css          # 移动端样式与深浅色变量
│   ├── data.js             # 行情 K 线快照、AI 算力产业链持仓、事件日历、投资逻辑与评测基准
│   ├── views.js            # 桌面端各投研视图渲染与 SVG K 线图表
│   ├── app.js              # 桌面端主逻辑、几何棱镜徽标、行情刷新与状态持久化
│   └── mobile.js           # 移动端主逻辑与底部导航
├── src/worker.js           # Cloudflare Workers 入口（/mobile 路由 + 可选 Yahoo 行情代理）
├── wrangler.jsonc          # Cloudflare Workers 部署配置（name: beater-alphalens-demo）
└── vercel.json             # Vercel 一键部署配置
```

## 本地预览

```bash
# 方式 1：Python
python -m http.server 8789 --directory public

# 方式 2：Node.js
npx serve public -l 8789
```

打开浏览器访问：
- 桌面端：`http://localhost:8789/`
- 手机端：`http://localhost:8789/mobile.html`
