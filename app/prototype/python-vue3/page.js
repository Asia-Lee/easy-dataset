import styles from './prototype.module.css';

const workflowItems = [
  {
    step: '01',
    title: '数据接入',
    desc: '导入 PDF、Markdown、DOCX、图片与目录，统一进入项目空间。'
  },
  {
    step: '02',
    title: '内容拆分',
    desc: '按目录、段落、规则模板拆块，并保留可追溯来源。'
  },
  {
    step: '03',
    title: '问题生成',
    desc: '围绕文本块、标签树与模板生成问题，并支持批量清洗。'
  },
  {
    step: '04',
    title: '数据集装配',
    desc: '把问答、对话、图像标注统一沉淀为可导出数据集。'
  }
];

const primaryNav = [
  '项目总览',
  '数据源',
  '问题工坊',
  '数据集',
  '评测中心',
  '任务中心',
  '系统设置'
];

const workspaceColumns = [
  {
    eyebrow: '项目面板',
    title: '左侧为固定工作流导航',
    body: '围绕“接入 - 清洗 - 生成 - 导出”组织，不再按零散功能堆叠菜单。'
  },
  {
    eyebrow: '核心工作区',
    title: '中间聚焦单一任务面板',
    body: '每个页面只保留一个主目标，避免同屏过多弹窗、卡片和次要操作。'
  },
  {
    eyebrow: '右侧上下文',
    title: '右侧展示任务状态与智能建议',
    body: '统一放置队列、模型状态、最近操作和可执行快捷动作。'
  }
];

const screenSections = [
  {
    label: 'A1',
    title: '项目总览',
    summary: '进入项目后的第一屏改为工作台，直达数据体量、任务状态、最近生成记录与快捷入口。',
    bullets: ['项目指标概览', '最近任务时间线', '模型与导出状态', '推荐下一步操作']
  },
  {
    label: 'B1',
    title: '数据源',
    summary: '上传、目录浏览、文本拆块与清洗合并到同一工作台，减少横跳。',
    bullets: ['文件树 + 文本预览', '拆块规则面板', '批量清洗操作', '处理进度追踪']
  },
  {
    label: 'C1',
    title: '问题工坊',
    summary: '将问题、模板、标签树和批量生成逻辑聚合，形成一个连续的生成流程。',
    bullets: ['模板抽屉', '问题列表与树视图', '生成参数区', '批量质量筛选']
  },
  {
    label: 'D1',
    title: '数据集',
    summary: '数据集列表与详情采用双层结构，列表偏运营视角，详情偏编辑视角。',
    bullets: ['数据集搜索与过滤', '单条样本编辑', '标签与评分', '导出与优化面板']
  },
  {
    label: 'E1',
    title: '评测中心',
    summary: '评测数据集、评测任务、盲测任务合并为一个更清晰的评测域。',
    bullets: ['评测资产库', '任务执行面板', '结果对比视图', '人工盲测入口']
  },
  {
    label: 'F1',
    title: '设置与任务',
    summary: '模型配置、Prompt、并发与任务记录统一放在系统区，形成稳定后台配置体验。',
    bullets: ['模型与 Provider 设置', 'Prompt 配置', '任务表格', '运行日志']
  }
];

const vueRoutes = [
  ['`/projects`', '项目列表与创建'],
  ['`/projects/:id/overview`', '项目总览工作台'],
  ['`/projects/:id/sources`', '数据源与文本拆分'],
  ['`/projects/:id/questions`', '问题工坊'],
  ['`/projects/:id/datasets`', '数据集列表'],
  ['`/projects/:id/datasets/:datasetId`', '数据集详情'],
  ['`/projects/:id/evaluation`', '评测中心'],
  ['`/projects/:id/tasks`', '任务中心'],
  ['`/projects/:id/settings`', '系统设置']
];

export const metadata = {
  title: 'Easy Dataset 原型设计',
  description: 'Python + Vue3 重构前端原型设计稿'
};

export default function PythonVue3PrototypePage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroGlow} />
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>Easy Dataset / Python + Vue3 Prototype</p>
            <h1 className={styles.title}>重构后的前端原型先聚焦工作流，再承载复杂能力。</h1>
            <p className={styles.lead}>
              原型以“项目工作台”为中心，把数据接入、问题生成、数据集管理、评测与任务系统整合成更清晰的单路径体验，
              适合后续落地为 FastAPI + Vue3 的前后端分离架构。
            </p>
            <div className={styles.heroActions}>
              <a href="#screens" className={styles.primaryAction}>
                查看核心界面
              </a>
              <a href="#routes" className={styles.secondaryAction}>
                查看 Vue3 路由结构
              </a>
            </div>
          </div>

          <div className={styles.heroFrame}>
            <div className={styles.browserBar}>
              <span />
              <span />
              <span />
            </div>
            <div className={styles.appShell}>
              <aside className={styles.sidebar}>
                <div className={styles.brandBlock}>
                  <div className={styles.brandMark}>ED</div>
                  <div>
                    <div className={styles.brandName}>Easy Dataset</div>
                    <div className={styles.brandMeta}>Python + Vue3</div>
                  </div>
                </div>
                <nav className={styles.navList}>
                  {primaryNav.map(item => (
                    <div key={item} className={styles.navItem}>
                      {item}
                    </div>
                  ))}
                </nav>
              </aside>

              <div className={styles.mainPanel}>
                <header className={styles.topbar}>
                  <div>
                    <div className={styles.topbarTitle}>项目总览</div>
                    <div className={styles.topbarMeta}>金融知识库 / 1,284 个文本块 / 6 个运行中任务</div>
                  </div>
                  <div className={styles.topbarActions}>
                    <div className={styles.ghostPill}>默认模型 GPT-4.1</div>
                    <div className={styles.accentPill}>开始生成</div>
                  </div>
                </header>

                <div className={styles.metricsRow}>
                  <div className={styles.metric}>
                    <span>有效文本块</span>
                    <strong>1,284</strong>
                  </div>
                  <div className={styles.metric}>
                    <span>问题总数</span>
                    <strong>3,912</strong>
                  </div>
                  <div className={styles.metric}>
                    <span>数据集数量</span>
                    <strong>42</strong>
                  </div>
                </div>

                <div className={styles.workspaceGrid}>
                  <div className={styles.workCanvas}>
                    <div className={styles.canvasHeader}>
                      <span>推荐下一步</span>
                      <strong>从“数据源”进入拆块校准</strong>
                    </div>
                    <div className={styles.timeline}>
                      <div className={styles.timelineItem}>
                        <span className={styles.timelineIndex}>01</span>
                        <div>
                          <h3>上传目录与文件</h3>
                          <p>支持本地目录、文档批量导入、图片集与 PDF 转换。</p>
                        </div>
                      </div>
                      <div className={styles.timelineItem}>
                        <span className={styles.timelineIndex}>02</span>
                        <div>
                          <h3>拆块规则校准</h3>
                          <p>在单页中完成目录预览、规则配置与样本检查。</p>
                        </div>
                      </div>
                      <div className={styles.timelineItem}>
                        <span className={styles.timelineIndex}>03</span>
                        <div>
                          <h3>问题与答案生成</h3>
                          <p>模板、标签、质量筛选保持同一信息上下文。</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <aside className={styles.contextRail}>
                    <div className={styles.contextBlock}>
                      <span>运行队列</span>
                      <strong>2 个文件处理中</strong>
                      <p>最近 5 分钟新增 14 个问题，1 个导出任务等待完成。</p>
                    </div>
                    <div className={styles.contextBlock}>
                      <span>质量提示</span>
                      <strong>建议检查 PDF 切块长度</strong>
                      <p>当前 18% 的文本块超过推荐长度，可能影响问题粒度。</p>
                    </div>
                  </aside>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <p className={styles.sectionKicker}>Visual Thesis</p>
          <h2>冷静、工程化、可操作，不再是堆叠型后台。</h2>
        </div>
        <div className={styles.statementGrid}>
          <div className={styles.statement}>
            <span>视觉主张</span>
            <p>整体采用深色工作台与单一蓝色强调，突出“专业操作台”而非传统管理后台。</p>
          </div>
          <div className={styles.statement}>
            <span>内容结构</span>
            <p>首页海报式呈现产品重心，核心区域直接展示工作台、工作流与关键屏幕原型。</p>
          </div>
          <div className={styles.statement}>
            <span>交互主张</span>
            <p>后续落地建议加入页面切换淡入、右侧上下文滑入、列表 hover 高亮三种轻运动。</p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <p className={styles.sectionKicker}>Workflow</p>
          <h2>新的信息架构围绕完整数据生产链路展开。</h2>
        </div>
        <div className={styles.flowGrid}>
          {workflowItems.map(item => (
            <article key={item.step} className={styles.flowCard}>
              <span>{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <p className={styles.sectionKicker}>Workspace Model</p>
          <h2>页面骨架统一为三段式工作台。</h2>
        </div>
        <div className={styles.columns}>
          {workspaceColumns.map(item => (
            <article key={item.title} className={styles.columnCard}>
              <span>{item.eyebrow}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="screens" className={styles.section}>
        <div className={styles.sectionHead}>
          <p className={styles.sectionKicker}>Key Screens</p>
          <h2>六个主界面覆盖重构后的核心业务域。</h2>
        </div>
        <div className={styles.screenGrid}>
          {screenSections.map(screen => (
            <article key={screen.label} className={styles.screenCard}>
              <div className={styles.screenLabel}>{screen.label}</div>
              <h3>{screen.title}</h3>
              <p>{screen.summary}</p>
              <div className={styles.tagRow}>
                {screen.bullets.map(bullet => (
                  <span key={bullet} className={styles.tag}>
                    {bullet}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="routes" className={styles.section}>
        <div className={styles.sectionHead}>
          <p className={styles.sectionKicker}>Vue3 Route Map</p>
          <h2>建议的新路由结构更适合前后端分离和模块化维护。</h2>
        </div>
        <div className={styles.routeTable}>
          {vueRoutes.map(([path, desc]) => (
            <div key={path} className={styles.routeRow}>
              <code>{path}</code>
              <span>{desc}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
