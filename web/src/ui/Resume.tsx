import { motion } from 'framer-motion'
import { SOCIAL_ICONS } from './SocialIcons'
import { FOCUS_POINTS } from '../data/focusPoints'

// Resume entries map one-to-one to the five camera focus points.
// The first entry is the role overview; the remaining entries are selected projects
// completed within the same NetEase Cloud Music role, not separate jobs.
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
  en: {
    title: 'Experience',
    entries: [
      {
        period: 'Jul 2021 – Nov 2023',
        place: 'NetEase Cloud Music',
        role: 'Creator Operations',
        points: [
          'Worked across creator growth, content operations and platform experience on the Musician Platform.',
          'Turned creator and user insights into operational strategies, repeatable workflows and product improvement proposals.',
        ],
      },
      {
        period: 'Jul 2021 – Nov 2023',
        place: 'Creator Growth & User Operations',
        role: 'Segmentation · Activation · Retention',
        points: [
          'Built user segments from behavioral data and translated them into differentiated engagement strategies and SOPs.',
          'Improved creator activation and retention through check-in tasks, growth incentives and training initiatives; retention increased from 30% to 35%.',
        ],
      },
      {
        period: 'Jul 2021 – Nov 2023',
        place: 'Potential Musician Support Plan',
        role: 'Creator Discovery · Growth Strategy',
        points: [
          'Identified promising musicians and quality tracks with limited exposure, then developed selection criteria based on creator stage, audience size, release volume and listening signals.',
          'Created a repeatable evaluation and support workflow, helping lay the groundwork for later algorithm-assisted discovery and creator self-service tools.',
        ],
      },
      {
        period: 'Jul 2021 – Nov 2023',
        place: 'Beat Marketplace',
        role: '0-to-1 Content & Operations Strategy',
        points: [
          'Researched established overseas beat platforms and developed the content structure, submission review process and operating plan for a new marketplace section.',
          'Curated and published beats, ran themed campaigns and adjusted promotion based on performance data. The largest single transaction exceeded RMB 20,000 around six months after launch.',
        ],
      },
      {
        period: 'Jul 2021 – Nov 2023',
        place: 'Content Campaigns & Product Collaboration',
        role: 'Creator Storytelling · User Experience',
        points: [
          'Planned the NetEase Cloud Musician annual report campaign “Extraordinary Through Music, Because of You”, including an MBTI-inspired creator sharing mechanic; the topic surpassed 100,000 reads in its first week.',
          'Worked with product and design teams on creator-fan interaction touchpoints, including the “Song Bullet Comments” entry upgrade, which increased daily clicks by 5%.',
        ],
      },
    ],
  },
  zh: {
    title: '工作经历',
    entries: [
      {
        period: '2021.07 – 2023.11',
        place: '网易云音乐',
        role: '创作者运营',
        points: [
          '在音乐人平台负责创作者增长、内容运营与平台体验相关工作。',
          '从创作者和用户洞察出发，制定运营策略、沉淀执行 SOP，并推动产品体验优化。',
        ],
      },
      {
        period: '2021.07 – 2023.11',
        place: '创作者增长与用户运营',
        role: '用户分层 · 激活 · 留存',
        points: [
          '基于用户行为数据搭建分层与标签体系，制定差异化触达策略和运营 SOP。',
          '通过签到任务、创作者成长激励与培训机制提升活跃和留存，留存率由 30% 提升至 35%。',
        ],
      },
      {
        period: '2021.07 – 2023.11',
        place: '潜力音乐人扶持计划',
        role: '创作者发现 · 成长策略',
        points: [
          '主动发现曝光不足但具备潜力的音乐人与优质作品，结合创作者阶段、粉丝规模、作品数量、发布频率及听歌判断建立筛选标准。',
          '搭建可复用的评估与扶持流程，为后续算法辅助发现及创作者自助工具建设积累标准和经验。',
        ],
      },
      {
        period: '2021.07 – 2023.11',
        place: 'Beat 交易专区',
        role: '从 0 到 1 的内容与运营策略',
        points: [
          '调研海外成熟 Beat 平台，规划专区内容结构、投稿审核流程与整体运营方案。',
          '负责 Beat 内容筛选发布，策划专区活动，并根据数据持续调整推广策略。上线约 6 个月后，专区最大单笔交易额突破 2 万元。',
        ],
      },
      {
        period: '2021.07 – 2023.11',
        place: '内容策划与产品协作',
        role: '创作者叙事 · 用户体验',
        points: [
          '策划网易云音乐人年度报告「因乐不凡，因为有你」，设计 MBTI 创作者人格分享机制，话题上线一周阅读量超过 10 万。',
          '协同产品与设计团队优化音乐人与听众的互动入口，包括「歌曲弹幕」入口升级，日点击率提升约 5%。',
        ],
      },
    ],
  },
}

// Each entry corresponds to one camera focus anchor in the 3D scene.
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
  const heading = group.link ? (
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
          {group.items.map((it, i) => <li key={i}>{it}</li>)}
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
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>{entry.period}</motion.div>
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip">
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>{entry.role}</motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => <li key={i}>{p}</li>)}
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
        {data.entries.map((e, i) => <Entry key={i} entry={e} index={i} />)}
      </div>
    </section>
  )
}
