// 作品集数据（双语）。5 大板块 → 点击展开作品详情。
// 纯数据驱动：增删板块 / 作品只改本文件，Works.jsx 仅负责渲染。
//
// 板块字段：
//   id        唯一标识（用于 framer layoutId 共享元素动画）
//   no        编号 '01'…'05'
//   title     板块标题
//   tagline   索引行右侧一句话
//   items[]   扁平作品列表：{ name, meta?, tags?, link? }
//             点击 item 弹出全屏详情，可补充可选媒体/文案字段：
//             { image?, video?, year?, desc? }（缺省时媒体用占位、简介回退 meta/标签）
//   groups[]  分组作品（与 items 二选一）：{ heading, items: string[] }
//   awards[]  奖项 chip（可选）
//   footer    底部技术/备注一行（可选）

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  viewImageLabel: string
  closeImageLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

export const WORKS: Record<'zh' | 'en', WorksLang> = {
  zh: {
    title: 'Works', closeLabel: '返回', openLabel: '展开作品', hint: '继续下滑',
    viewImageLabel: '查看大图', closeImageLabel: '关闭大图',
    awardsLabel: '获奖', visitLabel: '访问作品',
    detailPlaceholder: '作品内容待补充。这里将展示项目背景、创作过程和最终成果。',
    phImageLabel: '作品图片 / 视频待添加', phButtonLabel: '作品链接待添加',
    countLabel: (n) => n + ' 件作品',
    sections: [
      { id: 'project-1', no: '01', title: 'Butlers Balti House', tagline: '谢菲尔德餐厅网站 · 演示项目', items: [{name: '项目介绍与预览', meta: '网页设计与开发', slug: 'butlers-balti-house-zh', link: 'https://butlers-balti-house-demo.netlify.app/'}] },
      { id: 'project-2', no: '02', title: 'Agentic Job Search Copilot', tagline: 'AI 求职助手 · 2026 年 9 月开始 · 开发中', items: [{name: '项目介绍', meta: '职位分析、简历定制与申请管理', slug: 'agentic-job-search-copilot-zh'}] },
    ],
  },
  en: {
    title: 'Works', closeLabel: 'Back', openLabel: 'Explore', hint: 'Keep scrolling',
    viewImageLabel: 'View full-size image', closeImageLabel: 'Close image',
    awardsLabel: 'Awards', visitLabel: 'Visit site',
    detailPlaceholder: 'Project details coming soon. Add the background, creative process and final results here.',
    phImageLabel: 'Project image / video coming soon', phButtonLabel: 'Project link coming soon',
    countLabel: (n) => n + ' works',
    sections: [
      { id: 'project-1', no: '01', title: 'Butlers Balti House', tagline: 'Sheffield restaurant website · Demo project', items: [{name: 'Project overview', meta: 'Website design & development', slug: 'butlers-balti-house-en', link: 'https://butlers-balti-house-demo.netlify.app/'}] },
      { id: 'project-2', no: '02', title: 'Agentic Job Search Copilot', tagline: 'AI job search assistant · September 2026–present · In development', items: [{name: 'Project overview', meta: 'Job analysis, CV tailoring & application tracking', slug: 'agentic-job-search-copilot-en'}] },
    ],
  },
}

export const SECTION_COVERS: Record<string, string> = {
  'project-1': '/works/covers/butlers-balti-house.jpg',
  'project-2': '/works/covers/agentic-job-search-copilot-flow.svg',
}

// 统计一个板块的作品数（items 或 groups 求和），用于索引行 hover 显示
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
