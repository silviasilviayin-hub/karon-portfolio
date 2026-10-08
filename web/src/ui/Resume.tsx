import { motion } from 'framer-motion'
import { SOCIAL_ICONS } from './SocialIcons'
import { FOCUS_POINTS } from '../data/focusPoints'

// 履历数据（双语）。英文为译稿，可按需润色。
interface ResumeGroup {
  heading?: string
  logoImg?: string
  sub?: string
  link?: string
  items?: string[]
  links?: { id: string; label: string; href: string }[]
}
interface ResumeEntry {
  period: string
  place: string
  role?: string
  logo?: { src: string; alt: string }
  points?: string[]
  groups?: ResumeGroup[]
}
const RESUME: Record<'en' | 'zh', { title: string; entries: ResumeEntry[] }> = {
  "en": {
    "title": "Résumé",
    "entries": [
      {
        "period": "2016–2021",
        "place": "Sichuan University",
        "role": "BSc in Optical Information Science\nBA in Economics"
      },
      {
        "period": "2021–2022",
        "place": "Institute of Information Display, Sichuan University",
        "role": "Research Assistant (Image Encryption)",
        "points": [
          "Developed and benchmarked MATLAB image-encryption methods, including chaos-based approaches and the Arnold transform.",
          "Explored diffraction-based encryption through optical field simulations and evaluated encryption quality and correctness."
        ]
      },
      {
        "period": "2023–2024",
        "place": "Sheffield International College",
        "role": "Pre-Master’s · Science & Engineering Pathway"
      },
      {
        "period": "2024–2026",
        "place": "University of Sheffield",
        "role": "MSc Autonomous and Intelligent Systems"
      },
      {
        "period": "2026–Present",
        "place": "Web Designer",
        "role": "Specialising in websites for small and medium-sized businesses and individual sellers"
      }
    ]
  },
  "zh": {
    "title": "Résumé",
    "entries": [
      {
        "period": "2016–2021",
        "place": "四川大学",
        "role": "光信息科学&经济学 · 本科"
      },
      {
        "period": "2021–2022",
        "place": "四川大学 · 信息显示研究所",
        "role": "研究助理（图像加密）",
        "points": [
          "使用 MATLAB 实现并测试图像加密方案，包括基于混沌的方法、置乱–扩散结构及 Arnold 变换，完成调试与对比实验。",
          "探索基于衍射模拟的加密方法，通过光场数值传播构建映射；使用直方图分析、相邻像素相关性、信息熵、NPCR/UACI 及正确性验证评估结果。"
        ]
      },
      {
        "period": "2023–2024",
        "place": "谢菲尔德国际学院",
        "role": "硕士预科 · 科学与工程方向"
      },
      {
        "period": "2024–2026",
        "place": "谢菲尔德大学",
        "role": "自主与智能系统 · 理学硕士"
      },
      {
        "period": "2026–至今",
        "place": "网页设计师",
        "role": "专门服务中小商家和个人卖家"
      }
    ]
  }
}

// 履历条目依次对应 glb 里的聚焦锚点（相机停靠点），顺序须与 entries 一致。
// 名单是唯一真源，见 data/focusPoints.ts（Scene.tsx 也从那里取）。
const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group }: { group: ResumeGroup }) {
  const heading =
    group.link ? (
      <a className="about-link" href={group.link} target="_blank" rel="noopener noreferrer">
        {group.heading}
      </a>
    ) : (
      <span>{group.heading}</span>
    )

  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">
        {group.logoImg && (
          <span className="tl-group-logo">
            <img src={group.logoImg} alt={group.heading || ''} loading="lazy" />
          </span>
        )}
        {heading}
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>
      {group.items && (
        <ul className="tl-points">
          {group.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )}
      {group.links && (
        <div className="tl-logos">
          {group.links.map((l) => {
            const Icon = SOCIAL_ICONS[l.id as keyof typeof SOCIAL_ICONS]
            return (
              <a
                key={l.id}
                className="tl-logo"
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                title={l.label}
              >
                <Icon />
              </a>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      {/* tl-body 包住文字内容（点保持在外做时间轴标记）：移动端可给它加卡片衬底，
          且它紧贴内容高度，不含 tl-entry 用于排布的大 padding。
          用普通 div（非 motion）：framer 变体经 React context 穿透它，叶子元素仍是
          tl-entry 的直接 stagger 子级，入场动画与包裹前完全一致。 */}
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip">
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.groups && entry.groups.map((g, i) => <Group key={i} group={g} />)}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: 'en' | 'zh' }) {
  const data = RESUME[lang]
  return (
    <section className="resume" lang={lang}>
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}
