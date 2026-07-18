# Insight Agent Status

Updated: 2026-07-12

## Role

Insight Agent is downstream of Prediction Agent. It converts structured probabilities and match predictions into readable football insights, frontend cards, and a Markdown summary.

## Inputs

| File | Purpose |
| --- | --- |
| `data/processed/prediction_agent_output.json` | Prediction Agent output, probabilities, remaining matches, final paths |
| `data/processed/team_analysis.json` | 48-team feature analysis |
| `data/processed/worldcup_2026_dataset.json` | World Cup 2026 data package and quality flags |

## Outputs

| File | Purpose |
| --- | --- |
| `data/processed/insight_agent_output.json` | Structured insight result for frontend |
| `data/processed/insight_agent_summary.md` | Human-readable Markdown summary |

## LLM Configuration

Insight Agent reads LLM settings from environment variables only. API keys are never written to source code or output files.

```bash
OPENAI_API_KEY=...
OPENAI_BASE_URL=...
OPENAI_MODEL=...
```

Tested configuration:

- Provider mode: `anthropic_compatible`
- Model: `glm-4.5-air`
- Fallback mode: available when API key or LLM call is unavailable

## Guardrails

| Guardrail | Status |
| --- | --- |
| API key not written to code/output | PASS |
| Champion team ID locked from Prediction Agent | PASS |
| Champion probability locked from Prediction Agent | PASS |
| Final-path probabilities locked from Prediction Agent | PASS |
| Match IDs and match pairs locked from Prediction Agent | PASS |
| Unsupported player-name claims sanitized | PASS |
| Fallback template mode works | PASS |

## Verified LLM Run

Command pattern:

```bash
OPENAI_API_KEY=... OPENAI_BASE_URL=... OPENAI_MODEL=glm-4.5-air node --experimental-strip-types src/run-insight-agent.ts
```

Validation result:

```json
{
  "fallbackUsed": false,
  "model": "glm-4.5-air",
  "provider": "anthropic_compatible",
  "hasApiKeyLeak": false,
  "unsupportedPlayer": false,
  "championTeamLocked": true,
  "championProbabilityLocked": true,
  "matchInsightCount": 2,
  "finalPathCount": 4,
  "frontendCardCount": 4,
  "hasHeadline": true,
  "riskNotes": 7
}
```

## Current Insight Summary

Headline:

- World Cup semifinal preview: Argentina and France lead the title race

Champion insight:

- ARG champion probability: 38.4%

Semifinal insights:

- FRA vs ESP: France projected to advance, 58.7%
- ARG vs ENG: Argentina projected to advance, 68.5%

Final path insights:

- ARG_vs_FRA: 37.33%
- ARG_vs_ESP: 28.65%
- ENG_vs_FRA: 19.22%
- ENG_vs_ESP: 14.80%

Frontend cards:

- champion card
- semifinal match card
- final path card
- dark-horse/risk card

## Next Module

Visualization / Frontend can now read:

- `headline`
- `championInsight`
- `matchInsights`
- `finalPathInsights`
- `riskNotes`
- `frontendCards`
- `sourceFacts`
