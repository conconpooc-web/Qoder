# Team Analysis Agent 状态报告

> 更新时间：2026-07-12

---

## 一、定位

Team Analysis Agent 是 Data Agent 和 Prediction Agent 之间的桥梁，负责将标准化数据加工为**球队特征和画像**，供预测模块直接消费。

---

## 二、输入数据

| 文件 | 说明 |
|------|------|
| `data/processed/worldcup_2026_dataset.json` | 48 队、12 组、100 场 WC 比赛 |
| `data/processed/historical_matches.normalized.json` | 49,505 场历史比赛 |
| `data/processed/recent_matches.normalized.json` | 200 场近期比赛 |
| `data/processed/worldcup_matches.normalized.json` | 9,835 场世界杯比赛 |

---

## 三、输出数据

| 文件 | 说明 |
|------|------|
| `data/processed/team_analysis.json` | 48 支球队完整分析 |
| `data/processed/team_analysis_summary.json` | 汇总排名 |

---

## 四、特征列表（15 个）

| # | 特征 | 说明 |
|---|------|------|
| 1 | rankingStrength | FIFA 排名 + Elo 评分综合 |
| 2 | recentStats | 最近 10 场统计（胜率/进球/零封等） |
| 3 | formIndex | 近期状态指数 |
| 4 | attackIndex | 攻击力（近期 65% + 当届 35%） |
| 5 | defenseIndex | 防守力（近期 65% + 当届 35%） |
| 6 | worldCupExperienceIndex | 世界杯历史经验 |
| 7 | currentTournamentStats | 2026 当届统计 |
| 8 | momentumIndex | 当届势头 |
| 9 | stabilityIndex | 稳定性（波动率 + 败率 + 哑火率） |
| 10 | darkHorseIndex | 黑马潜力 |
| 11 | upsetRisk | 爆冷风险 |
| 12 | powerScore | 综合实力评分 |
| 13 | dataConfidence | 数据可信度 |
| 14 | styleTags | 风格标签 |
| 15 | strengths/weaknesses/keyInsights | 优劣势 + 中文总结 |

---

## 五、时序规则

**核心原则：所有特征只能使用 analysisDate 之前的比赛数据。**

- `analysisDate` = 最新 completed match 日期 + 1 天（默认）
- 支持手动指定：`node run-team-analysis.ts 2026-07-11`
- 过滤条件：`date < analysisDate && matchStatus === 'completed'`
- 绝不使用 upcoming / future 比赛

---

## 六、后续 Prediction Agent 如何使用

```typescript
const analysis = JSON.parse(readFileSync('data/processed/team_analysis.json', 'utf-8'));
// 每队包含 powerScore, attackIndex, defenseIndex, formIndex 等
// 可直接用于胜率计算、小组赛预测、淘汰赛模拟
```

---

## 七、运行命令

```bash
# 默认 analysisDate
node --experimental-strip-types src/run-team-analysis.ts

# 指定日期
node --experimental-strip-types src/run-team-analysis.ts 2026-07-11

# 预览
node --experimental-strip-types src/run-team-analysis-preview.ts
```
