# Karon · 3D Portfolio

A personal portfolio with a custom 3D character, scroll-driven camera movement, a bilingual résumé and project galleries.

**Live website:** [karonpey.com](https://karonpey.com/)

![Karon's personal website](docs/preview.jpg)

## 创意来源与代码基础 / Inspiration and credits

本项目的创意来源与基础代码来自 **[dayinji/sen-3d-resume](https://github.com/dayinji/sen-3d-resume)**，原作者为 **Sen Zheng（SEN）**。

这是基于原项目定制的个人网站，并非从零独立编写。沿用了其 React Three Fiber 场景、滚动驱动运镜、眼球跟随和作品展示结构，并替换为 Karon 的人物模型、个人简介、中英文履历、贴纸和作品内容。感谢原作者分享代码与实现思路。

This portfolio is adapted from **[dayinji/sen-3d-resume](https://github.com/dayinji/sen-3d-resume)** by **Sen Zheng (SEN)**. It builds on the original scene, scroll-driven camera, eye tracking and portfolio structure, with Karon's character, stickers, bilingual content and projects. The original MIT licence and attribution are retained in [LICENSE](LICENSE).

## Features

- Custom 3D character with facial stickers and pointer-following eyes.
- Camera movement and character animation linked to scrolling.
- English and Chinese introduction and résumé.
- Project galleries with Markdown detail pages and image previews.
- Responsive layout built with React, TypeScript, Three.js, React Three Fiber and Vite.

## Run locally

Use Node.js 24 and npm.

```bash
git clone https://github.com/Kaiguang-Li/karon-portfolio.git
cd karon-portfolio/web
npm ci
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

```bash
npm run build      # Type checking and production build
npm run preview    # Preview the production build
npm run typecheck  # TypeScript checks
npm run lint       # ESLint checks
```

## Project structure

| File or folder | Purpose |
| --- | --- |
| `web/src/App.tsx` | Introduction, language switch and page composition |
| `web/src/ui/Resume.tsx` | Bilingual résumé |
| `web/src/scene/Scene.tsx` | Character, animation, camera and eye tracking |
| `web/src/data/focusPoints.ts` | Camera focus anchors |
| `web/src/data/works.ts` | Project list and covers |
| `web/src/content/works/` | Project detail Markdown |
| `web/public/models/` | Custom character model |
| `web/public/works/covers/` | Project cover images |

## Deployment and assets

The live website is hosted on Cloudflare Pages. The public repository includes a losslessly compressed character model that fits Cloudflare Pages' 25 MiB per-file limit. Build from `web/` and upload the contents of `web/dist/` to your static host. See [DEPLOYMENT.md](DEPLOYMENT.md).

For redistribution, this repository uses [Studio Small 03](https://polyhaven.com/a/studio_small_03) by Greg Zaal / Poly Haven as its environment map, under [CC0](https://polyhaven.com/license). Lighting in a local clone may differ slightly from the current live website. The screenshot above shows the live website.

原项目作者的人物模型、Blender 场景、个人照片、作品封面和 ZOOOP 字标未包含在这个公开版本中。

## Licence / 许可

The source code uses the original **MIT licence**. Personal content, character models, stickers and project imagery are **not covered by MIT**; a public repository does not grant permission to reuse someone's identity or brand assets. Third-party assets retain their respective rights. See [NOTICE](NOTICE).

代码保留原项目的 MIT 许可证；个人内容和素材不属于 MIT 授权范围。复用代码时请保留原作者署名，并替换个人模型、履历和作品内容。
