# Prediction Agent 状态报告

> 更新时间：2026-07-12

---

## 一、定位

Prediction Agent 是 Team Analysis Agent 的下游，负责基于球队特征进行蒙特卡洛模拟，输出冠军概率和比赛预测。

---

## 二、输入数据

| 文件 | 说明 |
|------|------|
| `data/processed/worldcup_2026_dataset.json` | 48 队、12 组、100 场 WC 比赛 |
| `data/processed/team_analysis.json` | 48 支球队 × 15 特征 |
| `data/rules/worldcup_2026_bracket_rules.json` | 淘汰赛规则配置 |

---

## 三、输出数据

| 文件 | 说明 |
|------|------|
| `data/processed/prediction_agent_output.json` | 完整预测结果（含可视化载荷） |
| `data/processed/prediction_agent_summary.json` | 精简摘要 |

---

## 四、运行模式

### 模式 1: `current_known_knockout`（当前优先使用）

- 触发条件：`worldcup_2026_dataset.json` 中已有淘汰赛真实比赛记录
- 行为：从已知比赛日期提取真实 bracket，只模拟剩余未赛比赛
- 不使用临时强弱配对替代真实 bracket

### 模式 2: `full_tournament_simulation`

- 触发条件：尚无淘汰赛真实比赛
- 行为：从小组赛开始完整模拟（含强弱配对生成 bracket）
- 标注：bracket 为简化原型，非官方路径

---

## 五、模型说明

- **进球模型**：Poisson 分布，期望进球数由球队特征加权计算
- **特征权重**：powerScore 36%, attackIndex 16%, defenseIndex 14%, formIndex 14%, momentumIndex 8%, stabilityIndex 7%, worldCupExperienceIndex 5%
- **淘汰赛平局**：用晋级概率模拟加时/点球
- **模拟次数**：默认 10,000 次（可配置）
- **随机种子**：默认 20260712（可配置）

---

## 六、输出字段

### metadata

- `bracketSource`：bracket 来源（`known_worldcup_matches` 或 `strength_seeded_pairing`）
- `bracketRuleVersion`：规则版本（`2026.1`）
- `bracketRuleStatus`：规则状态
- `iterations`：模拟次数
- `seed`：随机种子
- `mode`：运行模式

### championPrediction

- `championTeamId`, `championTeamName`, `championProbability`, `confidence`, `explanation`

### roundReachProbabilities

每队到达各轮的概率

### remainingKnownMatches（current_known_knockout 模式）

剩余比赛的详细预测（期望进球、胜率、晋级概率等）

### visualizationPayloads

前端可视化所需数据（冠军柱状图、桑基图、小组赛热力图、bracket 树等）

---

## 七、运行命令

```bash
# 默认参数（10000 次模拟，seed=20260712）
node --experimental-strip-types src/run-prediction-agent.ts

# 自定义参数
node --experimental-strip-types src/run-prediction-agent.ts 20000 42
```

---

## 八、当前结果摘要

- **Mode**: current_known_knockout
- **Bracket Source**: known_worldcup_matches
- **Known KO Matches**: 28 场（R32×16, R16×8, QF×4）
- **Remaining**: 2 场 QF（ARG vs SUI, NOR vs ENG）

### Top 6 冠军概率

| 排名 | 球队 | 冠军概率 |
|------|------|---------|
| 1 | FRA (法国) | 31.16% |
| 2 | ARG (阿根廷) | 30.26% |
| 3 | ESP (西班牙) | 20.95% |
| 4 | ENG (英格兰) | 10.25% |
| 5 | NOR (挪威) | 4.15% |
| 6 | SUI (瑞士) | 3.23% |

---

## 九、后续 Insight Agent 如何使用

```typescript
const output = JSON.parse(readFileSync('data/processed/prediction_agent_output.json', 'utf-8'));
// 包含 championPrediction, roundReachProbabilities, remainingKnownMatches, visualizationPayloads
```
