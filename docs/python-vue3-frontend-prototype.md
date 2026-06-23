# Easy Dataset `Python + Vue3` 前端原型设计

## 目标

本原型用于支持 Easy Dataset 从 `Next.js + React` 向 `Python + Vue3` 重构时的前端设计评审。目标不是直接替代现有页面，而是先明确重构后的：

- 信息架构
- 页面骨架
- 模块边界
- 导航逻辑
- 关键工作流

## 设计主张

### Visual Thesis

整体视觉采用深色工作台、单一蓝色强调和高密度但清晰的布局结构，塑造偏“专业操作台”的气质，而不是传统卡片堆叠式后台。

### Content Plan

原型按以下顺序组织：

1. Hero：说明重构方向与新的核心工作台
2. Workflow：展示数据生产链路
3. Workspace：定义统一页面骨架
4. Key Screens：列出核心业务界面原型
5. Route Map：映射 Vue3 路由结构

### Interaction Thesis

后续落地时建议保留 3 类轻量动效：

1. 页面切换时主内容淡入上浮
2. 右侧上下文栏按需滑入
3. 列表、表格、任务行 hover 高亮

## 重构后的信息架构

建议将现有复杂路由收束为 7 个一级业务域：

| 一级导航 | 目标 | 原有能力归属 |
| --- | --- | --- |
| 项目总览 | 项目进入后的工作台首页 | 项目页、任务摘要、状态入口 |
| 数据源 | 文件导入、目录浏览、文本拆分、清洗 | `text-split`、部分 `images` |
| 问题工坊 | 问题、模板、标签、生成参数 | `questions`、部分 `distill` |
| 数据集 | 列表、详情、导入导出、优化 | `datasets`、`multi-turn`、`image-datasets` |
| 评测中心 | 评测数据集、评测任务、盲测 | `eval-datasets`、`eval-tasks`、`blind-test-tasks` |
| 任务中心 | 所有异步任务与执行记录 | `tasks` |
| 系统设置 | 模型、Prompt、运行参数 | `settings` |

## 统一页面骨架

建议所有一级业务页统一为三段式结构：

### 1. 左侧固定导航

- 一级业务导航
- 当前项目切换
- 最近访问模块

### 2. 中间主工作区

- 当前页面唯一主任务
- 主要列表、表单、编辑器、表格
- 核心操作按钮

### 3. 右侧上下文栏

- 当前任务状态
- 模型选择与运行状态
- 推荐下一步
- 质量提示与最近操作

## 核心页面原型

### A1 项目总览

定位：进入项目后的默认首页。

包含内容：

- 项目数据量概览
- 最近任务时间线
- 模型配置状态
- 推荐下一步操作

设计目标：

- 让用户进入项目后知道“当前在哪”“当前进度如何”“下一步做什么”

### B1 数据源

定位：统一承接文件、目录、拆块和清洗。

包含内容：

- 文件树
- 文本预览区
- 拆块规则面板
- 清洗与批处理操作
- 处理进度条

设计目标：

- 把原本分散的上传、拆块、预览合并为一个连续工作流

### C1 问题工坊

定位：围绕文本块进行问题生成与管理。

包含内容：

- 模板抽屉
- 标签树
- 问题列表 / 树视图切换
- 生成参数区
- 批量质量筛选

设计目标：

- 把模板、标签、生成动作与问题结果放在一个上下文里完成

### D1 数据集

定位：统一管理问答、多轮对话、图像数据集等结果资产。

包含内容：

- 数据集列表
- 高级筛选
- 单条样本编辑
- 标签、评分、注释
- 导出与优化

设计目标：

- 列表页偏运营管理，详情页偏编辑修正

### E1 评测中心

定位：统一评测相关能力。

包含内容：

- 评测数据集资产库
- 评测任务发起区
- 结果对比视图
- 盲测任务入口

设计目标：

- 不再把评测资产和评测任务拆成用户难以理解的多个模块

### F1 设置与任务

定位：系统与运行侧管理区。

包含内容：

- 模型与 Provider 配置
- Prompt 配置
- 并发与运行参数
- 异步任务记录
- 日志与错误定位

设计目标：

- 形成稳定、可维护的后台配置区

## Vue3 路由建议

```text
/projects
/projects/:id/overview
/projects/:id/sources
/projects/:id/questions
/projects/:id/datasets
/projects/:id/datasets/:datasetId
/projects/:id/evaluation
/projects/:id/tasks
/projects/:id/settings
```

## 前端模块建议

建议在 Vue3 中按领域拆分，而不是按页面零散拼接：

### 布局层

- `layouts/AppShell.vue`
- `layouts/ProjectShell.vue`
- `components/navigation/PrimarySidebar.vue`
- `components/context/ContextRail.vue`

### 领域模块

- `modules/overview`
- `modules/sources`
- `modules/questions`
- `modules/datasets`
- `modules/evaluation`
- `modules/tasks`
- `modules/settings`

### 公共基础

- `components/base`
- `composables`
- `services/api`
- `stores`
- `utils`

## Python + Vue3 技术建议

### 后端

- `FastAPI`：提供 REST API 和流式响应
- `SQLAlchemy` 或 `Prisma 替代 ORM`：承担模型层
- `Celery / RQ / APScheduler`：承担异步任务

### 前端

- `Vue 3 + Vite`
- `Vue Router`
- `Pinia`
- `Naive UI` 或 `Element Plus`
- `ECharts` 用于监控和统计

## 原型文件

本次新增的可评审文件：

- 原型页面：`/app/prototype/python-vue3/page.js`
- 原型样式：`/app/prototype/python-vue3/prototype.module.css`

建议在本地启动后访问：

```text
/prototype/python-vue3
```

## 下一步建议

在这个原型被确认后，建议继续输出以下两份文档：

1. `FastAPI + Vue3` 页面迁移优先级表
2. 现有 Next.js API 到 Python 服务的接口映射表
