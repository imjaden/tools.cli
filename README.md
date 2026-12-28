# tools.cli.jaden.tech

本仓是 **构建产物仓**，页面内容由私有源码仓 `script-miner` 的 `pages-manager` 生成后整体覆盖。
直接在本仓改页面**会在下次构建时被覆盖**；要改内容请改源码仓的源页或 `data/pages-manifest.yaml`。

- 线上站点：https://tools.cli.jaden.tech/
- 构建器：`python3 projects/pages-manager/pages-manager.py build` → `publish --push`（源码仓内）
- 手工只碰：`CNAME` / `.nojekyll` / 本 `README.md`（其余文件都是产物）
- 回滚：`git revert <site@build 提交>` 后 push，GitHub Pages 自动重建

## 页面（17）

| 规范址 | 名称 | 分组 | 形态 | 说明 |
|:--|:--|:--|:--:|:--|
| `/train-map.html` | 高铁线路图 | 出行 | D | 高铁车次全程线路图：途经站点、购票区间高亮、时刻表与座位信息，数据来自 Supabase 只读表。 |
| `/pmp-itto.html` | PMP ITTO 图谱 | 学习 | B | PMP 十大知识领域 × 五大过程组 × 49 子过程的 ITTO 关系图谱，备考速查。 |
| `/english-translator.html` | 句型翻译 | 学习 | A | 英语句型与时态转换对照工具，覆盖常见语法的正误示例。 |
| `/brand-colors.html` | 品牌配色 | 设计 | A | 品牌色板与配色组合速查，含色值、对比度与使用场景建议。 |
| `/moments-cover.html` | 朋友圈封面 | 设计 | A | 生成微信朋友圈封面图（1080×1800），可导出为 PNG 直接使用。 |
| `/bouquet.html` | 花束识花 | 生活 | A | 一束花的逐类识别结果（花语/形态/香气/养护/支数占比/图中热点），附 agent 可复用的识花 Prompt 与数据契约。 |
| `/knowledge-card.html` | 知识卡片 | 生活 | A | 知识点卡片库：每条知识一张 9:16 竖卡（标题/标签/简介/可选图片/结构化表格），六套配色、页头与训练方案一致，可对话 AI（5W2H + 新卡契约 prompt）、可存 PNG、可从模型产出的 JSON 一键导入卡片；花束识花为投影实例。 |
| `/training-plan.html` | 居家训练方案 | 生活 | A | 居家训练方案：四张 9:16 主题跟练卡（名称/部位/节奏/时长/组数/中英动作行/跟练外链）、六套配色（浅/深/赤金/墨绿/靛蓝/暖橙）、对话AI 弹窗、移动端单卡横滑；附 agent 可复用的数据契约与直链 JSON。 |
| `/exercise-library.html` | 训练动作库 | 生活 | A | 80 条训练动作台账：主题/器材/肌群快筛、搜索、CSV 导出与行详情，数据与方案页共用一份 JSON。 |
| `/training-archive.html` | 训练档案 | 生活 | A | 训练档案：基线（本机填写）/ 营养 / SOP / FAQ，与方案页同一套主题色。 |
| `/daily-poetry.html` | 每日诗词 | 生活 | B | 每日一首诗：原文、注释与赏析，随构建快照发布。 |
| `/git-cloner.html` | 仓库克隆 | 开发 | D | 本地仓库克隆台账：列表、筛选、统计与 AI 摘要入口，支持 ?range=all 全量视图。 |
| `/web2md.html` | 微信转 MD | 开发 | D | 微信文章转 Markdown 的本地台账：已处理清单、标签与关联计数、分栏原文预览。 |
| `/linkage.html` | 文章仓库联动 | 开发 | D | web2md 说明文章与 git-cloner 开源仓库的联动检索页：按工具/方案关键词同时检索文章与仓库，展示关联边与单边不一致体检。 |
| `/lock-screen.html` | 锁屏组件 | 系统 | C | iOS 锁屏组件（Scriptable）效果示例：时钟、天气与今日诗歌同屏演示。 |
| `/status.html` | 站点健康状态 | 关于 | A | 工具页面可访问性与更新时效状态页：逐页探测、构建链健康、近 15 天按日条带与 90·30 天聚合可用率、事件与维护窗口。 |
| `/site-docs.html` | 关于本站 | 关于 | A | 本站定位、页面清单、URL 规范、发布流程与公开面纪律，随构建快照发布。 |

> 本文件由构建器生成（`_site_readme`），不要手工改；改文案请改源码仓。
