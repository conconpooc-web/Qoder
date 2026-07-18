window.__WORLD_CUP_AGENT_DATA__ = {
  "prediction": {
    "metadata": {
      "generatedAt": "2026-07-13T08:45:33.205Z",
      "modelName": "PoissonMatchModel + MonteCarloTournament",
      "modelVersion": "prediction-agent-1.0",
      "mode": "current_known_knockout",
      "iterations": 10000,
      "seed": 20260712,
      "simulationScope": "current_known_knockout_remaining_matches",
      "bracketSource": "known_worldcup_matches",
      "bracketRuleVersion": "2026.1",
      "bracketRuleStatus": "current_knockout_extractable_full_pre_tournament_third_place_mapping_pending",
      "knownKnockoutMatchesUsed": 28,
      "inputs": [
        "data/processed/worldcup_2026_dataset.json",
        "data/processed/team_analysis.json",
        "data/rules/worldcup_2026_bracket_rules.json"
      ],
      "dataReadyForTeamAnalysis": true,
      "dataFreshForPrediction": true,
      "missingResultMatches": 0,
      "dataCurrentDate": "2026-07-13"
    },
    "championPrediction": {
      "championTeamId": "ARG",
      "championTeamName": "Argentina",
      "championProbability": 0.384,
      "confidence": 0.47,
      "explanation": "Argentina won the highest championship probability across 10000 simulations based on the current known knockout bracket."
    },
    "roundReachProbabilities": [
      {
        "teamId": "ARG",
        "teamName": "Argentina",
        "powerScore": 86.31,
        "semiFinal": 0,
        "final": 0.6598,
        "champion": 0.384
      },
      {
        "teamId": "FRA",
        "teamName": "France",
        "powerScore": 82.44,
        "semiFinal": 0,
        "final": 0.5655,
        "champion": 0.2858
      },
      {
        "teamId": "ESP",
        "teamName": "Spain",
        "powerScore": 77.58,
        "semiFinal": 0,
        "final": 0.4345,
        "champion": 0.1857
      },
      {
        "teamId": "ENG",
        "teamName": "England",
        "powerScore": 74.28,
        "semiFinal": 0,
        "final": 0.3402,
        "champion": 0.1445
      }
    ],
    "remainingKnownMatches": [
      {
        "matchId": "semiFinal_01",
        "stage": "semiFinal",
        "date": "",
        "homeTeamId": "FRA",
        "awayTeamId": "ESP",
        "expectedGoals": {
          "home": 1.69,
          "away": 1.44
        },
        "probabilities": {
          "homeWin": 0.4354,
          "draw": 0.2354,
          "awayWin": 0.3292,
          "homeAdvance": 0.5866,
          "awayAdvance": 0.4134
        },
        "mostLikelyScore": {
          "home": 1,
          "away": 1,
          "probability": 0.1065
        },
        "over25Probability": 0.6048,
        "bothTeamsToScoreProbability": 0.622,
        "predictedWinnerTeamId": "FRA",
        "confidence": 0.599,
        "reasoningFactors": [
          "FRA 进攻优势 18.6",
          "ESP 防守优势 9.4",
          "FRA 近期状态优势 8.0"
        ]
      },
      {
        "matchId": "semiFinal_02",
        "stage": "semiFinal",
        "date": "",
        "homeTeamId": "ARG",
        "awayTeamId": "ENG",
        "expectedGoals": {
          "home": 1.91,
          "away": 1.34
        },
        "probabilities": {
          "homeWin": 0.5071,
          "draw": 0.2228,
          "awayWin": 0.2701,
          "homeAdvance": 0.6853,
          "awayAdvance": 0.3147
        },
        "mostLikelyScore": {
          "home": 1,
          "away": 1,
          "probability": 0.0991
        },
        "over25Probability": 0.6314,
        "bothTeamsToScoreProbability": 0.6299,
        "predictedWinnerTeamId": "ARG",
        "confidence": 0.757,
        "reasoningFactors": [
          "ARG 综合实力优势 12.0",
          "ARG 进攻优势 25.6",
          "ARG 近期状态优势 19.0"
        ]
      }
    ],
    "likelyFinals": [
      {
        "pair": "ARG_vs_FRA",
        "probability": 0.3733
      },
      {
        "pair": "ARG_vs_ESP",
        "probability": 0.2865
      },
      {
        "pair": "ENG_vs_FRA",
        "probability": 0.1922
      },
      {
        "pair": "ENG_vs_ESP",
        "probability": 0.148
      }
    ],
    "futureMatchSkeleton": {
      "currentStage": "semiFinal",
      "semiFinals": [
        {
          "matchId": "semiFinal_01",
          "stage": "semiFinal",
          "status": "scheduled_or_projected",
          "homeTeamId": "FRA",
          "awayTeamId": "ESP",
          "predictedWinnerTeamId": "FRA",
          "homeAdvance": 0.5866,
          "awayAdvance": 0.4134
        },
        {
          "matchId": "semiFinal_02",
          "stage": "semiFinal",
          "status": "scheduled_or_projected",
          "homeTeamId": "ARG",
          "awayTeamId": "ENG",
          "predictedWinnerTeamId": "ARG",
          "homeAdvance": 0.6853,
          "awayAdvance": 0.3147
        }
      ],
      "final": {
        "stage": "final",
        "status": "awaiting_semifinal_winners",
        "dateWindow": "2026-07-19",
        "candidatePairs": [
          {
            "pair": "ARG_vs_FRA",
            "probability": 0.3733
          },
          {
            "pair": "ARG_vs_ESP",
            "probability": 0.2865
          },
          {
            "pair": "ENG_vs_FRA",
            "probability": 0.1922
          },
          {
            "pair": "ENG_vs_ESP",
            "probability": 0.148
          }
        ]
      },
      "thirdPlace": {
        "stage": "thirdPlace",
        "status": "awaiting_semifinal_losers",
        "dateWindow": "2026-07-18"
      }
    },
    "currentBracket": [
      {
        "stage": "roundOf32",
        "expectedMatchCount": 16,
        "dateFrom": "2026-06-28",
        "dateTo": "2026-07-03",
        "matches": [
          {
            "matchId": "roundOf32_01",
            "stage": "roundOf32",
            "date": "2026-06-28",
            "homeTeamId": "RSA",
            "awayTeamId": "CAN",
            "homeGoals": 0,
            "awayGoals": 1,
            "matchStatus": "completed",
            "winnerTeamId": "CAN",
            "source": "worldcup_matches"
          },
          {
            "matchId": "roundOf32_02",
            "stage": "roundOf32",
            "date": "2026-06-29",
            "homeTeamId": "BRA",
            "awayTeamId": "JPN",
            "homeGoals": 2,
            "awayGoals": 1,
            "matchStatus": "completed",
            "winnerTeamId": "BRA",
            "source": "worldcup_matches"
          },
          {
            "matchId": "roundOf32_03",
            "stage": "roundOf32",
            "date": "2026-06-29",
            "homeTeamId": "GER",
            "awayTeamId": "PAR",
            "homeGoals": 1,
            "awayGoals": 1,
            "matchStatus": "completed",
            "winnerTeamId": "PAR",
            "source": "worldcup_matches",
            "winnerSource": "inferred_from_later_round"
          },
          {
            "matchId": "roundOf32_04",
            "stage": "roundOf32",
            "date": "2026-06-29",
            "homeTeamId": "NED",
            "awayTeamId": "MAR",
            "homeGoals": 1,
            "awayGoals": 1,
            "matchStatus": "completed",
            "winnerTeamId": "MAR",
            "source": "worldcup_matches",
            "winnerSource": "inferred_from_later_round"
          },
          {
            "matchId": "roundOf32_05",
            "stage": "roundOf32",
            "date": "2026-06-30",
            "homeTeamId": "CIV",
            "awayTeamId": "NOR",
            "homeGoals": 1,
            "awayGoals": 2,
            "matchStatus": "completed",
            "winnerTeamId": "NOR",
            "source": "worldcup_matches"
          },
          {
            "matchId": "roundOf32_06",
            "stage": "roundOf32",
            "date": "2026-06-30",
            "homeTeamId": "FRA",
            "awayTeamId": "SWE",
            "homeGoals": 3,
            "awayGoals": 0,
            "matchStatus": "completed",
            "winnerTeamId": "FRA",
            "source": "worldcup_matches"
          },
          {
            "matchId": "roundOf32_07",
            "stage": "roundOf32",
            "date": "2026-06-30",
            "homeTeamId": "MEX",
            "awayTeamId": "ECU",
            "homeGoals": 2,
            "awayGoals": 0,
            "matchStatus": "completed",
            "winnerTeamId": "MEX",
            "source": "worldcup_matches"
          },
          {
            "matchId": "roundOf32_08",
            "stage": "roundOf32",
            "date": "2026-07-01",
            "homeTeamId": "BEL",
            "awayTeamId": "SEN",
            "homeGoals": 3,
            "awayGoals": 2,
            "matchStatus": "completed",
            "winnerTeamId": "BEL",
            "source": "worldcup_matches"
          },
          {
            "matchId": "roundOf32_09",
            "stage": "roundOf32",
            "date": "2026-07-01",
            "homeTeamId": "ENG",
            "awayTeamId": "COD",
            "homeGoals": 2,
            "awayGoals": 1,
            "matchStatus": "completed",
            "winnerTeamId": "ENG",
            "source": "worldcup_matches"
          },
          {
            "matchId": "roundOf32_10",
            "stage": "roundOf32",
            "date": "2026-07-01",
            "homeTeamId": "USA",
            "awayTeamId": "BIH",
            "homeGoals": 2,
            "awayGoals": 0,
            "matchStatus": "completed",
            "winnerTeamId": "USA",
            "source": "worldcup_matches"
          },
          {
            "matchId": "roundOf32_11",
            "stage": "roundOf32",
            "date": "2026-07-02",
            "homeTeamId": "ESP",
            "awayTeamId": "AUT",
            "homeGoals": 3,
            "awayGoals": 0,
            "matchStatus": "completed",
            "winnerTeamId": "ESP",
            "source": "worldcup_matches"
          },
          {
            "matchId": "roundOf32_12",
            "stage": "roundOf32",
            "date": "2026-07-02",
            "homeTeamId": "POR",
            "awayTeamId": "CRO",
            "homeGoals": 2,
            "awayGoals": 1,
            "matchStatus": "completed",
            "winnerTeamId": "POR",
            "source": "worldcup_matches"
          },
          {
            "matchId": "roundOf32_13",
            "stage": "roundOf32",
            "date": "2026-07-02",
            "homeTeamId": "SUI",
            "awayTeamId": "ALG",
            "homeGoals": 2,
            "awayGoals": 0,
            "matchStatus": "completed",
            "winnerTeamId": "SUI",
            "source": "worldcup_matches"
          },
          {
            "matchId": "roundOf32_14",
            "stage": "roundOf32",
            "date": "2026-07-03",
            "homeTeamId": "ARG",
            "awayTeamId": "CPV",
            "homeGoals": 3,
            "awayGoals": 2,
            "matchStatus": "completed",
            "winnerTeamId": "ARG",
            "source": "worldcup_matches"
          },
          {
            "matchId": "roundOf32_15",
            "stage": "roundOf32",
            "date": "2026-07-03",
            "homeTeamId": "AUS",
            "awayTeamId": "EGY",
            "homeGoals": 1,
            "awayGoals": 1,
            "matchStatus": "completed",
            "winnerTeamId": "EGY",
            "source": "worldcup_matches",
            "winnerSource": "inferred_from_later_round"
          },
          {
            "matchId": "roundOf32_16",
            "stage": "roundOf32",
            "date": "2026-07-03",
            "homeTeamId": "COL",
            "awayTeamId": "GHA",
            "homeGoals": 1,
            "awayGoals": 0,
            "matchStatus": "completed",
            "winnerTeamId": "COL",
            "source": "worldcup_matches"
          }
        ]
      },
      {
        "stage": "roundOf16",
        "expectedMatchCount": 8,
        "dateFrom": "2026-07-04",
        "dateTo": "2026-07-07",
        "matches": [
          {
            "matchId": "roundOf16_01",
            "stage": "roundOf16",
            "date": "2026-07-04",
            "homeTeamId": "CAN",
            "awayTeamId": "MAR",
            "homeGoals": 0,
            "awayGoals": 3,
            "matchStatus": "completed",
            "winnerTeamId": "MAR",
            "source": "worldcup_matches"
          },
          {
            "matchId": "roundOf16_02",
            "stage": "roundOf16",
            "date": "2026-07-04",
            "homeTeamId": "PAR",
            "awayTeamId": "FRA",
            "homeGoals": 0,
            "awayGoals": 1,
            "matchStatus": "completed",
            "winnerTeamId": "FRA",
            "source": "worldcup_matches"
          },
          {
            "matchId": "roundOf16_03",
            "stage": "roundOf16",
            "date": "2026-07-05",
            "homeTeamId": "BRA",
            "awayTeamId": "NOR",
            "homeGoals": 1,
            "awayGoals": 2,
            "matchStatus": "completed",
            "winnerTeamId": "NOR",
            "source": "worldcup_matches"
          },
          {
            "matchId": "roundOf16_04",
            "stage": "roundOf16",
            "date": "2026-07-05",
            "homeTeamId": "MEX",
            "awayTeamId": "ENG",
            "homeGoals": 2,
            "awayGoals": 3,
            "matchStatus": "completed",
            "winnerTeamId": "ENG",
            "source": "worldcup_matches"
          },
          {
            "matchId": "roundOf16_05",
            "stage": "roundOf16",
            "date": "2026-07-06",
            "homeTeamId": "POR",
            "awayTeamId": "ESP",
            "homeGoals": 0,
            "awayGoals": 1,
            "matchStatus": "completed",
            "winnerTeamId": "ESP",
            "source": "worldcup_matches"
          },
          {
            "matchId": "roundOf16_06",
            "stage": "roundOf16",
            "date": "2026-07-06",
            "homeTeamId": "USA",
            "awayTeamId": "BEL",
            "homeGoals": 1,
            "awayGoals": 4,
            "matchStatus": "completed",
            "winnerTeamId": "BEL",
            "source": "worldcup_matches"
          },
          {
            "matchId": "roundOf16_07",
            "stage": "roundOf16",
            "date": "2026-07-07",
            "homeTeamId": "ARG",
            "awayTeamId": "EGY",
            "homeGoals": 3,
            "awayGoals": 2,
            "matchStatus": "completed",
            "winnerTeamId": "ARG",
            "source": "worldcup_matches"
          },
          {
            "matchId": "roundOf16_08",
            "stage": "roundOf16",
            "date": "2026-07-07",
            "homeTeamId": "SUI",
            "awayTeamId": "COL",
            "homeGoals": 0,
            "awayGoals": 0,
            "matchStatus": "completed",
            "winnerTeamId": "SUI",
            "source": "worldcup_matches",
            "winnerSource": "inferred_from_later_round"
          }
        ]
      },
      {
        "stage": "quarterFinal",
        "expectedMatchCount": 4,
        "dateFrom": "2026-07-09",
        "dateTo": "2026-07-11",
        "matches": [
          {
            "matchId": "quarterFinal_01",
            "stage": "quarterFinal",
            "date": "2026-07-09",
            "homeTeamId": "FRA",
            "awayTeamId": "MAR",
            "homeGoals": 2,
            "awayGoals": 0,
            "matchStatus": "completed",
            "winnerTeamId": "FRA",
            "source": "worldcup_matches"
          },
          {
            "matchId": "quarterFinal_02",
            "stage": "quarterFinal",
            "date": "2026-07-10",
            "homeTeamId": "ESP",
            "awayTeamId": "BEL",
            "homeGoals": 2,
            "awayGoals": 1,
            "matchStatus": "completed",
            "winnerTeamId": "ESP",
            "source": "worldcup_matches"
          },
          {
            "matchId": "quarterFinal_03",
            "stage": "quarterFinal",
            "date": "2026-07-11",
            "homeTeamId": "ARG",
            "awayTeamId": "SUI",
            "homeGoals": 3,
            "awayGoals": 1,
            "matchStatus": "completed",
            "winnerTeamId": "ARG",
            "source": "worldcup_matches"
          },
          {
            "matchId": "quarterFinal_04",
            "stage": "quarterFinal",
            "date": "2026-07-11",
            "homeTeamId": "NOR",
            "awayTeamId": "ENG",
            "homeGoals": 1,
            "awayGoals": 2,
            "matchStatus": "completed",
            "winnerTeamId": "ENG",
            "source": "worldcup_matches"
          }
        ]
      },
      {
        "stage": "semiFinal",
        "expectedMatchCount": 2,
        "dateFrom": "2026-07-14",
        "dateTo": "2026-07-15",
        "matches": []
      },
      {
        "stage": "thirdPlace",
        "expectedMatchCount": 1,
        "dateFrom": "2026-07-18",
        "dateTo": "2026-07-18",
        "matches": []
      },
      {
        "stage": "final",
        "expectedMatchCount": 1,
        "dateFrom": "2026-07-19",
        "dateTo": "2026-07-19",
        "matches": []
      }
    ],
    "currentStage": "semiFinal",
    "visualizationPayloads": {
      "championBarChart": [
        {
          "teamId": "ARG",
          "label": "Argentina",
          "value": 0.384
        },
        {
          "teamId": "FRA",
          "label": "France",
          "value": 0.2858
        },
        {
          "teamId": "ESP",
          "label": "Spain",
          "value": 0.1857
        },
        {
          "teamId": "ENG",
          "label": "England",
          "value": 0.1445
        }
      ],
      "remainingMatchCards": [
        {
          "matchId": "semiFinal_01",
          "stage": "semiFinal",
          "date": "",
          "homeTeamId": "FRA",
          "awayTeamId": "ESP",
          "expectedGoals": {
            "home": 1.69,
            "away": 1.44
          },
          "probabilities": {
            "homeWin": 0.4354,
            "draw": 0.2354,
            "awayWin": 0.3292,
            "homeAdvance": 0.5866,
            "awayAdvance": 0.4134
          },
          "mostLikelyScore": {
            "home": 1,
            "away": 1,
            "probability": 0.1065
          },
          "over25Probability": 0.6048,
          "bothTeamsToScoreProbability": 0.622,
          "predictedWinnerTeamId": "FRA",
          "confidence": 0.599,
          "reasoningFactors": [
            "FRA 进攻优势 18.6",
            "ESP 防守优势 9.4",
            "FRA 近期状态优势 8.0"
          ]
        },
        {
          "matchId": "semiFinal_02",
          "stage": "semiFinal",
          "date": "",
          "homeTeamId": "ARG",
          "awayTeamId": "ENG",
          "expectedGoals": {
            "home": 1.91,
            "away": 1.34
          },
          "probabilities": {
            "homeWin": 0.5071,
            "draw": 0.2228,
            "awayWin": 0.2701,
            "homeAdvance": 0.6853,
            "awayAdvance": 0.3147
          },
          "mostLikelyScore": {
            "home": 1,
            "away": 1,
            "probability": 0.0991
          },
          "over25Probability": 0.6314,
          "bothTeamsToScoreProbability": 0.6299,
          "predictedWinnerTeamId": "ARG",
          "confidence": 0.757,
          "reasoningFactors": [
            "ARG 综合实力优势 12.0",
            "ARG 进攻优势 25.6",
            "ARG 近期状态优势 19.0"
          ]
        }
      ],
      "currentBracketTree": [
        {
          "stage": "roundOf32",
          "expectedMatchCount": 16,
          "dateFrom": "2026-06-28",
          "dateTo": "2026-07-03",
          "matches": [
            {
              "matchId": "roundOf32_01",
              "stage": "roundOf32",
              "date": "2026-06-28",
              "homeTeamId": "RSA",
              "awayTeamId": "CAN",
              "homeGoals": 0,
              "awayGoals": 1,
              "matchStatus": "completed",
              "winnerTeamId": "CAN",
              "source": "worldcup_matches"
            },
            {
              "matchId": "roundOf32_02",
              "stage": "roundOf32",
              "date": "2026-06-29",
              "homeTeamId": "BRA",
              "awayTeamId": "JPN",
              "homeGoals": 2,
              "awayGoals": 1,
              "matchStatus": "completed",
              "winnerTeamId": "BRA",
              "source": "worldcup_matches"
            },
            {
              "matchId": "roundOf32_03",
              "stage": "roundOf32",
              "date": "2026-06-29",
              "homeTeamId": "GER",
              "awayTeamId": "PAR",
              "homeGoals": 1,
              "awayGoals": 1,
              "matchStatus": "completed",
              "winnerTeamId": "PAR",
              "source": "worldcup_matches",
              "winnerSource": "inferred_from_later_round"
            },
            {
              "matchId": "roundOf32_04",
              "stage": "roundOf32",
              "date": "2026-06-29",
              "homeTeamId": "NED",
              "awayTeamId": "MAR",
              "homeGoals": 1,
              "awayGoals": 1,
              "matchStatus": "completed",
              "winnerTeamId": "MAR",
              "source": "worldcup_matches",
              "winnerSource": "inferred_from_later_round"
            },
            {
              "matchId": "roundOf32_05",
              "stage": "roundOf32",
              "date": "2026-06-30",
              "homeTeamId": "CIV",
              "awayTeamId": "NOR",
              "homeGoals": 1,
              "awayGoals": 2,
              "matchStatus": "completed",
              "winnerTeamId": "NOR",
              "source": "worldcup_matches"
            },
            {
              "matchId": "roundOf32_06",
              "stage": "roundOf32",
              "date": "2026-06-30",
              "homeTeamId": "FRA",
              "awayTeamId": "SWE",
              "homeGoals": 3,
              "awayGoals": 0,
              "matchStatus": "completed",
              "winnerTeamId": "FRA",
              "source": "worldcup_matches"
            },
            {
              "matchId": "roundOf32_07",
              "stage": "roundOf32",
              "date": "2026-06-30",
              "homeTeamId": "MEX",
              "awayTeamId": "ECU",
              "homeGoals": 2,
              "awayGoals": 0,
              "matchStatus": "completed",
              "winnerTeamId": "MEX",
              "source": "worldcup_matches"
            },
            {
              "matchId": "roundOf32_08",
              "stage": "roundOf32",
              "date": "2026-07-01",
              "homeTeamId": "BEL",
              "awayTeamId": "SEN",
              "homeGoals": 3,
              "awayGoals": 2,
              "matchStatus": "completed",
              "winnerTeamId": "BEL",
              "source": "worldcup_matches"
            },
            {
              "matchId": "roundOf32_09",
              "stage": "roundOf32",
              "date": "2026-07-01",
              "homeTeamId": "ENG",
              "awayTeamId": "COD",
              "homeGoals": 2,
              "awayGoals": 1,
              "matchStatus": "completed",
              "winnerTeamId": "ENG",
              "source": "worldcup_matches"
            },
            {
              "matchId": "roundOf32_10",
              "stage": "roundOf32",
              "date": "2026-07-01",
              "homeTeamId": "USA",
              "awayTeamId": "BIH",
              "homeGoals": 2,
              "awayGoals": 0,
              "matchStatus": "completed",
              "winnerTeamId": "USA",
              "source": "worldcup_matches"
            },
            {
              "matchId": "roundOf32_11",
              "stage": "roundOf32",
              "date": "2026-07-02",
              "homeTeamId": "ESP",
              "awayTeamId": "AUT",
              "homeGoals": 3,
              "awayGoals": 0,
              "matchStatus": "completed",
              "winnerTeamId": "ESP",
              "source": "worldcup_matches"
            },
            {
              "matchId": "roundOf32_12",
              "stage": "roundOf32",
              "date": "2026-07-02",
              "homeTeamId": "POR",
              "awayTeamId": "CRO",
              "homeGoals": 2,
              "awayGoals": 1,
              "matchStatus": "completed",
              "winnerTeamId": "POR",
              "source": "worldcup_matches"
            },
            {
              "matchId": "roundOf32_13",
              "stage": "roundOf32",
              "date": "2026-07-02",
              "homeTeamId": "SUI",
              "awayTeamId": "ALG",
              "homeGoals": 2,
              "awayGoals": 0,
              "matchStatus": "completed",
              "winnerTeamId": "SUI",
              "source": "worldcup_matches"
            },
            {
              "matchId": "roundOf32_14",
              "stage": "roundOf32",
              "date": "2026-07-03",
              "homeTeamId": "ARG",
              "awayTeamId": "CPV",
              "homeGoals": 3,
              "awayGoals": 2,
              "matchStatus": "completed",
              "winnerTeamId": "ARG",
              "source": "worldcup_matches"
            },
            {
              "matchId": "roundOf32_15",
              "stage": "roundOf32",
              "date": "2026-07-03",
              "homeTeamId": "AUS",
              "awayTeamId": "EGY",
              "homeGoals": 1,
              "awayGoals": 1,
              "matchStatus": "completed",
              "winnerTeamId": "EGY",
              "source": "worldcup_matches",
              "winnerSource": "inferred_from_later_round"
            },
            {
              "matchId": "roundOf32_16",
              "stage": "roundOf32",
              "date": "2026-07-03",
              "homeTeamId": "COL",
              "awayTeamId": "GHA",
              "homeGoals": 1,
              "awayGoals": 0,
              "matchStatus": "completed",
              "winnerTeamId": "COL",
              "source": "worldcup_matches"
            }
          ]
        },
        {
          "stage": "roundOf16",
          "expectedMatchCount": 8,
          "dateFrom": "2026-07-04",
          "dateTo": "2026-07-07",
          "matches": [
            {
              "matchId": "roundOf16_01",
              "stage": "roundOf16",
              "date": "2026-07-04",
              "homeTeamId": "CAN",
              "awayTeamId": "MAR",
              "homeGoals": 0,
              "awayGoals": 3,
              "matchStatus": "completed",
              "winnerTeamId": "MAR",
              "source": "worldcup_matches"
            },
            {
              "matchId": "roundOf16_02",
              "stage": "roundOf16",
              "date": "2026-07-04",
              "homeTeamId": "PAR",
              "awayTeamId": "FRA",
              "homeGoals": 0,
              "awayGoals": 1,
              "matchStatus": "completed",
              "winnerTeamId": "FRA",
              "source": "worldcup_matches"
            },
            {
              "matchId": "roundOf16_03",
              "stage": "roundOf16",
              "date": "2026-07-05",
              "homeTeamId": "BRA",
              "awayTeamId": "NOR",
              "homeGoals": 1,
              "awayGoals": 2,
              "matchStatus": "completed",
              "winnerTeamId": "NOR",
              "source": "worldcup_matches"
            },
            {
              "matchId": "roundOf16_04",
              "stage": "roundOf16",
              "date": "2026-07-05",
              "homeTeamId": "MEX",
              "awayTeamId": "ENG",
              "homeGoals": 2,
              "awayGoals": 3,
              "matchStatus": "completed",
              "winnerTeamId": "ENG",
              "source": "worldcup_matches"
            },
            {
              "matchId": "roundOf16_05",
              "stage": "roundOf16",
              "date": "2026-07-06",
              "homeTeamId": "POR",
              "awayTeamId": "ESP",
              "homeGoals": 0,
              "awayGoals": 1,
              "matchStatus": "completed",
              "winnerTeamId": "ESP",
              "source": "worldcup_matches"
            },
            {
              "matchId": "roundOf16_06",
              "stage": "roundOf16",
              "date": "2026-07-06",
              "homeTeamId": "USA",
              "awayTeamId": "BEL",
              "homeGoals": 1,
              "awayGoals": 4,
              "matchStatus": "completed",
              "winnerTeamId": "BEL",
              "source": "worldcup_matches"
            },
            {
              "matchId": "roundOf16_07",
              "stage": "roundOf16",
              "date": "2026-07-07",
              "homeTeamId": "ARG",
              "awayTeamId": "EGY",
              "homeGoals": 3,
              "awayGoals": 2,
              "matchStatus": "completed",
              "winnerTeamId": "ARG",
              "source": "worldcup_matches"
            },
            {
              "matchId": "roundOf16_08",
              "stage": "roundOf16",
              "date": "2026-07-07",
              "homeTeamId": "SUI",
              "awayTeamId": "COL",
              "homeGoals": 0,
              "awayGoals": 0,
              "matchStatus": "completed",
              "winnerTeamId": "SUI",
              "source": "worldcup_matches",
              "winnerSource": "inferred_from_later_round"
            }
          ]
        },
        {
          "stage": "quarterFinal",
          "expectedMatchCount": 4,
          "dateFrom": "2026-07-09",
          "dateTo": "2026-07-11",
          "matches": [
            {
              "matchId": "quarterFinal_01",
              "stage": "quarterFinal",
              "date": "2026-07-09",
              "homeTeamId": "FRA",
              "awayTeamId": "MAR",
              "homeGoals": 2,
              "awayGoals": 0,
              "matchStatus": "completed",
              "winnerTeamId": "FRA",
              "source": "worldcup_matches"
            },
            {
              "matchId": "quarterFinal_02",
              "stage": "quarterFinal",
              "date": "2026-07-10",
              "homeTeamId": "ESP",
              "awayTeamId": "BEL",
              "homeGoals": 2,
              "awayGoals": 1,
              "matchStatus": "completed",
              "winnerTeamId": "ESP",
              "source": "worldcup_matches"
            },
            {
              "matchId": "quarterFinal_03",
              "stage": "quarterFinal",
              "date": "2026-07-11",
              "homeTeamId": "ARG",
              "awayTeamId": "SUI",
              "homeGoals": 3,
              "awayGoals": 1,
              "matchStatus": "completed",
              "winnerTeamId": "ARG",
              "source": "worldcup_matches"
            },
            {
              "matchId": "quarterFinal_04",
              "stage": "quarterFinal",
              "date": "2026-07-11",
              "homeTeamId": "NOR",
              "awayTeamId": "ENG",
              "homeGoals": 1,
              "awayGoals": 2,
              "matchStatus": "completed",
              "winnerTeamId": "ENG",
              "source": "worldcup_matches"
            }
          ]
        },
        {
          "stage": "semiFinal",
          "expectedMatchCount": 2,
          "dateFrom": "2026-07-14",
          "dateTo": "2026-07-15",
          "matches": []
        },
        {
          "stage": "thirdPlace",
          "expectedMatchCount": 1,
          "dateFrom": "2026-07-18",
          "dateTo": "2026-07-18",
          "matches": []
        },
        {
          "stage": "final",
          "expectedMatchCount": 1,
          "dateFrom": "2026-07-19",
          "dateTo": "2026-07-19",
          "matches": []
        }
      ],
      "likelyFinals": [
        {
          "pair": "ARG_vs_FRA",
          "probability": 0.3733
        },
        {
          "pair": "ARG_vs_ESP",
          "probability": 0.2865
        },
        {
          "pair": "ENG_vs_FRA",
          "probability": 0.1922
        },
        {
          "pair": "ENG_vs_ESP",
          "probability": 0.148
        }
      ],
      "futureMatchSkeleton": {
        "currentStage": "semiFinal",
        "semiFinals": [
          {
            "matchId": "semiFinal_01",
            "stage": "semiFinal",
            "status": "scheduled_or_projected",
            "homeTeamId": "FRA",
            "awayTeamId": "ESP",
            "predictedWinnerTeamId": "FRA",
            "homeAdvance": 0.5866,
            "awayAdvance": 0.4134
          },
          {
            "matchId": "semiFinal_02",
            "stage": "semiFinal",
            "status": "scheduled_or_projected",
            "homeTeamId": "ARG",
            "awayTeamId": "ENG",
            "predictedWinnerTeamId": "ARG",
            "homeAdvance": 0.6853,
            "awayAdvance": 0.3147
          }
        ],
        "final": {
          "stage": "final",
          "status": "awaiting_semifinal_winners",
          "dateWindow": "2026-07-19",
          "candidatePairs": [
            {
              "pair": "ARG_vs_FRA",
              "probability": 0.3733
            },
            {
              "pair": "ARG_vs_ESP",
              "probability": 0.2865
            },
            {
              "pair": "ENG_vs_FRA",
              "probability": 0.1922
            },
            {
              "pair": "ENG_vs_ESP",
              "probability": 0.148
            }
          ]
        },
        "thirdPlace": {
          "stage": "thirdPlace",
          "status": "awaiting_semifinal_losers",
          "dateWindow": "2026-07-18"
        }
      }
    },
    "dataWarnings": {
      "sourceWarnings": [],
      "modelWarnings": [
        "Current bracket is extracted from known knockout matches; future semifinal/final paths depend on remaining results.",
        "Ranking data is manually maintained; keep source and confidence labels visible in UI."
      ]
    }
  },
  "fullPrediction": {
    "metadata": {
      "generatedAt": "2026-07-13T08:41:07.542Z",
      "modelName": "PoissonMatchModel + MonteCarloTournamentPrototype",
      "modelVersion": "prototype-0.1",
      "iterations": 10000,
      "seed": 20260712,
      "simulationScope": "full_tournament_from_group_stage",
      "inputs": [
        "data/processed/worldcup_2026_dataset.json",
        "data/processed/team_analysis.json"
      ],
      "assumptions": [
        "使用 Data Agent 的 48 队、12 组和排名数据；使用 Team Analysis Agent 的 15 个球队特征。",
        "小组赛允许平局；淘汰赛平局用晋级概率模拟加时/点球。",
        "赛程树采用简化强弱配对生成，后续正式版可替换为官方 bracket。",
        "已完赛 2026 比赛只通过 Team Analysis 特征间接影响预测，不在本轮 full tournament simulation 中锁定真实赛果。"
      ]
    },
    "championPrediction": {
      "championTeamId": "ARG",
      "championTeamName": "Argentina",
      "championProbability": 0.1761,
      "confidence": 0.469,
      "explanation": "Argentina 在 10000 次模拟中夺冠概率最高，主要来自综合实力、近期状态和淘汰赛稳定性。"
    },
    "topContenders": [
      {
        "teamId": "ARG",
        "teamName": "Argentina",
        "powerScore": 86.31,
        "roundOf32": 0.9725,
        "roundOf16": 0.7986,
        "quarterFinal": 0.552,
        "semiFinal": 0.385,
        "final": 0.2637,
        "champion": 0.1761
      },
      {
        "teamId": "FRA",
        "teamName": "France",
        "powerScore": 82.44,
        "roundOf32": 0.9616,
        "roundOf16": 0.7562,
        "quarterFinal": 0.4865,
        "semiFinal": 0.3258,
        "final": 0.2095,
        "champion": 0.1314
      },
      {
        "teamId": "GER",
        "teamName": "Germany",
        "powerScore": 76.52,
        "roundOf32": 0.9541,
        "roundOf16": 0.7398,
        "quarterFinal": 0.4668,
        "semiFinal": 0.2951,
        "final": 0.1806,
        "champion": 0.1105
      },
      {
        "teamId": "ESP",
        "teamName": "Spain",
        "powerScore": 77.58,
        "roundOf32": 0.9468,
        "roundOf16": 0.6873,
        "quarterFinal": 0.3981,
        "semiFinal": 0.2347,
        "final": 0.1318,
        "champion": 0.0697
      },
      {
        "teamId": "BRA",
        "teamName": "Brazil",
        "powerScore": 74.68,
        "roundOf32": 0.9191,
        "roundOf16": 0.6388,
        "quarterFinal": 0.3615,
        "semiFinal": 0.202,
        "final": 0.1094,
        "champion": 0.0579
      },
      {
        "teamId": "POR",
        "teamName": "Portugal",
        "powerScore": 72.67,
        "roundOf32": 0.9261,
        "roundOf16": 0.6334,
        "quarterFinal": 0.3702,
        "semiFinal": 0.2087,
        "final": 0.1098,
        "champion": 0.054
      },
      {
        "teamId": "BEL",
        "teamName": "Belgium",
        "powerScore": 73.94,
        "roundOf32": 0.9362,
        "roundOf16": 0.6499,
        "quarterFinal": 0.3663,
        "semiFinal": 0.1997,
        "final": 0.1054,
        "champion": 0.0534
      },
      {
        "teamId": "ENG",
        "teamName": "England",
        "powerScore": 74.28,
        "roundOf32": 0.9392,
        "roundOf16": 0.6383,
        "quarterFinal": 0.3499,
        "semiFinal": 0.1886,
        "final": 0.0995,
        "champion": 0.0494
      },
      {
        "teamId": "NED",
        "teamName": "Netherlands",
        "powerScore": 71.29,
        "roundOf32": 0.9213,
        "roundOf16": 0.6206,
        "quarterFinal": 0.3458,
        "semiFinal": 0.1934,
        "final": 0.1046,
        "champion": 0.0491
      },
      {
        "teamId": "MEX",
        "teamName": "Mexico",
        "powerScore": 66.54,
        "roundOf32": 0.8799,
        "roundOf16": 0.5606,
        "quarterFinal": 0.3064,
        "semiFinal": 0.1632,
        "final": 0.0818,
        "champion": 0.0364
      },
      {
        "teamId": "MAR",
        "teamName": "Morocco",
        "powerScore": 62.49,
        "roundOf32": 0.8648,
        "roundOf16": 0.5312,
        "quarterFinal": 0.2896,
        "semiFinal": 0.1499,
        "final": 0.0719,
        "champion": 0.0303
      },
      {
        "teamId": "JPN",
        "teamName": "Japan",
        "powerScore": 62.42,
        "roundOf32": 0.878,
        "roundOf16": 0.5148,
        "quarterFinal": 0.268,
        "semiFinal": 0.1324,
        "final": 0.0569,
        "champion": 0.0245
      }
    ],
    "roundReachProbabilities": [
      {
        "teamId": "ARG",
        "teamName": "Argentina",
        "powerScore": 86.31,
        "roundOf32": 0.9725,
        "roundOf16": 0.7986,
        "quarterFinal": 0.552,
        "semiFinal": 0.385,
        "final": 0.2637,
        "champion": 0.1761
      },
      {
        "teamId": "FRA",
        "teamName": "France",
        "powerScore": 82.44,
        "roundOf32": 0.9616,
        "roundOf16": 0.7562,
        "quarterFinal": 0.4865,
        "semiFinal": 0.3258,
        "final": 0.2095,
        "champion": 0.1314
      },
      {
        "teamId": "GER",
        "teamName": "Germany",
        "powerScore": 76.52,
        "roundOf32": 0.9541,
        "roundOf16": 0.7398,
        "quarterFinal": 0.4668,
        "semiFinal": 0.2951,
        "final": 0.1806,
        "champion": 0.1105
      },
      {
        "teamId": "ESP",
        "teamName": "Spain",
        "powerScore": 77.58,
        "roundOf32": 0.9468,
        "roundOf16": 0.6873,
        "quarterFinal": 0.3981,
        "semiFinal": 0.2347,
        "final": 0.1318,
        "champion": 0.0697
      },
      {
        "teamId": "BRA",
        "teamName": "Brazil",
        "powerScore": 74.68,
        "roundOf32": 0.9191,
        "roundOf16": 0.6388,
        "quarterFinal": 0.3615,
        "semiFinal": 0.202,
        "final": 0.1094,
        "champion": 0.0579
      },
      {
        "teamId": "POR",
        "teamName": "Portugal",
        "powerScore": 72.67,
        "roundOf32": 0.9261,
        "roundOf16": 0.6334,
        "quarterFinal": 0.3702,
        "semiFinal": 0.2087,
        "final": 0.1098,
        "champion": 0.054
      },
      {
        "teamId": "BEL",
        "teamName": "Belgium",
        "powerScore": 73.94,
        "roundOf32": 0.9362,
        "roundOf16": 0.6499,
        "quarterFinal": 0.3663,
        "semiFinal": 0.1997,
        "final": 0.1054,
        "champion": 0.0534
      },
      {
        "teamId": "ENG",
        "teamName": "England",
        "powerScore": 74.28,
        "roundOf32": 0.9392,
        "roundOf16": 0.6383,
        "quarterFinal": 0.3499,
        "semiFinal": 0.1886,
        "final": 0.0995,
        "champion": 0.0494
      },
      {
        "teamId": "NED",
        "teamName": "Netherlands",
        "powerScore": 71.29,
        "roundOf32": 0.9213,
        "roundOf16": 0.6206,
        "quarterFinal": 0.3458,
        "semiFinal": 0.1934,
        "final": 0.1046,
        "champion": 0.0491
      },
      {
        "teamId": "MEX",
        "teamName": "Mexico",
        "powerScore": 66.54,
        "roundOf32": 0.8799,
        "roundOf16": 0.5606,
        "quarterFinal": 0.3064,
        "semiFinal": 0.1632,
        "final": 0.0818,
        "champion": 0.0364
      },
      {
        "teamId": "MAR",
        "teamName": "Morocco",
        "powerScore": 62.49,
        "roundOf32": 0.8648,
        "roundOf16": 0.5312,
        "quarterFinal": 0.2896,
        "semiFinal": 0.1499,
        "final": 0.0719,
        "champion": 0.0303
      },
      {
        "teamId": "JPN",
        "teamName": "Japan",
        "powerScore": 62.42,
        "roundOf32": 0.878,
        "roundOf16": 0.5148,
        "quarterFinal": 0.268,
        "semiFinal": 0.1324,
        "final": 0.0569,
        "champion": 0.0245
      },
      {
        "teamId": "COL",
        "teamName": "Colombia",
        "powerScore": 65.16,
        "roundOf32": 0.8508,
        "roundOf16": 0.4864,
        "quarterFinal": 0.2484,
        "semiFinal": 0.1125,
        "final": 0.0465,
        "champion": 0.017
      },
      {
        "teamId": "NOR",
        "teamName": "Norway",
        "powerScore": 53.82,
        "roundOf32": 0.8152,
        "roundOf16": 0.4409,
        "quarterFinal": 0.2212,
        "semiFinal": 0.1042,
        "final": 0.0448,
        "champion": 0.0168
      },
      {
        "teamId": "CIV",
        "teamName": "Ivory Coast",
        "powerScore": 53.49,
        "roundOf32": 0.8025,
        "roundOf16": 0.4341,
        "quarterFinal": 0.2151,
        "semiFinal": 0.0963,
        "final": 0.0418,
        "champion": 0.0167
      },
      {
        "teamId": "TUR",
        "teamName": "Turkey",
        "powerScore": 55.4,
        "roundOf32": 0.8177,
        "roundOf16": 0.4531,
        "quarterFinal": 0.2215,
        "semiFinal": 0.1014,
        "final": 0.0428,
        "champion": 0.016
      },
      {
        "teamId": "SUI",
        "teamName": "Switzerland",
        "powerScore": 54.23,
        "roundOf32": 0.8748,
        "roundOf16": 0.4698,
        "quarterFinal": 0.2339,
        "semiFinal": 0.1085,
        "final": 0.0433,
        "champion": 0.0139
      },
      {
        "teamId": "CRO",
        "teamName": "Croatia",
        "powerScore": 58.29,
        "roundOf32": 0.8234,
        "roundOf16": 0.3987,
        "quarterFinal": 0.1823,
        "semiFinal": 0.0757,
        "final": 0.0266,
        "champion": 0.0082
      },
      {
        "teamId": "USA",
        "teamName": "United States",
        "powerScore": 56.44,
        "roundOf32": 0.7375,
        "roundOf16": 0.3425,
        "quarterFinal": 0.1517,
        "semiFinal": 0.0626,
        "final": 0.0226,
        "champion": 0.0078
      },
      {
        "teamId": "IRN",
        "teamName": "Iran",
        "powerScore": 54.99,
        "roundOf32": 0.7585,
        "roundOf16": 0.3447,
        "quarterFinal": 0.1559,
        "semiFinal": 0.0594,
        "final": 0.0229,
        "champion": 0.0078
      },
      {
        "teamId": "CAN",
        "teamName": "Canada",
        "powerScore": 46.86,
        "roundOf32": 0.82,
        "roundOf16": 0.3839,
        "quarterFinal": 0.1681,
        "semiFinal": 0.0637,
        "final": 0.0227,
        "champion": 0.0077
      },
      {
        "teamId": "SEN",
        "teamName": "Senegal",
        "powerScore": 54.53,
        "roundOf32": 0.6996,
        "roundOf16": 0.3042,
        "quarterFinal": 0.1361,
        "semiFinal": 0.051,
        "final": 0.0176,
        "champion": 0.0058
      },
      {
        "teamId": "AUT",
        "teamName": "Austria",
        "powerScore": 52.04,
        "roundOf32": 0.7026,
        "roundOf16": 0.3001,
        "quarterFinal": 0.129,
        "semiFinal": 0.0479,
        "final": 0.0177,
        "champion": 0.0053
      },
      {
        "teamId": "EGY",
        "teamName": "Egypt",
        "powerScore": 46.86,
        "roundOf32": 0.7219,
        "roundOf16": 0.2992,
        "quarterFinal": 0.1252,
        "semiFinal": 0.0459,
        "final": 0.0148,
        "champion": 0.0048
      },
      {
        "teamId": "ALG",
        "teamName": "Algeria",
        "powerScore": 47.57,
        "roundOf32": 0.6869,
        "roundOf16": 0.2923,
        "quarterFinal": 0.1263,
        "semiFinal": 0.0486,
        "final": 0.0158,
        "champion": 0.0046
      },
      {
        "teamId": "ECU",
        "teamName": "Ecuador",
        "powerScore": 51.62,
        "roundOf32": 0.6609,
        "roundOf16": 0.2731,
        "quarterFinal": 0.1134,
        "semiFinal": 0.0387,
        "final": 0.0125,
        "champion": 0.0045
      },
      {
        "teamId": "KOR",
        "teamName": "South Korea",
        "powerScore": 52.17,
        "roundOf32": 0.6626,
        "roundOf16": 0.2659,
        "quarterFinal": 0.1087,
        "semiFinal": 0.0386,
        "final": 0.0113,
        "champion": 0.0033
      },
      {
        "teamId": "CZE",
        "teamName": "Czech Republic",
        "powerScore": 47.61,
        "roundOf32": 0.6447,
        "roundOf16": 0.2568,
        "quarterFinal": 0.1019,
        "semiFinal": 0.0342,
        "final": 0.0103,
        "champion": 0.0026
      },
      {
        "teamId": "SCO",
        "teamName": "Scotland",
        "powerScore": 46.68,
        "roundOf32": 0.6301,
        "roundOf16": 0.249,
        "quarterFinal": 0.0999,
        "semiFinal": 0.0355,
        "final": 0.0109,
        "champion": 0.0023
      },
      {
        "teamId": "URU",
        "teamName": "Uruguay",
        "powerScore": 53.78,
        "roundOf32": 0.675,
        "roundOf16": 0.2438,
        "quarterFinal": 0.0863,
        "semiFinal": 0.0281,
        "final": 0.008,
        "champion": 0.0021
      },
      {
        "teamId": "PAR",
        "teamName": "Paraguay",
        "powerScore": 41.11,
        "roundOf32": 0.5927,
        "roundOf16": 0.2176,
        "quarterFinal": 0.0807,
        "semiFinal": 0.0251,
        "final": 0.0066,
        "champion": 0.0019
      },
      {
        "teamId": "BIH",
        "teamName": "Bosnia and Herzegovina",
        "powerScore": 38.12,
        "roundOf32": 0.6989,
        "roundOf16": 0.2433,
        "quarterFinal": 0.0891,
        "semiFinal": 0.0267,
        "final": 0.0077,
        "champion": 0.0019
      },
      {
        "teamId": "AUS",
        "teamName": "Australia",
        "powerScore": 46.53,
        "roundOf32": 0.5726,
        "roundOf16": 0.2041,
        "quarterFinal": 0.0772,
        "semiFinal": 0.023,
        "final": 0.0062,
        "champion": 0.0016
      },
      {
        "teamId": "SWE",
        "teamName": "Sweden",
        "powerScore": 38.38,
        "roundOf32": 0.6284,
        "roundOf16": 0.2117,
        "quarterFinal": 0.0768,
        "semiFinal": 0.0247,
        "final": 0.0069,
        "champion": 0.0016
      },
      {
        "teamId": "COD",
        "teamName": "DR Congo",
        "powerScore": 35.34,
        "roundOf32": 0.5812,
        "roundOf16": 0.1806,
        "quarterFinal": 0.0594,
        "semiFinal": 0.017,
        "final": 0.005,
        "champion": 0.0014
      },
      {
        "teamId": "RSA",
        "teamName": "South Africa",
        "powerScore": 30.92,
        "roundOf32": 0.5114,
        "roundOf16": 0.1541,
        "quarterFinal": 0.0499,
        "semiFinal": 0.0153,
        "final": 0.0037,
        "champion": 0.0007
      },
      {
        "teamId": "CPV",
        "teamName": "Cape Verde",
        "powerScore": 32.7,
        "roundOf32": 0.576,
        "roundOf16": 0.1634,
        "quarterFinal": 0.049,
        "semiFinal": 0.0137,
        "final": 0.003,
        "champion": 0.0005
      },
      {
        "teamId": "GHA",
        "teamName": "Ghana",
        "powerScore": 33.87,
        "roundOf32": 0.4805,
        "roundOf16": 0.1108,
        "quarterFinal": 0.0309,
        "semiFinal": 0.0065,
        "final": 0.0014,
        "champion": 0.0002
      },
      {
        "teamId": "KSA",
        "teamName": "Saudi Arabia",
        "powerScore": 32.18,
        "roundOf32": 0.4341,
        "roundOf16": 0.0897,
        "quarterFinal": 0.0192,
        "semiFinal": 0.0036,
        "final": 0.0006,
        "champion": 0.0002
      },
      {
        "teamId": "QAT",
        "teamName": "Qatar",
        "powerScore": 26.45,
        "roundOf32": 0.3051,
        "roundOf16": 0.0424,
        "quarterFinal": 0.0073,
        "semiFinal": 0.0015,
        "final": 0.0001,
        "champion": 0.0001
      },
      {
        "teamId": "PAN",
        "teamName": "Panama",
        "powerScore": 27.77,
        "roundOf32": 0.3904,
        "roundOf16": 0.0792,
        "quarterFinal": 0.017,
        "semiFinal": 0.0028,
        "final": 0.0002,
        "champion": 0
      },
      {
        "teamId": "UZB",
        "teamName": "Uzbekistan",
        "powerScore": 26.37,
        "roundOf32": 0.2978,
        "roundOf16": 0.0567,
        "quarterFinal": 0.0118,
        "semiFinal": 0.0016,
        "final": 0.0001,
        "champion": 0
      },
      {
        "teamId": "TUN",
        "teamName": "Tunisia",
        "powerScore": 26.22,
        "roundOf32": 0.2455,
        "roundOf16": 0.0382,
        "quarterFinal": 0.0066,
        "semiFinal": 0.0007,
        "final": 0.0001,
        "champion": 0
      },
      {
        "teamId": "HAI",
        "teamName": "Haiti",
        "powerScore": 25.53,
        "roundOf32": 0.2668,
        "roundOf16": 0.0521,
        "quarterFinal": 0.0109,
        "semiFinal": 0.0025,
        "final": 0.0003,
        "champion": 0
      },
      {
        "teamId": "CUW",
        "teamName": "Curaçao",
        "powerScore": 24.26,
        "roundOf32": 0.235,
        "roundOf16": 0.0397,
        "quarterFinal": 0.0074,
        "semiFinal": 0.0018,
        "final": 0.0003,
        "champion": 0
      },
      {
        "teamId": "JOR",
        "teamName": "Jordan",
        "powerScore": 23.48,
        "roundOf32": 0.26,
        "roundOf16": 0.046,
        "quarterFinal": 0.0088,
        "semiFinal": 0.0011,
        "final": 0,
        "champion": 0
      },
      {
        "teamId": "NZL",
        "teamName": "New Zealand",
        "powerScore": 21.13,
        "roundOf32": 0.2586,
        "roundOf16": 0.0399,
        "quarterFinal": 0.0079,
        "semiFinal": 0.0005,
        "final": 0,
        "champion": 0
      },
      {
        "teamId": "IRQ",
        "teamName": "Iraq",
        "powerScore": 20.34,
        "roundOf32": 0.1807,
        "roundOf16": 0.0225,
        "quarterFinal": 0.0041,
        "semiFinal": 0.0006,
        "final": 0,
        "champion": 0
      }
    ],
    "groupPredictions": [
      {
        "groupId": "G_A",
        "groupName": "Group A",
        "teams": [
          {
            "teamId": "MEX",
            "teamName": "Mexico",
            "expectedPoints": 5.57,
            "expectedGoalsFor": 5.27,
            "expectedGoalsAgainst": 3.15,
            "expectedGoalDifference": 2.12,
            "rankProbabilities": [
              0.497,
              0.2637,
              0.1497,
              0.0896
            ],
            "topTwoProbability": 0.7607
          },
          {
            "teamId": "KOR",
            "teamName": "South Korea",
            "expectedPoints": 3.91,
            "expectedGoalsFor": 3.77,
            "expectedGoalsAgainst": 4.06,
            "expectedGoalDifference": -0.29,
            "rankProbabilities": [
              0.192,
              0.273,
              0.2872,
              0.2478
            ],
            "topTwoProbability": 0.465
          },
          {
            "teamId": "CZE",
            "teamName": "Czech Republic",
            "expectedPoints": 3.85,
            "expectedGoalsFor": 3.82,
            "expectedGoalsAgainst": 4.27,
            "expectedGoalDifference": -0.45,
            "rankProbabilities": [
              0.193,
              0.2635,
              0.2746,
              0.2689
            ],
            "topTwoProbability": 0.4565
          },
          {
            "teamId": "RSA",
            "teamName": "South Africa",
            "expectedPoints": 3.16,
            "expectedGoalsFor": 3.14,
            "expectedGoalsAgainst": 4.52,
            "expectedGoalDifference": -1.38,
            "rankProbabilities": [
              0.118,
              0.1998,
              0.2885,
              0.3937
            ],
            "topTwoProbability": 0.3178
          }
        ]
      },
      {
        "groupId": "G_B",
        "groupName": "Group B",
        "teams": [
          {
            "teamId": "SUI",
            "teamName": "Switzerland",
            "expectedPoints": 5.39,
            "expectedGoalsFor": 5.18,
            "expectedGoalsAgainst": 3.29,
            "expectedGoalDifference": 1.89,
            "rankProbabilities": [
              0.4232,
              0.3016,
              0.1932,
              0.082
            ],
            "topTwoProbability": 0.7248
          },
          {
            "teamId": "CAN",
            "teamName": "Canada",
            "expectedPoints": 4.91,
            "expectedGoalsFor": 4.61,
            "expectedGoalsAgainst": 3.48,
            "expectedGoalDifference": 1.13,
            "rankProbabilities": [
              0.3253,
              0.3151,
              0.2421,
              0.1175
            ],
            "topTwoProbability": 0.6404
          },
          {
            "teamId": "BIH",
            "teamName": "Bosnia and Herzegovina",
            "expectedPoints": 4.11,
            "expectedGoalsFor": 3.94,
            "expectedGoalsAgainst": 3.98,
            "expectedGoalDifference": -0.04,
            "rankProbabilities": [
              0.2038,
              0.2693,
              0.3238,
              0.2031
            ],
            "topTwoProbability": 0.4731
          },
          {
            "teamId": "QAT",
            "teamName": "Qatar",
            "expectedPoints": 2.17,
            "expectedGoalsFor": 2.5,
            "expectedGoalsAgainst": 5.48,
            "expectedGoalDifference": -2.98,
            "rankProbabilities": [
              0.0477,
              0.114,
              0.2409,
              0.5974
            ],
            "topTwoProbability": 0.1617
          }
        ]
      },
      {
        "groupId": "G_C",
        "groupName": "Group C",
        "teams": [
          {
            "teamId": "BRA",
            "teamName": "Brazil",
            "expectedPoints": 5.86,
            "expectedGoalsFor": 6.15,
            "expectedGoalsAgainst": 3.39,
            "expectedGoalDifference": 2.76,
            "rankProbabilities": [
              0.496,
              0.3019,
              0.1495,
              0.0526
            ],
            "topTwoProbability": 0.7979
          },
          {
            "teamId": "MAR",
            "teamName": "Morocco",
            "expectedPoints": 5.17,
            "expectedGoalsFor": 5.31,
            "expectedGoalsAgainst": 3.7,
            "expectedGoalDifference": 1.61,
            "rankProbabilities": [
              0.3406,
              0.3543,
              0.2181,
              0.087
            ],
            "topTwoProbability": 0.6949
          },
          {
            "teamId": "SCO",
            "teamName": "Scotland",
            "expectedPoints": 3.67,
            "expectedGoalsFor": 3.97,
            "expectedGoalsAgainst": 4.77,
            "expectedGoalDifference": -0.81,
            "rankProbabilities": [
              0.1272,
              0.2511,
              0.3818,
              0.2399
            ],
            "topTwoProbability": 0.3783
          },
          {
            "teamId": "HAI",
            "teamName": "Haiti",
            "expectedPoints": 2.01,
            "expectedGoalsFor": 2.66,
            "expectedGoalsAgainst": 6.22,
            "expectedGoalDifference": -3.56,
            "rankProbabilities": [
              0.0362,
              0.0927,
              0.2506,
              0.6205
            ],
            "topTwoProbability": 0.1289
          }
        ]
      },
      {
        "groupId": "G_D",
        "groupName": "Group D",
        "teams": [
          {
            "teamId": "TUR",
            "teamName": "Turkey",
            "expectedPoints": 5,
            "expectedGoalsFor": 4.96,
            "expectedGoalsAgainst": 3.68,
            "expectedGoalDifference": 1.28,
            "rankProbabilities": [
              0.3895,
              0.2764,
              0.1962,
              0.1379
            ],
            "topTwoProbability": 0.6659
          },
          {
            "teamId": "USA",
            "teamName": "United States",
            "expectedPoints": 4.41,
            "expectedGoalsFor": 4.65,
            "expectedGoalsAgainst": 4.26,
            "expectedGoalDifference": 0.39,
            "rankProbabilities": [
              0.286,
              0.275,
              0.2376,
              0.2014
            ],
            "topTwoProbability": 0.561
          },
          {
            "teamId": "PAR",
            "teamName": "Paraguay",
            "expectedPoints": 3.6,
            "expectedGoalsFor": 3.62,
            "expectedGoalsAgainst": 4.37,
            "expectedGoalDifference": -0.74,
            "rankProbabilities": [
              0.1681,
              0.2283,
              0.2803,
              0.3233
            ],
            "topTwoProbability": 0.3964
          },
          {
            "teamId": "AUS",
            "teamName": "Australia",
            "expectedPoints": 3.49,
            "expectedGoalsFor": 3.49,
            "expectedGoalsAgainst": 4.42,
            "expectedGoalDifference": -0.93,
            "rankProbabilities": [
              0.1564,
              0.2203,
              0.2859,
              0.3374
            ],
            "topTwoProbability": 0.3767
          }
        ]
      },
      {
        "groupId": "G_E",
        "groupName": "Group E",
        "teams": [
          {
            "teamId": "GER",
            "teamName": "Germany",
            "expectedPoints": 6.42,
            "expectedGoalsFor": 7.13,
            "expectedGoalsAgainst": 3.2,
            "expectedGoalDifference": 3.93,
            "rankProbabilities": [
              0.6173,
              0.2457,
              0.1072,
              0.0298
            ],
            "topTwoProbability": 0.863
          },
          {
            "teamId": "CIV",
            "teamName": "Ivory Coast",
            "expectedPoints": 4.67,
            "expectedGoalsFor": 4.94,
            "expectedGoalsAgainst": 4.14,
            "expectedGoalDifference": 0.8,
            "rankProbabilities": [
              0.2322,
              0.3771,
              0.269,
              0.1217
            ],
            "topTwoProbability": 0.6093
          },
          {
            "teamId": "ECU",
            "teamName": "Ecuador",
            "expectedPoints": 3.81,
            "expectedGoalsFor": 3.82,
            "expectedGoalsAgainst": 4.39,
            "expectedGoalDifference": -0.57,
            "rankProbabilities": [
              0.1259,
              0.2861,
              0.3874,
              0.2006
            ],
            "topTwoProbability": 0.412
          },
          {
            "teamId": "CUW",
            "teamName": "Curaçao",
            "expectedPoints": 1.86,
            "expectedGoalsFor": 2.62,
            "expectedGoalsAgainst": 6.78,
            "expectedGoalDifference": -4.16,
            "rankProbabilities": [
              0.0246,
              0.0911,
              0.2364,
              0.6479
            ],
            "topTwoProbability": 0.1157
          }
        ]
      },
      {
        "groupId": "G_F",
        "groupName": "Group F",
        "teams": [
          {
            "teamId": "NED",
            "teamName": "Netherlands",
            "expectedPoints": 5.9,
            "expectedGoalsFor": 6.1,
            "expectedGoalsAgainst": 3.28,
            "expectedGoalDifference": 2.83,
            "rankProbabilities": [
              0.4903,
              0.3098,
              0.1494,
              0.0505
            ],
            "topTwoProbability": 0.8001
          },
          {
            "teamId": "JPN",
            "teamName": "Japan",
            "expectedPoints": 5.31,
            "expectedGoalsFor": 5.34,
            "expectedGoalsAgainst": 3.52,
            "expectedGoalDifference": 1.81,
            "rankProbabilities": [
              0.3531,
              0.3582,
              0.2119,
              0.0768
            ],
            "topTwoProbability": 0.7113
          },
          {
            "teamId": "SWE",
            "teamName": "Sweden",
            "expectedPoints": 3.65,
            "expectedGoalsFor": 4.16,
            "expectedGoalsAgainst": 5.02,
            "expectedGoalDifference": -0.86,
            "rankProbabilities": [
              0.1273,
              0.2457,
              0.3957,
              0.2313
            ],
            "topTwoProbability": 0.373
          },
          {
            "teamId": "TUN",
            "teamName": "Tunisia",
            "expectedPoints": 1.89,
            "expectedGoalsFor": 2.5,
            "expectedGoalsAgainst": 6.28,
            "expectedGoalDifference": -3.77,
            "rankProbabilities": [
              0.0293,
              0.0863,
              0.243,
              0.6414
            ],
            "topTwoProbability": 0.1156
          }
        ]
      },
      {
        "groupId": "G_G",
        "groupName": "Group G",
        "teams": [
          {
            "teamId": "BEL",
            "teamName": "Belgium",
            "expectedPoints": 6.14,
            "expectedGoalsFor": 6.4,
            "expectedGoalsAgainst": 3.1,
            "expectedGoalDifference": 3.3,
            "rankProbabilities": [
              0.5726,
              0.2554,
              0.1311,
              0.0409
            ],
            "topTwoProbability": 0.828
          },
          {
            "teamId": "IRN",
            "teamName": "Iran",
            "expectedPoints": 4.41,
            "expectedGoalsFor": 4.24,
            "expectedGoalsAgainst": 3.86,
            "expectedGoalDifference": 0.38,
            "rankProbabilities": [
              0.2141,
              0.3347,
              0.3033,
              0.1479
            ],
            "topTwoProbability": 0.5488
          },
          {
            "teamId": "EGY",
            "teamName": "Egypt",
            "expectedPoints": 4.17,
            "expectedGoalsFor": 4.13,
            "expectedGoalsAgainst": 4.11,
            "expectedGoalDifference": 0.02,
            "rankProbabilities": [
              0.1807,
              0.3123,
              0.3328,
              0.1742
            ],
            "topTwoProbability": 0.493
          },
          {
            "teamId": "NZL",
            "teamName": "New Zealand",
            "expectedPoints": 1.96,
            "expectedGoalsFor": 2.61,
            "expectedGoalsAgainst": 6.3,
            "expectedGoalDifference": -3.69,
            "rankProbabilities": [
              0.0326,
              0.0976,
              0.2328,
              0.637
            ],
            "topTwoProbability": 0.1302
          }
        ]
      },
      {
        "groupId": "G_H",
        "groupName": "Group H",
        "teams": [
          {
            "teamId": "ESP",
            "teamName": "Spain",
            "expectedPoints": 6.41,
            "expectedGoalsFor": 5.93,
            "expectedGoalsAgainst": 2.43,
            "expectedGoalDifference": 3.49,
            "rankProbabilities": [
              0.656,
              0.2158,
              0.0898,
              0.0384
            ],
            "topTwoProbability": 0.8718
          },
          {
            "teamId": "URU",
            "teamName": "Uruguay",
            "expectedPoints": 3.92,
            "expectedGoalsFor": 3.45,
            "expectedGoalsAgainst": 3.79,
            "expectedGoalDifference": -0.34,
            "rankProbabilities": [
              0.1605,
              0.3245,
              0.2933,
              0.2217
            ],
            "topTwoProbability": 0.485
          },
          {
            "teamId": "CPV",
            "teamName": "Cape Verde",
            "expectedPoints": 3.43,
            "expectedGoalsFor": 3.15,
            "expectedGoalsAgainst": 4.22,
            "expectedGoalDifference": -1.07,
            "rankProbabilities": [
              0.1136,
              0.2702,
              0.3137,
              0.3025
            ],
            "topTwoProbability": 0.3838
          },
          {
            "teamId": "KSA",
            "teamName": "Saudi Arabia",
            "expectedPoints": 2.78,
            "expectedGoalsFor": 2.69,
            "expectedGoalsAgainst": 4.77,
            "expectedGoalDifference": -2.08,
            "rankProbabilities": [
              0.0699,
              0.1895,
              0.3032,
              0.4374
            ],
            "topTwoProbability": 0.2594
          }
        ]
      },
      {
        "groupId": "G_I",
        "groupName": "Group I",
        "teams": [
          {
            "teamId": "FRA",
            "teamName": "France",
            "expectedPoints": 6.57,
            "expectedGoalsFor": 7.29,
            "expectedGoalsAgainst": 3.12,
            "expectedGoalDifference": 4.17,
            "rankProbabilities": [
              0.6233,
              0.2561,
              0.0966,
              0.024
            ],
            "topTwoProbability": 0.8794
          },
          {
            "teamId": "NOR",
            "teamName": "Norway",
            "expectedPoints": 4.72,
            "expectedGoalsFor": 5.22,
            "expectedGoalsAgainst": 4.35,
            "expectedGoalDifference": 0.86,
            "rankProbabilities": [
              0.2264,
              0.3766,
              0.2992,
              0.0978
            ],
            "topTwoProbability": 0.603
          },
          {
            "teamId": "SEN",
            "teamName": "Senegal",
            "expectedPoints": 3.99,
            "expectedGoalsFor": 4.47,
            "expectedGoalsAgainst": 4.86,
            "expectedGoalDifference": -0.39,
            "rankProbabilities": [
              0.1341,
              0.305,
              0.3949,
              0.166
            ],
            "topTwoProbability": 0.4391
          },
          {
            "teamId": "IRQ",
            "teamName": "Iraq",
            "expectedPoints": 1.56,
            "expectedGoalsFor": 2.35,
            "expectedGoalsAgainst": 7,
            "expectedGoalDifference": -4.65,
            "rankProbabilities": [
              0.0162,
              0.0623,
              0.2093,
              0.7122
            ],
            "topTwoProbability": 0.0785
          }
        ]
      },
      {
        "groupId": "G_J",
        "groupName": "Group J",
        "teams": [
          {
            "teamId": "ARG",
            "teamName": "Argentina",
            "expectedPoints": 6.89,
            "expectedGoalsFor": 7.72,
            "expectedGoalsAgainst": 2.91,
            "expectedGoalDifference": 4.81,
            "rankProbabilities": [
              0.7099,
              0.2039,
              0.0685,
              0.0177
            ],
            "topTwoProbability": 0.9138
          },
          {
            "teamId": "AUT",
            "teamName": "Austria",
            "expectedPoints": 4.02,
            "expectedGoalsFor": 4.37,
            "expectedGoalsAgainst": 4.7,
            "expectedGoalDifference": -0.33,
            "rankProbabilities": [
              0.1417,
              0.3423,
              0.3402,
              0.1758
            ],
            "topTwoProbability": 0.484
          },
          {
            "teamId": "ALG",
            "teamName": "Algeria",
            "expectedPoints": 3.94,
            "expectedGoalsFor": 4.27,
            "expectedGoalsAgainst": 4.74,
            "expectedGoalDifference": -0.47,
            "rankProbabilities": [
              0.125,
              0.3417,
              0.3406,
              0.1927
            ],
            "topTwoProbability": 0.4667
          },
          {
            "teamId": "JOR",
            "teamName": "Jordan",
            "expectedPoints": 1.95,
            "expectedGoalsFor": 2.77,
            "expectedGoalsAgainst": 6.79,
            "expectedGoalDifference": -4.02,
            "rankProbabilities": [
              0.0234,
              0.1121,
              0.2507,
              0.6138
            ],
            "topTwoProbability": 0.1355
          }
        ]
      },
      {
        "groupId": "G_K",
        "groupName": "Group K",
        "teams": [
          {
            "teamId": "POR",
            "teamName": "Portugal",
            "expectedPoints": 6.03,
            "expectedGoalsFor": 5.97,
            "expectedGoalsAgainst": 2.97,
            "expectedGoalDifference": 2.99,
            "rankProbabilities": [
              0.5413,
              0.2796,
              0.1339,
              0.0452
            ],
            "topTwoProbability": 0.8209
          },
          {
            "teamId": "COL",
            "teamName": "Colombia",
            "expectedPoints": 5.09,
            "expectedGoalsFor": 4.83,
            "expectedGoalsAgainst": 3.42,
            "expectedGoalDifference": 1.42,
            "rankProbabilities": [
              0.3124,
              0.3773,
              0.2147,
              0.0956
            ],
            "topTwoProbability": 0.6897
          },
          {
            "teamId": "COD",
            "teamName": "DR Congo",
            "expectedPoints": 3.4,
            "expectedGoalsFor": 3.47,
            "expectedGoalsAgainst": 4.63,
            "expectedGoalDifference": -1.16,
            "rankProbabilities": [
              0.109,
              0.2286,
              0.3828,
              0.2796
            ],
            "topTwoProbability": 0.3376
          },
          {
            "teamId": "UZB",
            "teamName": "Uzbekistan",
            "expectedPoints": 2.15,
            "expectedGoalsFor": 2.6,
            "expectedGoalsAgainst": 5.85,
            "expectedGoalDifference": -3.25,
            "rankProbabilities": [
              0.0373,
              0.1145,
              0.2686,
              0.5796
            ],
            "topTwoProbability": 0.1518
          }
        ]
      },
      {
        "groupId": "G_L",
        "groupName": "Group L",
        "teams": [
          {
            "teamId": "ENG",
            "teamName": "England",
            "expectedPoints": 6.21,
            "expectedGoalsFor": 5.96,
            "expectedGoalsAgainst": 2.75,
            "expectedGoalDifference": 3.21,
            "rankProbabilities": [
              0.5829,
              0.2645,
              0.1122,
              0.0404
            ],
            "topTwoProbability": 0.8474
          },
          {
            "teamId": "CRO",
            "teamName": "Croatia",
            "expectedPoints": 4.83,
            "expectedGoalsFor": 4.72,
            "expectedGoalsAgainst": 3.71,
            "expectedGoalDifference": 1,
            "rankProbabilities": [
              0.2819,
              0.3796,
              0.2245,
              0.114
            ],
            "topTwoProbability": 0.6615
          },
          {
            "teamId": "GHA",
            "teamName": "Ghana",
            "expectedPoints": 3,
            "expectedGoalsFor": 2.96,
            "expectedGoalsAgainst": 4.7,
            "expectedGoalDifference": -1.74,
            "rankProbabilities": [
              0.08,
              0.1998,
              0.3487,
              0.3715
            ],
            "topTwoProbability": 0.2798
          },
          {
            "teamId": "PAN",
            "teamName": "Panama",
            "expectedPoints": 2.59,
            "expectedGoalsFor": 2.74,
            "expectedGoalsAgainst": 5.21,
            "expectedGoalDifference": -2.48,
            "rankProbabilities": [
              0.0552,
              0.1561,
              0.3146,
              0.4741
            ],
            "topTwoProbability": 0.2113
          }
        ]
      }
    ],
    "representativeBracket": [
      {
        "stage": "roundOf32",
        "matches": [
          {
            "matchId": "roundOf32_1",
            "stage": "roundOf32",
            "homeTeamId": "ARG",
            "awayTeamId": "ALG",
            "expectedGoals": {
              "home": 2.34,
              "away": 1.06
            },
            "probabilities": {
              "homeWin": 0.6586,
              "draw": 0.1843,
              "awayWin": 0.1571,
              "homeAdvance": 0.806,
              "awayAdvance": 0.194
            },
            "mostLikelyScore": {
              "home": 2,
              "away": 1,
              "probability": 0.0969
            },
            "over25Probability": 0.6597,
            "bothTeamsToScoreProbability": 0.5903,
            "predictedWinnerTeamId": "ARG",
            "confidence": 0.92,
            "reasoningFactors": [
              "ARG 综合实力优势 38.7",
              "ARG 进攻优势 30.3",
              "ARG 防守优势 16.8",
              "ARG 近期状态优势 30.0"
            ]
          },
          {
            "matchId": "roundOf32_2",
            "stage": "roundOf32",
            "homeTeamId": "FRA",
            "awayTeamId": "AUT",
            "expectedGoals": {
              "home": 2.19,
              "away": 1.11
            },
            "probabilities": {
              "homeWin": 0.618,
              "draw": 0.1983,
              "awayWin": 0.1836,
              "homeAdvance": 0.7767,
              "awayAdvance": 0.2233
            },
            "mostLikelyScore": {
              "home": 2,
              "away": 1,
              "probability": 0.0982
            },
            "over25Probability": 0.6415,
            "bothTeamsToScoreProbability": 0.5967,
            "predictedWinnerTeamId": "FRA",
            "confidence": 0.903,
            "reasoningFactors": [
              "FRA 综合实力优势 30.4",
              "FRA 进攻优势 24.6",
              "FRA 防守优势 17.8",
              "FRA 近期状态优势 25.5"
            ]
          },
          {
            "matchId": "roundOf32_3",
            "stage": "roundOf32",
            "homeTeamId": "GER",
            "awayTeamId": "AUS",
            "expectedGoals": {
              "home": 2.27,
              "away": 0.96
            },
            "probabilities": {
              "homeWin": 0.6687,
              "draw": 0.1858,
              "awayWin": 0.1455,
              "homeAdvance": 0.8174,
              "awayAdvance": 0.1826
            },
            "mostLikelyScore": {
              "home": 2,
              "away": 0,
              "probability": 0.102
            },
            "over25Probability": 0.6262,
            "bothTeamsToScoreProbability": 0.5533,
            "predictedWinnerTeamId": "GER",
            "confidence": 0.92,
            "reasoningFactors": [
              "GER 综合实力优势 30.0",
              "GER 进攻优势 58.0",
              "GER 近期状态优势 38.5"
            ]
          },
          {
            "matchId": "roundOf32_4",
            "stage": "roundOf32",
            "homeTeamId": "ESP",
            "awayTeamId": "CZE",
            "expectedGoals": {
              "home": 1.92,
              "away": 1.02
            },
            "probabilities": {
              "homeWin": 0.5834,
              "draw": 0.2198,
              "awayWin": 0.1968,
              "homeAdvance": 0.7592,
              "awayAdvance": 0.2408
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.1037
            },
            "over25Probability": 0.5624,
            "bothTeamsToScoreProbability": 0.5451,
            "predictedWinnerTeamId": "ESP",
            "confidence": 0.875,
            "reasoningFactors": [
              "ESP 综合实力优势 30.0",
              "ESP 防守优势 31.1",
              "ESP 近期状态优势 16.0",
              "ESP 世界杯经验优势 14.4"
            ]
          },
          {
            "matchId": "roundOf32_5",
            "stage": "roundOf32",
            "homeTeamId": "BRA",
            "awayTeamId": "KOR",
            "expectedGoals": {
              "home": 1.9,
              "away": 1.11
            },
            "probabilities": {
              "homeWin": 0.5596,
              "draw": 0.2225,
              "awayWin": 0.2179,
              "homeAdvance": 0.7376,
              "awayAdvance": 0.2624
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.1039
            },
            "over25Probability": 0.5786,
            "bothTeamsToScoreProbability": 0.5691,
            "predictedWinnerTeamId": "BRA",
            "confidence": 0.84,
            "reasoningFactors": [
              "BRA 综合实力优势 22.5",
              "BRA 进攻优势 34.2",
              "BRA 近期状态优势 12.5"
            ]
          },
          {
            "matchId": "roundOf32_6",
            "stage": "roundOf32",
            "homeTeamId": "ENG",
            "awayTeamId": "USA",
            "expectedGoals": {
              "home": 1.9,
              "away": 1.29
            },
            "probabilities": {
              "homeWin": 0.5178,
              "draw": 0.2234,
              "awayWin": 0.2588,
              "homeAdvance": 0.6965,
              "awayAdvance": 0.3035
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.1008
            },
            "over25Probability": 0.6182,
            "bothTeamsToScoreProbability": 0.6162,
            "predictedWinnerTeamId": "ENG",
            "confidence": 0.774,
            "reasoningFactors": [
              "ENG 综合实力优势 17.8",
              "ENG 防守优势 37.9",
              "ENG 近期状态优势 15.5"
            ]
          },
          {
            "matchId": "roundOf32_7",
            "stage": "roundOf32",
            "homeTeamId": "POR",
            "awayTeamId": "TUR",
            "expectedGoals": {
              "home": 1.73,
              "away": 1.31
            },
            "probabilities": {
              "homeWin": 0.4734,
              "draw": 0.2355,
              "awayWin": 0.2911,
              "homeAdvance": 0.6509,
              "awayAdvance": 0.3491
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.1084
            },
            "over25Probability": 0.5859,
            "bothTeamsToScoreProbability": 0.6009,
            "predictedWinnerTeamId": "POR",
            "confidence": 0.701,
            "reasoningFactors": [
              "POR 综合实力优势 17.3",
              "POR 进攻优势 8.1",
              "POR 防守优势 13.4"
            ]
          },
          {
            "matchId": "roundOf32_8",
            "stage": "roundOf32",
            "homeTeamId": "NED",
            "awayTeamId": "SCO",
            "expectedGoals": {
              "home": 1.9,
              "away": 1.14
            },
            "probabilities": {
              "homeWin": 0.551,
              "draw": 0.2233,
              "awayWin": 0.2256,
              "homeAdvance": 0.7297,
              "awayAdvance": 0.2703
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.1039
            },
            "over25Probability": 0.584,
            "bothTeamsToScoreProbability": 0.577,
            "predictedWinnerTeamId": "NED",
            "confidence": 0.828,
            "reasoningFactors": [
              "NED 综合实力优势 24.6",
              "NED 进攻优势 18.2",
              "NED 防守优势 15.4",
              "NED 近期状态优势 13.5"
            ]
          },
          {
            "matchId": "roundOf32_9",
            "stage": "roundOf32",
            "homeTeamId": "CRO",
            "awayTeamId": "URU",
            "expectedGoals": {
              "home": 1.46,
              "away": 1.15
            },
            "probabilities": {
              "homeWin": 0.4433,
              "draw": 0.2594,
              "awayWin": 0.2973,
              "homeAdvance": 0.6227,
              "awayAdvance": 0.3773
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.1234
            },
            "over25Probability": 0.4845,
            "bothTeamsToScoreProbability": 0.5248,
            "predictedWinnerTeamId": "CRO",
            "confidence": 0.656,
            "reasoningFactors": [
              "CRO 进攻优势 19.0",
              "URU 防守优势 11.7",
              "CRO 近期状态优势 12.0"
            ]
          },
          {
            "matchId": "roundOf32_10",
            "stage": "roundOf32",
            "homeTeamId": "BEL",
            "awayTeamId": "ECU",
            "expectedGoals": {
              "home": 1.79,
              "away": 1.07
            },
            "probabilities": {
              "homeWin": 0.5419,
              "draw": 0.2322,
              "awayWin": 0.226,
              "homeAdvance": 0.7276,
              "awayAdvance": 0.2724
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.1097
            },
            "over25Probability": 0.5449,
            "bothTeamsToScoreProbability": 0.5477,
            "predictedWinnerTeamId": "BEL",
            "confidence": 0.824,
            "reasoningFactors": [
              "BEL 综合实力优势 22.3",
              "BEL 进攻优势 40.7",
              "ECU 防守优势 10.7",
              "BEL 近期状态优势 21.5"
            ]
          },
          {
            "matchId": "roundOf32_11",
            "stage": "roundOf32",
            "homeTeamId": "MEX",
            "awayTeamId": "SEN",
            "expectedGoals": {
              "home": 1.78,
              "away": 1.25
            },
            "probabilities": {
              "homeWin": 0.4986,
              "draw": 0.2329,
              "awayWin": 0.2685,
              "homeAdvance": 0.6849,
              "awayAdvance": 0.3151
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.1077
            },
            "over25Probability": 0.582,
            "bothTeamsToScoreProbability": 0.5919,
            "predictedWinnerTeamId": "MEX",
            "confidence": 0.756,
            "reasoningFactors": [
              "MEX 综合实力优势 12.0",
              "MEX 防守优势 24.1",
              "MEX 近期状态优势 22.0",
              "MEX 世界杯经验优势 13.1"
            ]
          },
          {
            "matchId": "roundOf32_12",
            "stage": "roundOf32",
            "homeTeamId": "MAR",
            "awayTeamId": "CIV",
            "expectedGoals": {
              "home": 1.56,
              "away": 1.39
            },
            "probabilities": {
              "homeWin": 0.4158,
              "draw": 0.2443,
              "awayWin": 0.3399,
              "homeAdvance": 0.5665,
              "awayAdvance": 0.4335
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.1134
            },
            "over25Probability": 0.5658,
            "bothTeamsToScoreProbability": 0.5933,
            "predictedWinnerTeamId": "MAR",
            "confidence": 0.566,
            "reasoningFactors": [
              "MAR 综合实力优势 9.0"
            ]
          },
          {
            "matchId": "roundOf32_13",
            "stage": "roundOf32",
            "homeTeamId": "JPN",
            "awayTeamId": "NOR",
            "expectedGoals": {
              "home": 1.56,
              "away": 1.44
            },
            "probabilities": {
              "homeWin": 0.4047,
              "draw": 0.2426,
              "awayWin": 0.3527,
              "homeAdvance": 0.5487,
              "awayAdvance": 0.4513
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.1119
            },
            "over25Probability": 0.5765,
            "bothTeamsToScoreProbability": 0.6025,
            "predictedWinnerTeamId": "JPN",
            "confidence": 0.538,
            "reasoningFactors": [
              "JPN 综合实力优势 8.6",
              "JPN 防守优势 15.7"
            ]
          },
          {
            "matchId": "roundOf32_14",
            "stage": "roundOf32",
            "homeTeamId": "COL",
            "awayTeamId": "BIH",
            "expectedGoals": {
              "home": 1.61,
              "away": 1.05
            },
            "probabilities": {
              "homeWin": 0.5026,
              "draw": 0.2487,
              "awayWin": 0.2487,
              "homeAdvance": 0.7016,
              "awayAdvance": 0.2984
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.1183
            },
            "over25Probability": 0.4971,
            "bothTeamsToScoreProbability": 0.521,
            "predictedWinnerTeamId": "COL",
            "confidence": 0.783,
            "reasoningFactors": [
              "COL 综合实力优势 27.0",
              "COL 防守优势 19.6",
              "COL 近期状态优势 16.0",
              "COL 世界杯经验优势 9.0"
            ]
          },
          {
            "matchId": "roundOf32_15",
            "stage": "roundOf32",
            "homeTeamId": "SUI",
            "awayTeamId": "EGY",
            "expectedGoals": {
              "home": 1.5,
              "away": 1.25
            },
            "probabilities": {
              "homeWin": 0.4305,
              "draw": 0.2532,
              "awayWin": 0.3163,
              "homeAdvance": 0.5983,
              "awayAdvance": 0.4017
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.1199
            },
            "over25Probability": 0.5183,
            "bothTeamsToScoreProbability": 0.5541,
            "predictedWinnerTeamId": "SUI",
            "confidence": 0.617,
            "reasoningFactors": [
              "SUI 进攻优势 12.2",
              "SUI 近期状态优势 8.0"
            ]
          },
          {
            "matchId": "roundOf32_16",
            "stage": "roundOf32",
            "homeTeamId": "IRN",
            "awayTeamId": "CAN",
            "expectedGoals": {
              "home": 1.27,
              "away": 1.28
            },
            "probabilities": {
              "homeWin": 0.3647,
              "draw": 0.2667,
              "awayWin": 0.3686,
              "homeAdvance": 0.5043,
              "awayAdvance": 0.4957
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.1268
            },
            "over25Probability": 0.4699,
            "bothTeamsToScoreProbability": 0.52,
            "predictedWinnerTeamId": "IRN",
            "confidence": 0.467,
            "reasoningFactors": [
              "IRN 综合实力优势 8.1",
              "IRN 世界杯经验优势 9.9"
            ]
          }
        ]
      },
      {
        "stage": "roundOf16",
        "matches": [
          {
            "matchId": "roundOf16_1",
            "stage": "roundOf16",
            "homeTeamId": "ARG",
            "awayTeamId": "FRA",
            "expectedGoals": {
              "home": 1.84,
              "away": 1.67
            },
            "probabilities": {
              "homeWin": 0.4236,
              "draw": 0.2216,
              "awayWin": 0.3548,
              "homeAdvance": 0.5547,
              "awayAdvance": 0.4453
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.0917
            },
            "over25Probability": 0.6816,
            "bothTeamsToScoreProbability": 0.6834,
            "predictedWinnerTeamId": "ARG",
            "confidence": 0.548,
            "reasoningFactors": []
          },
          {
            "matchId": "roundOf16_2",
            "stage": "roundOf16",
            "homeTeamId": "GER",
            "awayTeamId": "ESP",
            "expectedGoals": {
              "home": 1.73,
              "away": 1.53
            },
            "probabilities": {
              "homeWin": 0.4268,
              "draw": 0.2309,
              "awayWin": 0.3423,
              "homeAdvance": 0.5612,
              "awayAdvance": 0.4388
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.1018
            },
            "over25Probability": 0.6314,
            "bothTeamsToScoreProbability": 0.6437,
            "predictedWinnerTeamId": "GER",
            "confidence": 0.558,
            "reasoningFactors": [
              "GER 进攻优势 31.4",
              "ESP 防守优势 16.6",
              "GER 近期状态优势 9.0"
            ]
          },
          {
            "matchId": "roundOf16_3",
            "stage": "roundOf16",
            "homeTeamId": "BRA",
            "awayTeamId": "ENG",
            "expectedGoals": {
              "home": 1.58,
              "away": 1.51
            },
            "probabilities": {
              "homeWin": 0.3972,
              "draw": 0.2389,
              "awayWin": 0.3639,
              "homeAdvance": 0.5232,
              "awayAdvance": 0.4768
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.1087
            },
            "over25Probability": 0.596,
            "bothTeamsToScoreProbability": 0.6181,
            "predictedWinnerTeamId": "BRA",
            "confidence": 0.497,
            "reasoningFactors": [
              "BRA 进攻优势 18.0",
              "ENG 防守优势 8.9"
            ]
          },
          {
            "matchId": "roundOf16_4",
            "stage": "roundOf16",
            "homeTeamId": "POR",
            "awayTeamId": "NED",
            "expectedGoals": {
              "home": 1.58,
              "away": 1.5
            },
            "probabilities": {
              "homeWin": 0.3977,
              "draw": 0.239,
              "awayWin": 0.3633,
              "homeAdvance": 0.5236,
              "awayAdvance": 0.4764
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.1088
            },
            "over25Probability": 0.5955,
            "bothTeamsToScoreProbability": 0.6176,
            "predictedWinnerTeamId": "POR",
            "confidence": 0.498,
            "reasoningFactors": []
          },
          {
            "matchId": "roundOf16_5",
            "stage": "roundOf16",
            "homeTeamId": "CRO",
            "awayTeamId": "BEL",
            "expectedGoals": {
              "home": 1.29,
              "away": 1.98
            },
            "probabilities": {
              "homeWin": 0.2483,
              "draw": 0.2181,
              "awayWin": 0.5336,
              "homeAdvance": 0.2919,
              "awayAdvance": 0.7081
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.0973
            },
            "over25Probability": 0.6337,
            "bothTeamsToScoreProbability": 0.6243,
            "predictedWinnerTeamId": "BEL",
            "confidence": 0.793,
            "reasoningFactors": [
              "BEL 综合实力优势 15.6",
              "BEL 进攻优势 21.8",
              "BEL 防守优势 12.3",
              "BEL 近期状态优势 19.5"
            ]
          },
          {
            "matchId": "roundOf16_6",
            "stage": "roundOf16",
            "homeTeamId": "MEX",
            "awayTeamId": "MAR",
            "expectedGoals": {
              "home": 1.49,
              "away": 1.43
            },
            "probabilities": {
              "homeWin": 0.3896,
              "draw": 0.2471,
              "awayWin": 0.3633,
              "homeAdvance": 0.5275,
              "awayAdvance": 0.4725
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.1152
            },
            "over25Probability": 0.5566,
            "bothTeamsToScoreProbability": 0.5876,
            "predictedWinnerTeamId": "MEX",
            "confidence": 0.504,
            "reasoningFactors": []
          },
          {
            "matchId": "roundOf16_7",
            "stage": "roundOf16",
            "homeTeamId": "JPN",
            "awayTeamId": "COL",
            "expectedGoals": {
              "home": 1.39,
              "away": 1.32
            },
            "probabilities": {
              "homeWin": 0.3875,
              "draw": 0.257,
              "awayWin": 0.3554,
              "homeAdvance": 0.5252,
              "awayAdvance": 0.4748
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.1218
            },
            "over25Probability": 0.5106,
            "bothTeamsToScoreProbability": 0.5517,
            "predictedWinnerTeamId": "JPN",
            "confidence": 0.5,
            "reasoningFactors": [
              "JPN 近期状态优势 8.5"
            ]
          },
          {
            "matchId": "roundOf16_8",
            "stage": "roundOf16",
            "homeTeamId": "SUI",
            "awayTeamId": "IRN",
            "expectedGoals": {
              "home": 1.43,
              "away": 1.25
            },
            "probabilities": {
              "homeWin": 0.4123,
              "draw": 0.2582,
              "awayWin": 0.3295,
              "homeAdvance": 0.5683,
              "awayAdvance": 0.4317
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.1226
            },
            "over25Probability": 0.501,
            "bothTeamsToScoreProbability": 0.5424,
            "predictedWinnerTeamId": "SUI",
            "confidence": 0.569,
            "reasoningFactors": [
              "SUI 进攻优势 11.6",
              "IRN 防守优势 9.4"
            ]
          }
        ]
      },
      {
        "stage": "quarterFinal",
        "matches": [
          {
            "matchId": "quarterFinal_1",
            "stage": "quarterFinal",
            "homeTeamId": "ARG",
            "awayTeamId": "GER",
            "expectedGoals": {
              "home": 1.95,
              "away": 1.71
            },
            "probabilities": {
              "homeWin": 0.4401,
              "draw": 0.2158,
              "awayWin": 0.344,
              "homeAdvance": 0.5814,
              "awayAdvance": 0.4186
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.0857
            },
            "over25Probability": 0.7084,
            "bothTeamsToScoreProbability": 0.7031,
            "predictedWinnerTeamId": "ARG",
            "confidence": 0.59,
            "reasoningFactors": [
              "ARG 综合实力优势 9.8",
              "ARG 防守优势 9.0"
            ]
          },
          {
            "matchId": "quarterFinal_2",
            "stage": "quarterFinal",
            "homeTeamId": "BRA",
            "awayTeamId": "POR",
            "expectedGoals": {
              "home": 1.59,
              "away": 1.58
            },
            "probabilities": {
              "homeWin": 0.3856,
              "draw": 0.2354,
              "awayWin": 0.379,
              "homeAdvance": 0.51,
              "awayAdvance": 0.49
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.1054
            },
            "over25Probability": 0.6142,
            "bothTeamsToScoreProbability": 0.6324,
            "predictedWinnerTeamId": "BRA",
            "confidence": 0.476,
            "reasoningFactors": [
              "POR 防守优势 9.0"
            ]
          },
          {
            "matchId": "quarterFinal_3",
            "stage": "quarterFinal",
            "homeTeamId": "BEL",
            "awayTeamId": "MEX",
            "expectedGoals": {
              "home": 1.67,
              "away": 1.49
            },
            "probabilities": {
              "homeWin": 0.4207,
              "draw": 0.2352,
              "awayWin": 0.3441,
              "homeAdvance": 0.5614,
              "awayAdvance": 0.4386
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.1058
            },
            "over25Probability": 0.6107,
            "bothTeamsToScoreProbability": 0.6281,
            "predictedWinnerTeamId": "BEL",
            "confidence": 0.558,
            "reasoningFactors": [
              "BEL 进攻优势 21.4",
              "MEX 防守优势 8.8"
            ]
          },
          {
            "matchId": "quarterFinal_4",
            "stage": "quarterFinal",
            "homeTeamId": "JPN",
            "awayTeamId": "SUI",
            "expectedGoals": {
              "home": 1.53,
              "away": 1.35
            },
            "probabilities": {
              "homeWin": 0.4162,
              "draw": 0.2479,
              "awayWin": 0.3359,
              "homeAdvance": 0.5705,
              "awayAdvance": 0.4295
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.1162
            },
            "over25Probability": 0.548,
            "bothTeamsToScoreProbability": 0.5793,
            "predictedWinnerTeamId": "JPN",
            "confidence": 0.573,
            "reasoningFactors": [
              "JPN 综合实力优势 8.2",
              "JPN 防守优势 10.8",
              "JPN 近期状态优势 10.0"
            ]
          }
        ]
      },
      {
        "stage": "semiFinal",
        "matches": [
          {
            "matchId": "semiFinal_1",
            "stage": "semiFinal",
            "homeTeamId": "ARG",
            "awayTeamId": "BRA",
            "expectedGoals": {
              "home": 2,
              "away": 1.48
            },
            "probabilities": {
              "homeWin": 0.4978,
              "draw": 0.2164,
              "awayWin": 0.2858,
              "homeAdvance": 0.6686,
              "awayAdvance": 0.3314
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.0912
            },
            "over25Probability": 0.6752,
            "bothTeamsToScoreProbability": 0.6676,
            "predictedWinnerTeamId": "ARG",
            "confidence": 0.73,
            "reasoningFactors": [
              "ARG 综合实力优势 11.6",
              "ARG 防守优势 8.5",
              "ARG 近期状态优势 20.5"
            ]
          },
          {
            "matchId": "semiFinal_2",
            "stage": "semiFinal",
            "homeTeamId": "BEL",
            "awayTeamId": "JPN",
            "expectedGoals": {
              "home": 1.71,
              "away": 1.4
            },
            "probabilities": {
              "homeWin": 0.4489,
              "draw": 0.2351,
              "awayWin": 0.316,
              "homeAdvance": 0.6089,
              "awayAdvance": 0.3911
            },
            "mostLikelyScore": {
              "home": 1,
              "away": 1,
              "probability": 0.1068
            },
            "over25Probability": 0.601,
            "bothTeamsToScoreProbability": 0.6172,
            "predictedWinnerTeamId": "BEL",
            "confidence": 0.634,
            "reasoningFactors": [
              "BEL 综合实力优势 11.5",
              "BEL 进攻优势 21.0"
            ]
          }
        ]
      },
      {
        "stage": "final",
        "matches": [
          {
            "matchId": "final_1",
            "stage": "final",
            "homeTeamId": "ARG",
            "awayTeamId": "BEL",
            "expectedGoals": {
              "home": 2.04,
              "away": 1.5
            },
            "probabilities": {
              "homeWin": 0.502,
              "draw": 0.214,
              "awayWin": 0.2841,
              "homeAdvance": 0.6722,
              "awayAdvance": 0.3278
            },
            "mostLikelyScore": {
              "home": 2,
              "away": 1,
              "probability": 0.0906
            },
            "over25Probability": 0.686,
            "bothTeamsToScoreProbability": 0.6755,
            "predictedWinnerTeamId": "ARG",
            "confidence": 0.736,
            "reasoningFactors": [
              "ARG 综合实力优势 12.4",
              "ARG 防守优势 12.0",
              "ARG 近期状态优势 14.0"
            ]
          }
        ]
      }
    ],
    "representativeGroupTables": [
      {
        "groupId": "G_A",
        "table": [
          {
            "teamId": "MEX",
            "groupId": "G_A",
            "played": 3,
            "wins": 1,
            "draws": 2,
            "losses": 0,
            "gf": 3,
            "ga": 2,
            "gd": 1,
            "points": 5
          },
          {
            "teamId": "KOR",
            "groupId": "G_A",
            "played": 3,
            "wins": 0,
            "draws": 3,
            "losses": 0,
            "gf": 3,
            "ga": 3,
            "gd": 0,
            "points": 3
          },
          {
            "teamId": "CZE",
            "groupId": "G_A",
            "played": 3,
            "wins": 0,
            "draws": 3,
            "losses": 0,
            "gf": 3,
            "ga": 3,
            "gd": 0,
            "points": 3
          },
          {
            "teamId": "RSA",
            "groupId": "G_A",
            "played": 3,
            "wins": 0,
            "draws": 2,
            "losses": 1,
            "gf": 2,
            "ga": 3,
            "gd": -1,
            "points": 2
          }
        ]
      },
      {
        "groupId": "G_B",
        "table": [
          {
            "teamId": "SUI",
            "groupId": "G_B",
            "played": 3,
            "wins": 1,
            "draws": 2,
            "losses": 0,
            "gf": 4,
            "ga": 2,
            "gd": 2,
            "points": 5
          },
          {
            "teamId": "CAN",
            "groupId": "G_B",
            "played": 3,
            "wins": 1,
            "draws": 2,
            "losses": 0,
            "gf": 3,
            "ga": 2,
            "gd": 1,
            "points": 5
          },
          {
            "teamId": "BIH",
            "groupId": "G_B",
            "played": 3,
            "wins": 1,
            "draws": 2,
            "losses": 0,
            "gf": 3,
            "ga": 2,
            "gd": 1,
            "points": 5
          },
          {
            "teamId": "QAT",
            "groupId": "G_B",
            "played": 3,
            "wins": 0,
            "draws": 0,
            "losses": 3,
            "gf": 0,
            "ga": 4,
            "gd": -4,
            "points": 0
          }
        ]
      },
      {
        "groupId": "G_C",
        "table": [
          {
            "teamId": "BRA",
            "groupId": "G_C",
            "played": 3,
            "wins": 2,
            "draws": 1,
            "losses": 0,
            "gf": 5,
            "ga": 2,
            "gd": 3,
            "points": 7
          },
          {
            "teamId": "MAR",
            "groupId": "G_C",
            "played": 3,
            "wins": 1,
            "draws": 2,
            "losses": 0,
            "gf": 4,
            "ga": 2,
            "gd": 2,
            "points": 5
          },
          {
            "teamId": "SCO",
            "groupId": "G_C",
            "played": 3,
            "wins": 1,
            "draws": 1,
            "losses": 1,
            "gf": 3,
            "ga": 3,
            "gd": 0,
            "points": 4
          },
          {
            "teamId": "HAI",
            "groupId": "G_C",
            "played": 3,
            "wins": 0,
            "draws": 0,
            "losses": 3,
            "gf": 0,
            "ga": 5,
            "gd": -5,
            "points": 0
          }
        ]
      },
      {
        "groupId": "G_D",
        "table": [
          {
            "teamId": "TUR",
            "groupId": "G_D",
            "played": 3,
            "wins": 0,
            "draws": 3,
            "losses": 0,
            "gf": 3,
            "ga": 3,
            "gd": 0,
            "points": 3
          },
          {
            "teamId": "USA",
            "groupId": "G_D",
            "played": 3,
            "wins": 0,
            "draws": 3,
            "losses": 0,
            "gf": 3,
            "ga": 3,
            "gd": 0,
            "points": 3
          },
          {
            "teamId": "AUS",
            "groupId": "G_D",
            "played": 3,
            "wins": 0,
            "draws": 3,
            "losses": 0,
            "gf": 3,
            "ga": 3,
            "gd": 0,
            "points": 3
          },
          {
            "teamId": "PAR",
            "groupId": "G_D",
            "played": 3,
            "wins": 0,
            "draws": 3,
            "losses": 0,
            "gf": 3,
            "ga": 3,
            "gd": 0,
            "points": 3
          }
        ]
      },
      {
        "groupId": "G_E",
        "table": [
          {
            "teamId": "GER",
            "groupId": "G_E",
            "played": 3,
            "wins": 3,
            "draws": 0,
            "losses": 0,
            "gf": 7,
            "ga": 2,
            "gd": 5,
            "points": 9
          },
          {
            "teamId": "CIV",
            "groupId": "G_E",
            "played": 3,
            "wins": 1,
            "draws": 1,
            "losses": 1,
            "gf": 4,
            "ga": 3,
            "gd": 1,
            "points": 4
          },
          {
            "teamId": "ECU",
            "groupId": "G_E",
            "played": 3,
            "wins": 1,
            "draws": 1,
            "losses": 1,
            "gf": 3,
            "ga": 3,
            "gd": 0,
            "points": 4
          },
          {
            "teamId": "CUW",
            "groupId": "G_E",
            "played": 3,
            "wins": 0,
            "draws": 0,
            "losses": 3,
            "gf": 0,
            "ga": 6,
            "gd": -6,
            "points": 0
          }
        ]
      },
      {
        "groupId": "G_F",
        "table": [
          {
            "teamId": "NED",
            "groupId": "G_F",
            "played": 3,
            "wins": 2,
            "draws": 1,
            "losses": 0,
            "gf": 5,
            "ga": 2,
            "gd": 3,
            "points": 7
          },
          {
            "teamId": "JPN",
            "groupId": "G_F",
            "played": 3,
            "wins": 1,
            "draws": 2,
            "losses": 0,
            "gf": 4,
            "ga": 2,
            "gd": 2,
            "points": 5
          },
          {
            "teamId": "SWE",
            "groupId": "G_F",
            "played": 3,
            "wins": 0,
            "draws": 2,
            "losses": 1,
            "gf": 3,
            "ga": 4,
            "gd": -1,
            "points": 2
          },
          {
            "teamId": "TUN",
            "groupId": "G_F",
            "played": 3,
            "wins": 0,
            "draws": 1,
            "losses": 2,
            "gf": 1,
            "ga": 5,
            "gd": -4,
            "points": 1
          }
        ]
      },
      {
        "groupId": "G_G",
        "table": [
          {
            "teamId": "BEL",
            "groupId": "G_G",
            "played": 3,
            "wins": 1,
            "draws": 2,
            "losses": 0,
            "gf": 4,
            "ga": 2,
            "gd": 2,
            "points": 5
          },
          {
            "teamId": "IRN",
            "groupId": "G_G",
            "played": 3,
            "wins": 1,
            "draws": 2,
            "losses": 0,
            "gf": 3,
            "ga": 2,
            "gd": 1,
            "points": 5
          },
          {
            "teamId": "EGY",
            "groupId": "G_G",
            "played": 3,
            "wins": 1,
            "draws": 2,
            "losses": 0,
            "gf": 3,
            "ga": 2,
            "gd": 1,
            "points": 5
          },
          {
            "teamId": "NZL",
            "groupId": "G_G",
            "played": 3,
            "wins": 0,
            "draws": 0,
            "losses": 3,
            "gf": 0,
            "ga": 4,
            "gd": -4,
            "points": 0
          }
        ]
      },
      {
        "groupId": "G_H",
        "table": [
          {
            "teamId": "ESP",
            "groupId": "G_H",
            "played": 3,
            "wins": 3,
            "draws": 0,
            "losses": 0,
            "gf": 4,
            "ga": 0,
            "gd": 4,
            "points": 9
          },
          {
            "teamId": "URU",
            "groupId": "G_H",
            "played": 3,
            "wins": 1,
            "draws": 1,
            "losses": 1,
            "gf": 2,
            "ga": 2,
            "gd": 0,
            "points": 4
          },
          {
            "teamId": "CPV",
            "groupId": "G_H",
            "played": 3,
            "wins": 0,
            "draws": 2,
            "losses": 1,
            "gf": 2,
            "ga": 3,
            "gd": -1,
            "points": 2
          },
          {
            "teamId": "KSA",
            "groupId": "G_H",
            "played": 3,
            "wins": 0,
            "draws": 1,
            "losses": 2,
            "gf": 1,
            "ga": 4,
            "gd": -3,
            "points": 1
          }
        ]
      },
      {
        "groupId": "G_I",
        "table": [
          {
            "teamId": "FRA",
            "groupId": "G_I",
            "played": 3,
            "wins": 3,
            "draws": 0,
            "losses": 0,
            "gf": 6,
            "ga": 2,
            "gd": 4,
            "points": 9
          },
          {
            "teamId": "NOR",
            "groupId": "G_I",
            "played": 3,
            "wins": 1,
            "draws": 1,
            "losses": 1,
            "gf": 4,
            "ga": 3,
            "gd": 1,
            "points": 4
          },
          {
            "teamId": "SEN",
            "groupId": "G_I",
            "played": 3,
            "wins": 1,
            "draws": 1,
            "losses": 1,
            "gf": 3,
            "ga": 3,
            "gd": 0,
            "points": 4
          },
          {
            "teamId": "IRQ",
            "groupId": "G_I",
            "played": 3,
            "wins": 0,
            "draws": 0,
            "losses": 3,
            "gf": 0,
            "ga": 5,
            "gd": -5,
            "points": 0
          }
        ]
      },
      {
        "groupId": "G_J",
        "table": [
          {
            "teamId": "ARG",
            "groupId": "G_J",
            "played": 3,
            "wins": 3,
            "draws": 0,
            "losses": 0,
            "gf": 7,
            "ga": 2,
            "gd": 5,
            "points": 9
          },
          {
            "teamId": "AUT",
            "groupId": "G_J",
            "played": 3,
            "wins": 0,
            "draws": 2,
            "losses": 1,
            "gf": 3,
            "ga": 4,
            "gd": -1,
            "points": 2
          },
          {
            "teamId": "ALG",
            "groupId": "G_J",
            "played": 3,
            "wins": 0,
            "draws": 2,
            "losses": 1,
            "gf": 3,
            "ga": 4,
            "gd": -1,
            "points": 2
          },
          {
            "teamId": "JOR",
            "groupId": "G_J",
            "played": 3,
            "wins": 0,
            "draws": 2,
            "losses": 1,
            "gf": 2,
            "ga": 5,
            "gd": -3,
            "points": 2
          }
        ]
      },
      {
        "groupId": "G_K",
        "table": [
          {
            "teamId": "POR",
            "groupId": "G_K",
            "played": 3,
            "wins": 2,
            "draws": 1,
            "losses": 0,
            "gf": 4,
            "ga": 1,
            "gd": 3,
            "points": 7
          },
          {
            "teamId": "COL",
            "groupId": "G_K",
            "played": 3,
            "wins": 1,
            "draws": 2,
            "losses": 0,
            "gf": 3,
            "ga": 2,
            "gd": 1,
            "points": 5
          },
          {
            "teamId": "COD",
            "groupId": "G_K",
            "played": 3,
            "wins": 0,
            "draws": 2,
            "losses": 1,
            "gf": 2,
            "ga": 3,
            "gd": -1,
            "points": 2
          },
          {
            "teamId": "UZB",
            "groupId": "G_K",
            "played": 3,
            "wins": 0,
            "draws": 1,
            "losses": 2,
            "gf": 1,
            "ga": 4,
            "gd": -3,
            "points": 1
          }
        ]
      },
      {
        "groupId": "G_L",
        "table": [
          {
            "teamId": "ENG",
            "groupId": "G_L",
            "played": 3,
            "wins": 2,
            "draws": 1,
            "losses": 0,
            "gf": 4,
            "ga": 1,
            "gd": 3,
            "points": 7
          },
          {
            "teamId": "CRO",
            "groupId": "G_L",
            "played": 3,
            "wins": 2,
            "draws": 1,
            "losses": 0,
            "gf": 3,
            "ga": 1,
            "gd": 2,
            "points": 7
          },
          {
            "teamId": "GHA",
            "groupId": "G_L",
            "played": 3,
            "wins": 0,
            "draws": 1,
            "losses": 2,
            "gf": 1,
            "ga": 3,
            "gd": -2,
            "points": 1
          },
          {
            "teamId": "PAN",
            "groupId": "G_L",
            "played": 3,
            "wins": 0,
            "draws": 1,
            "losses": 2,
            "gf": 1,
            "ga": 4,
            "gd": -3,
            "points": 1
          }
        ]
      }
    ],
    "upcomingMatchPredictions": [],
    "visualizationPayloads": {
      "championBarChart": [
        {
          "teamId": "ARG",
          "label": "Argentina",
          "value": 0.1761
        },
        {
          "teamId": "FRA",
          "label": "France",
          "value": 0.1314
        },
        {
          "teamId": "GER",
          "label": "Germany",
          "value": 0.1105
        },
        {
          "teamId": "ESP",
          "label": "Spain",
          "value": 0.0697
        },
        {
          "teamId": "BRA",
          "label": "Brazil",
          "value": 0.0579
        },
        {
          "teamId": "POR",
          "label": "Portugal",
          "value": 0.054
        },
        {
          "teamId": "BEL",
          "label": "Belgium",
          "value": 0.0534
        },
        {
          "teamId": "ENG",
          "label": "England",
          "value": 0.0494
        },
        {
          "teamId": "NED",
          "label": "Netherlands",
          "value": 0.0491
        },
        {
          "teamId": "MEX",
          "label": "Mexico",
          "value": 0.0364
        },
        {
          "teamId": "MAR",
          "label": "Morocco",
          "value": 0.0303
        },
        {
          "teamId": "JPN",
          "label": "Japan",
          "value": 0.0245
        }
      ],
      "roundSankey": [
        {
          "teamId": "ARG",
          "roundOf32": 0.9725,
          "roundOf16": 0.7986,
          "quarterFinal": 0.552,
          "semiFinal": 0.385,
          "final": 0.2637,
          "champion": 0.1761
        },
        {
          "teamId": "FRA",
          "roundOf32": 0.9616,
          "roundOf16": 0.7562,
          "quarterFinal": 0.4865,
          "semiFinal": 0.3258,
          "final": 0.2095,
          "champion": 0.1314
        },
        {
          "teamId": "GER",
          "roundOf32": 0.9541,
          "roundOf16": 0.7398,
          "quarterFinal": 0.4668,
          "semiFinal": 0.2951,
          "final": 0.1806,
          "champion": 0.1105
        },
        {
          "teamId": "ESP",
          "roundOf32": 0.9468,
          "roundOf16": 0.6873,
          "quarterFinal": 0.3981,
          "semiFinal": 0.2347,
          "final": 0.1318,
          "champion": 0.0697
        },
        {
          "teamId": "BRA",
          "roundOf32": 0.9191,
          "roundOf16": 0.6388,
          "quarterFinal": 0.3615,
          "semiFinal": 0.202,
          "final": 0.1094,
          "champion": 0.0579
        },
        {
          "teamId": "POR",
          "roundOf32": 0.9261,
          "roundOf16": 0.6334,
          "quarterFinal": 0.3702,
          "semiFinal": 0.2087,
          "final": 0.1098,
          "champion": 0.054
        },
        {
          "teamId": "BEL",
          "roundOf32": 0.9362,
          "roundOf16": 0.6499,
          "quarterFinal": 0.3663,
          "semiFinal": 0.1997,
          "final": 0.1054,
          "champion": 0.0534
        },
        {
          "teamId": "ENG",
          "roundOf32": 0.9392,
          "roundOf16": 0.6383,
          "quarterFinal": 0.3499,
          "semiFinal": 0.1886,
          "final": 0.0995,
          "champion": 0.0494
        },
        {
          "teamId": "NED",
          "roundOf32": 0.9213,
          "roundOf16": 0.6206,
          "quarterFinal": 0.3458,
          "semiFinal": 0.1934,
          "final": 0.1046,
          "champion": 0.0491
        },
        {
          "teamId": "MEX",
          "roundOf32": 0.8799,
          "roundOf16": 0.5606,
          "quarterFinal": 0.3064,
          "semiFinal": 0.1632,
          "final": 0.0818,
          "champion": 0.0364
        },
        {
          "teamId": "MAR",
          "roundOf32": 0.8648,
          "roundOf16": 0.5312,
          "quarterFinal": 0.2896,
          "semiFinal": 0.1499,
          "final": 0.0719,
          "champion": 0.0303
        },
        {
          "teamId": "JPN",
          "roundOf32": 0.878,
          "roundOf16": 0.5148,
          "quarterFinal": 0.268,
          "semiFinal": 0.1324,
          "final": 0.0569,
          "champion": 0.0245
        },
        {
          "teamId": "COL",
          "roundOf32": 0.8508,
          "roundOf16": 0.4864,
          "quarterFinal": 0.2484,
          "semiFinal": 0.1125,
          "final": 0.0465,
          "champion": 0.017
        },
        {
          "teamId": "NOR",
          "roundOf32": 0.8152,
          "roundOf16": 0.4409,
          "quarterFinal": 0.2212,
          "semiFinal": 0.1042,
          "final": 0.0448,
          "champion": 0.0168
        },
        {
          "teamId": "CIV",
          "roundOf32": 0.8025,
          "roundOf16": 0.4341,
          "quarterFinal": 0.2151,
          "semiFinal": 0.0963,
          "final": 0.0418,
          "champion": 0.0167
        },
        {
          "teamId": "TUR",
          "roundOf32": 0.8177,
          "roundOf16": 0.4531,
          "quarterFinal": 0.2215,
          "semiFinal": 0.1014,
          "final": 0.0428,
          "champion": 0.016
        },
        {
          "teamId": "SUI",
          "roundOf32": 0.8748,
          "roundOf16": 0.4698,
          "quarterFinal": 0.2339,
          "semiFinal": 0.1085,
          "final": 0.0433,
          "champion": 0.0139
        },
        {
          "teamId": "CRO",
          "roundOf32": 0.8234,
          "roundOf16": 0.3987,
          "quarterFinal": 0.1823,
          "semiFinal": 0.0757,
          "final": 0.0266,
          "champion": 0.0082
        },
        {
          "teamId": "USA",
          "roundOf32": 0.7375,
          "roundOf16": 0.3425,
          "quarterFinal": 0.1517,
          "semiFinal": 0.0626,
          "final": 0.0226,
          "champion": 0.0078
        },
        {
          "teamId": "IRN",
          "roundOf32": 0.7585,
          "roundOf16": 0.3447,
          "quarterFinal": 0.1559,
          "semiFinal": 0.0594,
          "final": 0.0229,
          "champion": 0.0078
        },
        {
          "teamId": "CAN",
          "roundOf32": 0.82,
          "roundOf16": 0.3839,
          "quarterFinal": 0.1681,
          "semiFinal": 0.0637,
          "final": 0.0227,
          "champion": 0.0077
        },
        {
          "teamId": "SEN",
          "roundOf32": 0.6996,
          "roundOf16": 0.3042,
          "quarterFinal": 0.1361,
          "semiFinal": 0.051,
          "final": 0.0176,
          "champion": 0.0058
        },
        {
          "teamId": "AUT",
          "roundOf32": 0.7026,
          "roundOf16": 0.3001,
          "quarterFinal": 0.129,
          "semiFinal": 0.0479,
          "final": 0.0177,
          "champion": 0.0053
        },
        {
          "teamId": "EGY",
          "roundOf32": 0.7219,
          "roundOf16": 0.2992,
          "quarterFinal": 0.1252,
          "semiFinal": 0.0459,
          "final": 0.0148,
          "champion": 0.0048
        },
        {
          "teamId": "ALG",
          "roundOf32": 0.6869,
          "roundOf16": 0.2923,
          "quarterFinal": 0.1263,
          "semiFinal": 0.0486,
          "final": 0.0158,
          "champion": 0.0046
        },
        {
          "teamId": "ECU",
          "roundOf32": 0.6609,
          "roundOf16": 0.2731,
          "quarterFinal": 0.1134,
          "semiFinal": 0.0387,
          "final": 0.0125,
          "champion": 0.0045
        },
        {
          "teamId": "KOR",
          "roundOf32": 0.6626,
          "roundOf16": 0.2659,
          "quarterFinal": 0.1087,
          "semiFinal": 0.0386,
          "final": 0.0113,
          "champion": 0.0033
        },
        {
          "teamId": "CZE",
          "roundOf32": 0.6447,
          "roundOf16": 0.2568,
          "quarterFinal": 0.1019,
          "semiFinal": 0.0342,
          "final": 0.0103,
          "champion": 0.0026
        },
        {
          "teamId": "SCO",
          "roundOf32": 0.6301,
          "roundOf16": 0.249,
          "quarterFinal": 0.0999,
          "semiFinal": 0.0355,
          "final": 0.0109,
          "champion": 0.0023
        },
        {
          "teamId": "URU",
          "roundOf32": 0.675,
          "roundOf16": 0.2438,
          "quarterFinal": 0.0863,
          "semiFinal": 0.0281,
          "final": 0.008,
          "champion": 0.0021
        },
        {
          "teamId": "PAR",
          "roundOf32": 0.5927,
          "roundOf16": 0.2176,
          "quarterFinal": 0.0807,
          "semiFinal": 0.0251,
          "final": 0.0066,
          "champion": 0.0019
        },
        {
          "teamId": "BIH",
          "roundOf32": 0.6989,
          "roundOf16": 0.2433,
          "quarterFinal": 0.0891,
          "semiFinal": 0.0267,
          "final": 0.0077,
          "champion": 0.0019
        },
        {
          "teamId": "AUS",
          "roundOf32": 0.5726,
          "roundOf16": 0.2041,
          "quarterFinal": 0.0772,
          "semiFinal": 0.023,
          "final": 0.0062,
          "champion": 0.0016
        },
        {
          "teamId": "SWE",
          "roundOf32": 0.6284,
          "roundOf16": 0.2117,
          "quarterFinal": 0.0768,
          "semiFinal": 0.0247,
          "final": 0.0069,
          "champion": 0.0016
        },
        {
          "teamId": "COD",
          "roundOf32": 0.5812,
          "roundOf16": 0.1806,
          "quarterFinal": 0.0594,
          "semiFinal": 0.017,
          "final": 0.005,
          "champion": 0.0014
        },
        {
          "teamId": "RSA",
          "roundOf32": 0.5114,
          "roundOf16": 0.1541,
          "quarterFinal": 0.0499,
          "semiFinal": 0.0153,
          "final": 0.0037,
          "champion": 0.0007
        },
        {
          "teamId": "CPV",
          "roundOf32": 0.576,
          "roundOf16": 0.1634,
          "quarterFinal": 0.049,
          "semiFinal": 0.0137,
          "final": 0.003,
          "champion": 0.0005
        },
        {
          "teamId": "GHA",
          "roundOf32": 0.4805,
          "roundOf16": 0.1108,
          "quarterFinal": 0.0309,
          "semiFinal": 0.0065,
          "final": 0.0014,
          "champion": 0.0002
        },
        {
          "teamId": "KSA",
          "roundOf32": 0.4341,
          "roundOf16": 0.0897,
          "quarterFinal": 0.0192,
          "semiFinal": 0.0036,
          "final": 0.0006,
          "champion": 0.0002
        },
        {
          "teamId": "QAT",
          "roundOf32": 0.3051,
          "roundOf16": 0.0424,
          "quarterFinal": 0.0073,
          "semiFinal": 0.0015,
          "final": 0.0001,
          "champion": 0.0001
        },
        {
          "teamId": "PAN",
          "roundOf32": 0.3904,
          "roundOf16": 0.0792,
          "quarterFinal": 0.017,
          "semiFinal": 0.0028,
          "final": 0.0002,
          "champion": 0
        },
        {
          "teamId": "UZB",
          "roundOf32": 0.2978,
          "roundOf16": 0.0567,
          "quarterFinal": 0.0118,
          "semiFinal": 0.0016,
          "final": 0.0001,
          "champion": 0
        },
        {
          "teamId": "TUN",
          "roundOf32": 0.2455,
          "roundOf16": 0.0382,
          "quarterFinal": 0.0066,
          "semiFinal": 0.0007,
          "final": 0.0001,
          "champion": 0
        },
        {
          "teamId": "HAI",
          "roundOf32": 0.2668,
          "roundOf16": 0.0521,
          "quarterFinal": 0.0109,
          "semiFinal": 0.0025,
          "final": 0.0003,
          "champion": 0
        },
        {
          "teamId": "CUW",
          "roundOf32": 0.235,
          "roundOf16": 0.0397,
          "quarterFinal": 0.0074,
          "semiFinal": 0.0018,
          "final": 0.0003,
          "champion": 0
        },
        {
          "teamId": "JOR",
          "roundOf32": 0.26,
          "roundOf16": 0.046,
          "quarterFinal": 0.0088,
          "semiFinal": 0.0011,
          "final": 0,
          "champion": 0
        },
        {
          "teamId": "NZL",
          "roundOf32": 0.2586,
          "roundOf16": 0.0399,
          "quarterFinal": 0.0079,
          "semiFinal": 0.0005,
          "final": 0,
          "champion": 0
        },
        {
          "teamId": "IRQ",
          "roundOf32": 0.1807,
          "roundOf16": 0.0225,
          "quarterFinal": 0.0041,
          "semiFinal": 0.0006,
          "final": 0,
          "champion": 0
        }
      ],
      "groupHeatmap": [
        {
          "groupId": "G_A",
          "teamId": "MEX",
          "topTwoProbability": 0.7607
        },
        {
          "groupId": "G_A",
          "teamId": "KOR",
          "topTwoProbability": 0.465
        },
        {
          "groupId": "G_A",
          "teamId": "CZE",
          "topTwoProbability": 0.4565
        },
        {
          "groupId": "G_A",
          "teamId": "RSA",
          "topTwoProbability": 0.3178
        },
        {
          "groupId": "G_B",
          "teamId": "SUI",
          "topTwoProbability": 0.7248
        },
        {
          "groupId": "G_B",
          "teamId": "CAN",
          "topTwoProbability": 0.6404
        },
        {
          "groupId": "G_B",
          "teamId": "BIH",
          "topTwoProbability": 0.4731
        },
        {
          "groupId": "G_B",
          "teamId": "QAT",
          "topTwoProbability": 0.1617
        },
        {
          "groupId": "G_C",
          "teamId": "BRA",
          "topTwoProbability": 0.7979
        },
        {
          "groupId": "G_C",
          "teamId": "MAR",
          "topTwoProbability": 0.6949
        },
        {
          "groupId": "G_C",
          "teamId": "SCO",
          "topTwoProbability": 0.3783
        },
        {
          "groupId": "G_C",
          "teamId": "HAI",
          "topTwoProbability": 0.1289
        },
        {
          "groupId": "G_D",
          "teamId": "TUR",
          "topTwoProbability": 0.6659
        },
        {
          "groupId": "G_D",
          "teamId": "USA",
          "topTwoProbability": 0.561
        },
        {
          "groupId": "G_D",
          "teamId": "PAR",
          "topTwoProbability": 0.3964
        },
        {
          "groupId": "G_D",
          "teamId": "AUS",
          "topTwoProbability": 0.3767
        },
        {
          "groupId": "G_E",
          "teamId": "GER",
          "topTwoProbability": 0.863
        },
        {
          "groupId": "G_E",
          "teamId": "CIV",
          "topTwoProbability": 0.6093
        },
        {
          "groupId": "G_E",
          "teamId": "ECU",
          "topTwoProbability": 0.412
        },
        {
          "groupId": "G_E",
          "teamId": "CUW",
          "topTwoProbability": 0.1157
        },
        {
          "groupId": "G_F",
          "teamId": "NED",
          "topTwoProbability": 0.8001
        },
        {
          "groupId": "G_F",
          "teamId": "JPN",
          "topTwoProbability": 0.7113
        },
        {
          "groupId": "G_F",
          "teamId": "SWE",
          "topTwoProbability": 0.373
        },
        {
          "groupId": "G_F",
          "teamId": "TUN",
          "topTwoProbability": 0.1156
        },
        {
          "groupId": "G_G",
          "teamId": "BEL",
          "topTwoProbability": 0.828
        },
        {
          "groupId": "G_G",
          "teamId": "IRN",
          "topTwoProbability": 0.5488
        },
        {
          "groupId": "G_G",
          "teamId": "EGY",
          "topTwoProbability": 0.493
        },
        {
          "groupId": "G_G",
          "teamId": "NZL",
          "topTwoProbability": 0.1302
        },
        {
          "groupId": "G_H",
          "teamId": "ESP",
          "topTwoProbability": 0.8718
        },
        {
          "groupId": "G_H",
          "teamId": "URU",
          "topTwoProbability": 0.485
        },
        {
          "groupId": "G_H",
          "teamId": "CPV",
          "topTwoProbability": 0.3838
        },
        {
          "groupId": "G_H",
          "teamId": "KSA",
          "topTwoProbability": 0.2594
        },
        {
          "groupId": "G_I",
          "teamId": "FRA",
          "topTwoProbability": 0.8794
        },
        {
          "groupId": "G_I",
          "teamId": "NOR",
          "topTwoProbability": 0.603
        },
        {
          "groupId": "G_I",
          "teamId": "SEN",
          "topTwoProbability": 0.4391
        },
        {
          "groupId": "G_I",
          "teamId": "IRQ",
          "topTwoProbability": 0.0785
        },
        {
          "groupId": "G_J",
          "teamId": "ARG",
          "topTwoProbability": 0.9138
        },
        {
          "groupId": "G_J",
          "teamId": "AUT",
          "topTwoProbability": 0.484
        },
        {
          "groupId": "G_J",
          "teamId": "ALG",
          "topTwoProbability": 0.4667
        },
        {
          "groupId": "G_J",
          "teamId": "JOR",
          "topTwoProbability": 0.1355
        },
        {
          "groupId": "G_K",
          "teamId": "POR",
          "topTwoProbability": 0.8209
        },
        {
          "groupId": "G_K",
          "teamId": "COL",
          "topTwoProbability": 0.6897
        },
        {
          "groupId": "G_K",
          "teamId": "COD",
          "topTwoProbability": 0.3376
        },
        {
          "groupId": "G_K",
          "teamId": "UZB",
          "topTwoProbability": 0.1518
        },
        {
          "groupId": "G_L",
          "teamId": "ENG",
          "topTwoProbability": 0.8474
        },
        {
          "groupId": "G_L",
          "teamId": "CRO",
          "topTwoProbability": 0.6615
        },
        {
          "groupId": "G_L",
          "teamId": "GHA",
          "topTwoProbability": 0.2798
        },
        {
          "groupId": "G_L",
          "teamId": "PAN",
          "topTwoProbability": 0.2113
        }
      ],
      "bracketTree": [
        {
          "stage": "roundOf32",
          "matches": [
            {
              "matchId": "roundOf32_1",
              "stage": "roundOf32",
              "homeTeamId": "ARG",
              "awayTeamId": "ALG",
              "expectedGoals": {
                "home": 2.34,
                "away": 1.06
              },
              "probabilities": {
                "homeWin": 0.6586,
                "draw": 0.1843,
                "awayWin": 0.1571,
                "homeAdvance": 0.806,
                "awayAdvance": 0.194
              },
              "mostLikelyScore": {
                "home": 2,
                "away": 1,
                "probability": 0.0969
              },
              "over25Probability": 0.6597,
              "bothTeamsToScoreProbability": 0.5903,
              "predictedWinnerTeamId": "ARG",
              "confidence": 0.92,
              "reasoningFactors": [
                "ARG 综合实力优势 38.7",
                "ARG 进攻优势 30.3",
                "ARG 防守优势 16.8",
                "ARG 近期状态优势 30.0"
              ]
            },
            {
              "matchId": "roundOf32_2",
              "stage": "roundOf32",
              "homeTeamId": "FRA",
              "awayTeamId": "AUT",
              "expectedGoals": {
                "home": 2.19,
                "away": 1.11
              },
              "probabilities": {
                "homeWin": 0.618,
                "draw": 0.1983,
                "awayWin": 0.1836,
                "homeAdvance": 0.7767,
                "awayAdvance": 0.2233
              },
              "mostLikelyScore": {
                "home": 2,
                "away": 1,
                "probability": 0.0982
              },
              "over25Probability": 0.6415,
              "bothTeamsToScoreProbability": 0.5967,
              "predictedWinnerTeamId": "FRA",
              "confidence": 0.903,
              "reasoningFactors": [
                "FRA 综合实力优势 30.4",
                "FRA 进攻优势 24.6",
                "FRA 防守优势 17.8",
                "FRA 近期状态优势 25.5"
              ]
            },
            {
              "matchId": "roundOf32_3",
              "stage": "roundOf32",
              "homeTeamId": "GER",
              "awayTeamId": "AUS",
              "expectedGoals": {
                "home": 2.27,
                "away": 0.96
              },
              "probabilities": {
                "homeWin": 0.6687,
                "draw": 0.1858,
                "awayWin": 0.1455,
                "homeAdvance": 0.8174,
                "awayAdvance": 0.1826
              },
              "mostLikelyScore": {
                "home": 2,
                "away": 0,
                "probability": 0.102
              },
              "over25Probability": 0.6262,
              "bothTeamsToScoreProbability": 0.5533,
              "predictedWinnerTeamId": "GER",
              "confidence": 0.92,
              "reasoningFactors": [
                "GER 综合实力优势 30.0",
                "GER 进攻优势 58.0",
                "GER 近期状态优势 38.5"
              ]
            },
            {
              "matchId": "roundOf32_4",
              "stage": "roundOf32",
              "homeTeamId": "ESP",
              "awayTeamId": "CZE",
              "expectedGoals": {
                "home": 1.92,
                "away": 1.02
              },
              "probabilities": {
                "homeWin": 0.5834,
                "draw": 0.2198,
                "awayWin": 0.1968,
                "homeAdvance": 0.7592,
                "awayAdvance": 0.2408
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.1037
              },
              "over25Probability": 0.5624,
              "bothTeamsToScoreProbability": 0.5451,
              "predictedWinnerTeamId": "ESP",
              "confidence": 0.875,
              "reasoningFactors": [
                "ESP 综合实力优势 30.0",
                "ESP 防守优势 31.1",
                "ESP 近期状态优势 16.0",
                "ESP 世界杯经验优势 14.4"
              ]
            },
            {
              "matchId": "roundOf32_5",
              "stage": "roundOf32",
              "homeTeamId": "BRA",
              "awayTeamId": "KOR",
              "expectedGoals": {
                "home": 1.9,
                "away": 1.11
              },
              "probabilities": {
                "homeWin": 0.5596,
                "draw": 0.2225,
                "awayWin": 0.2179,
                "homeAdvance": 0.7376,
                "awayAdvance": 0.2624
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.1039
              },
              "over25Probability": 0.5786,
              "bothTeamsToScoreProbability": 0.5691,
              "predictedWinnerTeamId": "BRA",
              "confidence": 0.84,
              "reasoningFactors": [
                "BRA 综合实力优势 22.5",
                "BRA 进攻优势 34.2",
                "BRA 近期状态优势 12.5"
              ]
            },
            {
              "matchId": "roundOf32_6",
              "stage": "roundOf32",
              "homeTeamId": "ENG",
              "awayTeamId": "USA",
              "expectedGoals": {
                "home": 1.9,
                "away": 1.29
              },
              "probabilities": {
                "homeWin": 0.5178,
                "draw": 0.2234,
                "awayWin": 0.2588,
                "homeAdvance": 0.6965,
                "awayAdvance": 0.3035
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.1008
              },
              "over25Probability": 0.6182,
              "bothTeamsToScoreProbability": 0.6162,
              "predictedWinnerTeamId": "ENG",
              "confidence": 0.774,
              "reasoningFactors": [
                "ENG 综合实力优势 17.8",
                "ENG 防守优势 37.9",
                "ENG 近期状态优势 15.5"
              ]
            },
            {
              "matchId": "roundOf32_7",
              "stage": "roundOf32",
              "homeTeamId": "POR",
              "awayTeamId": "TUR",
              "expectedGoals": {
                "home": 1.73,
                "away": 1.31
              },
              "probabilities": {
                "homeWin": 0.4734,
                "draw": 0.2355,
                "awayWin": 0.2911,
                "homeAdvance": 0.6509,
                "awayAdvance": 0.3491
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.1084
              },
              "over25Probability": 0.5859,
              "bothTeamsToScoreProbability": 0.6009,
              "predictedWinnerTeamId": "POR",
              "confidence": 0.701,
              "reasoningFactors": [
                "POR 综合实力优势 17.3",
                "POR 进攻优势 8.1",
                "POR 防守优势 13.4"
              ]
            },
            {
              "matchId": "roundOf32_8",
              "stage": "roundOf32",
              "homeTeamId": "NED",
              "awayTeamId": "SCO",
              "expectedGoals": {
                "home": 1.9,
                "away": 1.14
              },
              "probabilities": {
                "homeWin": 0.551,
                "draw": 0.2233,
                "awayWin": 0.2256,
                "homeAdvance": 0.7297,
                "awayAdvance": 0.2703
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.1039
              },
              "over25Probability": 0.584,
              "bothTeamsToScoreProbability": 0.577,
              "predictedWinnerTeamId": "NED",
              "confidence": 0.828,
              "reasoningFactors": [
                "NED 综合实力优势 24.6",
                "NED 进攻优势 18.2",
                "NED 防守优势 15.4",
                "NED 近期状态优势 13.5"
              ]
            },
            {
              "matchId": "roundOf32_9",
              "stage": "roundOf32",
              "homeTeamId": "CRO",
              "awayTeamId": "URU",
              "expectedGoals": {
                "home": 1.46,
                "away": 1.15
              },
              "probabilities": {
                "homeWin": 0.4433,
                "draw": 0.2594,
                "awayWin": 0.2973,
                "homeAdvance": 0.6227,
                "awayAdvance": 0.3773
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.1234
              },
              "over25Probability": 0.4845,
              "bothTeamsToScoreProbability": 0.5248,
              "predictedWinnerTeamId": "CRO",
              "confidence": 0.656,
              "reasoningFactors": [
                "CRO 进攻优势 19.0",
                "URU 防守优势 11.7",
                "CRO 近期状态优势 12.0"
              ]
            },
            {
              "matchId": "roundOf32_10",
              "stage": "roundOf32",
              "homeTeamId": "BEL",
              "awayTeamId": "ECU",
              "expectedGoals": {
                "home": 1.79,
                "away": 1.07
              },
              "probabilities": {
                "homeWin": 0.5419,
                "draw": 0.2322,
                "awayWin": 0.226,
                "homeAdvance": 0.7276,
                "awayAdvance": 0.2724
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.1097
              },
              "over25Probability": 0.5449,
              "bothTeamsToScoreProbability": 0.5477,
              "predictedWinnerTeamId": "BEL",
              "confidence": 0.824,
              "reasoningFactors": [
                "BEL 综合实力优势 22.3",
                "BEL 进攻优势 40.7",
                "ECU 防守优势 10.7",
                "BEL 近期状态优势 21.5"
              ]
            },
            {
              "matchId": "roundOf32_11",
              "stage": "roundOf32",
              "homeTeamId": "MEX",
              "awayTeamId": "SEN",
              "expectedGoals": {
                "home": 1.78,
                "away": 1.25
              },
              "probabilities": {
                "homeWin": 0.4986,
                "draw": 0.2329,
                "awayWin": 0.2685,
                "homeAdvance": 0.6849,
                "awayAdvance": 0.3151
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.1077
              },
              "over25Probability": 0.582,
              "bothTeamsToScoreProbability": 0.5919,
              "predictedWinnerTeamId": "MEX",
              "confidence": 0.756,
              "reasoningFactors": [
                "MEX 综合实力优势 12.0",
                "MEX 防守优势 24.1",
                "MEX 近期状态优势 22.0",
                "MEX 世界杯经验优势 13.1"
              ]
            },
            {
              "matchId": "roundOf32_12",
              "stage": "roundOf32",
              "homeTeamId": "MAR",
              "awayTeamId": "CIV",
              "expectedGoals": {
                "home": 1.56,
                "away": 1.39
              },
              "probabilities": {
                "homeWin": 0.4158,
                "draw": 0.2443,
                "awayWin": 0.3399,
                "homeAdvance": 0.5665,
                "awayAdvance": 0.4335
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.1134
              },
              "over25Probability": 0.5658,
              "bothTeamsToScoreProbability": 0.5933,
              "predictedWinnerTeamId": "MAR",
              "confidence": 0.566,
              "reasoningFactors": [
                "MAR 综合实力优势 9.0"
              ]
            },
            {
              "matchId": "roundOf32_13",
              "stage": "roundOf32",
              "homeTeamId": "JPN",
              "awayTeamId": "NOR",
              "expectedGoals": {
                "home": 1.56,
                "away": 1.44
              },
              "probabilities": {
                "homeWin": 0.4047,
                "draw": 0.2426,
                "awayWin": 0.3527,
                "homeAdvance": 0.5487,
                "awayAdvance": 0.4513
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.1119
              },
              "over25Probability": 0.5765,
              "bothTeamsToScoreProbability": 0.6025,
              "predictedWinnerTeamId": "JPN",
              "confidence": 0.538,
              "reasoningFactors": [
                "JPN 综合实力优势 8.6",
                "JPN 防守优势 15.7"
              ]
            },
            {
              "matchId": "roundOf32_14",
              "stage": "roundOf32",
              "homeTeamId": "COL",
              "awayTeamId": "BIH",
              "expectedGoals": {
                "home": 1.61,
                "away": 1.05
              },
              "probabilities": {
                "homeWin": 0.5026,
                "draw": 0.2487,
                "awayWin": 0.2487,
                "homeAdvance": 0.7016,
                "awayAdvance": 0.2984
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.1183
              },
              "over25Probability": 0.4971,
              "bothTeamsToScoreProbability": 0.521,
              "predictedWinnerTeamId": "COL",
              "confidence": 0.783,
              "reasoningFactors": [
                "COL 综合实力优势 27.0",
                "COL 防守优势 19.6",
                "COL 近期状态优势 16.0",
                "COL 世界杯经验优势 9.0"
              ]
            },
            {
              "matchId": "roundOf32_15",
              "stage": "roundOf32",
              "homeTeamId": "SUI",
              "awayTeamId": "EGY",
              "expectedGoals": {
                "home": 1.5,
                "away": 1.25
              },
              "probabilities": {
                "homeWin": 0.4305,
                "draw": 0.2532,
                "awayWin": 0.3163,
                "homeAdvance": 0.5983,
                "awayAdvance": 0.4017
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.1199
              },
              "over25Probability": 0.5183,
              "bothTeamsToScoreProbability": 0.5541,
              "predictedWinnerTeamId": "SUI",
              "confidence": 0.617,
              "reasoningFactors": [
                "SUI 进攻优势 12.2",
                "SUI 近期状态优势 8.0"
              ]
            },
            {
              "matchId": "roundOf32_16",
              "stage": "roundOf32",
              "homeTeamId": "IRN",
              "awayTeamId": "CAN",
              "expectedGoals": {
                "home": 1.27,
                "away": 1.28
              },
              "probabilities": {
                "homeWin": 0.3647,
                "draw": 0.2667,
                "awayWin": 0.3686,
                "homeAdvance": 0.5043,
                "awayAdvance": 0.4957
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.1268
              },
              "over25Probability": 0.4699,
              "bothTeamsToScoreProbability": 0.52,
              "predictedWinnerTeamId": "IRN",
              "confidence": 0.467,
              "reasoningFactors": [
                "IRN 综合实力优势 8.1",
                "IRN 世界杯经验优势 9.9"
              ]
            }
          ]
        },
        {
          "stage": "roundOf16",
          "matches": [
            {
              "matchId": "roundOf16_1",
              "stage": "roundOf16",
              "homeTeamId": "ARG",
              "awayTeamId": "FRA",
              "expectedGoals": {
                "home": 1.84,
                "away": 1.67
              },
              "probabilities": {
                "homeWin": 0.4236,
                "draw": 0.2216,
                "awayWin": 0.3548,
                "homeAdvance": 0.5547,
                "awayAdvance": 0.4453
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.0917
              },
              "over25Probability": 0.6816,
              "bothTeamsToScoreProbability": 0.6834,
              "predictedWinnerTeamId": "ARG",
              "confidence": 0.548,
              "reasoningFactors": []
            },
            {
              "matchId": "roundOf16_2",
              "stage": "roundOf16",
              "homeTeamId": "GER",
              "awayTeamId": "ESP",
              "expectedGoals": {
                "home": 1.73,
                "away": 1.53
              },
              "probabilities": {
                "homeWin": 0.4268,
                "draw": 0.2309,
                "awayWin": 0.3423,
                "homeAdvance": 0.5612,
                "awayAdvance": 0.4388
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.1018
              },
              "over25Probability": 0.6314,
              "bothTeamsToScoreProbability": 0.6437,
              "predictedWinnerTeamId": "GER",
              "confidence": 0.558,
              "reasoningFactors": [
                "GER 进攻优势 31.4",
                "ESP 防守优势 16.6",
                "GER 近期状态优势 9.0"
              ]
            },
            {
              "matchId": "roundOf16_3",
              "stage": "roundOf16",
              "homeTeamId": "BRA",
              "awayTeamId": "ENG",
              "expectedGoals": {
                "home": 1.58,
                "away": 1.51
              },
              "probabilities": {
                "homeWin": 0.3972,
                "draw": 0.2389,
                "awayWin": 0.3639,
                "homeAdvance": 0.5232,
                "awayAdvance": 0.4768
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.1087
              },
              "over25Probability": 0.596,
              "bothTeamsToScoreProbability": 0.6181,
              "predictedWinnerTeamId": "BRA",
              "confidence": 0.497,
              "reasoningFactors": [
                "BRA 进攻优势 18.0",
                "ENG 防守优势 8.9"
              ]
            },
            {
              "matchId": "roundOf16_4",
              "stage": "roundOf16",
              "homeTeamId": "POR",
              "awayTeamId": "NED",
              "expectedGoals": {
                "home": 1.58,
                "away": 1.5
              },
              "probabilities": {
                "homeWin": 0.3977,
                "draw": 0.239,
                "awayWin": 0.3633,
                "homeAdvance": 0.5236,
                "awayAdvance": 0.4764
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.1088
              },
              "over25Probability": 0.5955,
              "bothTeamsToScoreProbability": 0.6176,
              "predictedWinnerTeamId": "POR",
              "confidence": 0.498,
              "reasoningFactors": []
            },
            {
              "matchId": "roundOf16_5",
              "stage": "roundOf16",
              "homeTeamId": "CRO",
              "awayTeamId": "BEL",
              "expectedGoals": {
                "home": 1.29,
                "away": 1.98
              },
              "probabilities": {
                "homeWin": 0.2483,
                "draw": 0.2181,
                "awayWin": 0.5336,
                "homeAdvance": 0.2919,
                "awayAdvance": 0.7081
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.0973
              },
              "over25Probability": 0.6337,
              "bothTeamsToScoreProbability": 0.6243,
              "predictedWinnerTeamId": "BEL",
              "confidence": 0.793,
              "reasoningFactors": [
                "BEL 综合实力优势 15.6",
                "BEL 进攻优势 21.8",
                "BEL 防守优势 12.3",
                "BEL 近期状态优势 19.5"
              ]
            },
            {
              "matchId": "roundOf16_6",
              "stage": "roundOf16",
              "homeTeamId": "MEX",
              "awayTeamId": "MAR",
              "expectedGoals": {
                "home": 1.49,
                "away": 1.43
              },
              "probabilities": {
                "homeWin": 0.3896,
                "draw": 0.2471,
                "awayWin": 0.3633,
                "homeAdvance": 0.5275,
                "awayAdvance": 0.4725
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.1152
              },
              "over25Probability": 0.5566,
              "bothTeamsToScoreProbability": 0.5876,
              "predictedWinnerTeamId": "MEX",
              "confidence": 0.504,
              "reasoningFactors": []
            },
            {
              "matchId": "roundOf16_7",
              "stage": "roundOf16",
              "homeTeamId": "JPN",
              "awayTeamId": "COL",
              "expectedGoals": {
                "home": 1.39,
                "away": 1.32
              },
              "probabilities": {
                "homeWin": 0.3875,
                "draw": 0.257,
                "awayWin": 0.3554,
                "homeAdvance": 0.5252,
                "awayAdvance": 0.4748
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.1218
              },
              "over25Probability": 0.5106,
              "bothTeamsToScoreProbability": 0.5517,
              "predictedWinnerTeamId": "JPN",
              "confidence": 0.5,
              "reasoningFactors": [
                "JPN 近期状态优势 8.5"
              ]
            },
            {
              "matchId": "roundOf16_8",
              "stage": "roundOf16",
              "homeTeamId": "SUI",
              "awayTeamId": "IRN",
              "expectedGoals": {
                "home": 1.43,
                "away": 1.25
              },
              "probabilities": {
                "homeWin": 0.4123,
                "draw": 0.2582,
                "awayWin": 0.3295,
                "homeAdvance": 0.5683,
                "awayAdvance": 0.4317
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.1226
              },
              "over25Probability": 0.501,
              "bothTeamsToScoreProbability": 0.5424,
              "predictedWinnerTeamId": "SUI",
              "confidence": 0.569,
              "reasoningFactors": [
                "SUI 进攻优势 11.6",
                "IRN 防守优势 9.4"
              ]
            }
          ]
        },
        {
          "stage": "quarterFinal",
          "matches": [
            {
              "matchId": "quarterFinal_1",
              "stage": "quarterFinal",
              "homeTeamId": "ARG",
              "awayTeamId": "GER",
              "expectedGoals": {
                "home": 1.95,
                "away": 1.71
              },
              "probabilities": {
                "homeWin": 0.4401,
                "draw": 0.2158,
                "awayWin": 0.344,
                "homeAdvance": 0.5814,
                "awayAdvance": 0.4186
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.0857
              },
              "over25Probability": 0.7084,
              "bothTeamsToScoreProbability": 0.7031,
              "predictedWinnerTeamId": "ARG",
              "confidence": 0.59,
              "reasoningFactors": [
                "ARG 综合实力优势 9.8",
                "ARG 防守优势 9.0"
              ]
            },
            {
              "matchId": "quarterFinal_2",
              "stage": "quarterFinal",
              "homeTeamId": "BRA",
              "awayTeamId": "POR",
              "expectedGoals": {
                "home": 1.59,
                "away": 1.58
              },
              "probabilities": {
                "homeWin": 0.3856,
                "draw": 0.2354,
                "awayWin": 0.379,
                "homeAdvance": 0.51,
                "awayAdvance": 0.49
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.1054
              },
              "over25Probability": 0.6142,
              "bothTeamsToScoreProbability": 0.6324,
              "predictedWinnerTeamId": "BRA",
              "confidence": 0.476,
              "reasoningFactors": [
                "POR 防守优势 9.0"
              ]
            },
            {
              "matchId": "quarterFinal_3",
              "stage": "quarterFinal",
              "homeTeamId": "BEL",
              "awayTeamId": "MEX",
              "expectedGoals": {
                "home": 1.67,
                "away": 1.49
              },
              "probabilities": {
                "homeWin": 0.4207,
                "draw": 0.2352,
                "awayWin": 0.3441,
                "homeAdvance": 0.5614,
                "awayAdvance": 0.4386
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.1058
              },
              "over25Probability": 0.6107,
              "bothTeamsToScoreProbability": 0.6281,
              "predictedWinnerTeamId": "BEL",
              "confidence": 0.558,
              "reasoningFactors": [
                "BEL 进攻优势 21.4",
                "MEX 防守优势 8.8"
              ]
            },
            {
              "matchId": "quarterFinal_4",
              "stage": "quarterFinal",
              "homeTeamId": "JPN",
              "awayTeamId": "SUI",
              "expectedGoals": {
                "home": 1.53,
                "away": 1.35
              },
              "probabilities": {
                "homeWin": 0.4162,
                "draw": 0.2479,
                "awayWin": 0.3359,
                "homeAdvance": 0.5705,
                "awayAdvance": 0.4295
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.1162
              },
              "over25Probability": 0.548,
              "bothTeamsToScoreProbability": 0.5793,
              "predictedWinnerTeamId": "JPN",
              "confidence": 0.573,
              "reasoningFactors": [
                "JPN 综合实力优势 8.2",
                "JPN 防守优势 10.8",
                "JPN 近期状态优势 10.0"
              ]
            }
          ]
        },
        {
          "stage": "semiFinal",
          "matches": [
            {
              "matchId": "semiFinal_1",
              "stage": "semiFinal",
              "homeTeamId": "ARG",
              "awayTeamId": "BRA",
              "expectedGoals": {
                "home": 2,
                "away": 1.48
              },
              "probabilities": {
                "homeWin": 0.4978,
                "draw": 0.2164,
                "awayWin": 0.2858,
                "homeAdvance": 0.6686,
                "awayAdvance": 0.3314
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.0912
              },
              "over25Probability": 0.6752,
              "bothTeamsToScoreProbability": 0.6676,
              "predictedWinnerTeamId": "ARG",
              "confidence": 0.73,
              "reasoningFactors": [
                "ARG 综合实力优势 11.6",
                "ARG 防守优势 8.5",
                "ARG 近期状态优势 20.5"
              ]
            },
            {
              "matchId": "semiFinal_2",
              "stage": "semiFinal",
              "homeTeamId": "BEL",
              "awayTeamId": "JPN",
              "expectedGoals": {
                "home": 1.71,
                "away": 1.4
              },
              "probabilities": {
                "homeWin": 0.4489,
                "draw": 0.2351,
                "awayWin": 0.316,
                "homeAdvance": 0.6089,
                "awayAdvance": 0.3911
              },
              "mostLikelyScore": {
                "home": 1,
                "away": 1,
                "probability": 0.1068
              },
              "over25Probability": 0.601,
              "bothTeamsToScoreProbability": 0.6172,
              "predictedWinnerTeamId": "BEL",
              "confidence": 0.634,
              "reasoningFactors": [
                "BEL 综合实力优势 11.5",
                "BEL 进攻优势 21.0"
              ]
            }
          ]
        },
        {
          "stage": "final",
          "matches": [
            {
              "matchId": "final_1",
              "stage": "final",
              "homeTeamId": "ARG",
              "awayTeamId": "BEL",
              "expectedGoals": {
                "home": 2.04,
                "away": 1.5
              },
              "probabilities": {
                "homeWin": 0.502,
                "draw": 0.214,
                "awayWin": 0.2841,
                "homeAdvance": 0.6722,
                "awayAdvance": 0.3278
              },
              "mostLikelyScore": {
                "home": 2,
                "away": 1,
                "probability": 0.0906
              },
              "over25Probability": 0.686,
              "bothTeamsToScoreProbability": 0.6755,
              "predictedWinnerTeamId": "ARG",
              "confidence": 0.736,
              "reasoningFactors": [
                "ARG 综合实力优势 12.4",
                "ARG 防守优势 12.0",
                "ARG 近期状态优势 14.0"
              ]
            }
          ]
        }
      ],
      "scoreCards": []
    },
    "dataWarnings": {
      "sourceWarnings": [],
      "modelWarnings": [
        "当前 bracket 为预测原型的简化排布，不等同于官方淘汰赛路径。",
        "排名数据仍是手工维护源，正式封装时应保留 source/confidence 展示。"
      ]
    }
  },
  "insight": {
    "metadata": {
      "generatedAt": "2026-07-12T08:20:50.876Z",
      "agentName": "Insight Agent",
      "agentVersion": "1.0",
      "modelProvider": "anthropic_compatible",
      "modelName": "glm-4.5-air",
      "fallbackUsed": false,
      "inputFiles": [
        "data/processed/prediction_agent_output.json",
        "data/processed/team_analysis.json",
        "data/processed/worldcup_2026_dataset.json"
      ],
      "predictionMode": "current_known_knockout",
      "dataFreshForPrediction": true
    },
    "sourceFacts": {
      "generatedFrom": {
        "predictionMode": "current_known_knockout",
        "dataFreshForPrediction": true,
        "currentStage": "semiFinal",
        "matchesCount": 100,
        "completedMatches": 100
      },
      "champion": {
        "teamId": "ARG",
        "teamName": "Argentina",
        "probability": 0.384,
        "confidence": 0.47,
        "analysis": {
          "teamId": "ARG",
          "teamName": "Argentina",
          "powerScore": 86.31,
          "rankingStrength": 100,
          "formIndex": 79,
          "attackIndex": 81.64,
          "defenseIndex": 73.72,
          "worldCupExperienceIndex": 84.94,
          "momentumIndex": 98.06,
          "stabilityIndex": 82.51,
          "darkHorseIndex": 21.64,
          "upsetRisk": 15.32,
          "recentStats": {
            "matches": 10,
            "wins": 10,
            "draws": 0,
            "losses": 0,
            "goalsFor": 28,
            "goalsAgainst": 6,
            "goalDiff": 22,
            "avgGoalsFor": 2.8,
            "avgGoalsAgainst": 0.6,
            "winRate": 1,
            "drawRate": 0,
            "lossRate": 0,
            "cleanSheets": 6,
            "cleanSheetRate": 0.6,
            "failedToScore": 0,
            "failedToScoreRate": 0,
            "goalDiffs": [
              1,
              1,
              2,
              2,
              3,
              3,
              2,
              5,
              1,
              2
            ],
            "goalDiffPerMatch": 2.2
          },
          "worldCupStats": {
            "worldCupMatches": 265,
            "worldCupWins": 151,
            "worldCupDraws": 61,
            "worldCupLosses": 53,
            "worldCupWinRate": 0.569811320754717,
            "worldCupGoalsFor": 462,
            "worldCupGoalsAgainst": 252
          },
          "currentTournamentStats": {
            "tournamentMatches": 6,
            "tournamentWins": 6,
            "tournamentDraws": 0,
            "tournamentLosses": 0,
            "tournamentPoints": 18,
            "tournamentGoalsFor": 17,
            "tournamentGoalsAgainst": 6,
            "tournamentGoalDiff": 11,
            "tournamentWinRate": 1
          },
          "styleTags": [
            "进攻强队",
            "状态火热",
            "大赛经验丰富",
            "当届势头强"
          ],
          "strengths": [
            "排名实力",
            "当届势头",
            "大赛经验"
          ],
          "weaknesses": [],
          "keyInsights": [
            "Argentina 是夺冠热门之一"
          ],
          "dataConfidence": 1,
          "dataWarnings": [],
          "analysisDate": "2026-07-12"
        }
      },
      "contenders": [
        {
          "teamId": "ARG",
          "teamName": "Argentina",
          "championProbability": 0.384,
          "finalProbability": 0.6598,
          "semiFinalProbability": 0,
          "analysis": {
            "teamId": "ARG",
            "teamName": "Argentina",
            "powerScore": 86.31,
            "rankingStrength": 100,
            "formIndex": 79,
            "attackIndex": 81.64,
            "defenseIndex": 73.72,
            "worldCupExperienceIndex": 84.94,
            "momentumIndex": 98.06,
            "stabilityIndex": 82.51,
            "darkHorseIndex": 21.64,
            "upsetRisk": 15.32,
            "recentStats": {
              "matches": 10,
              "wins": 10,
              "draws": 0,
              "losses": 0,
              "goalsFor": 28,
              "goalsAgainst": 6,
              "goalDiff": 22,
              "avgGoalsFor": 2.8,
              "avgGoalsAgainst": 0.6,
              "winRate": 1,
              "drawRate": 0,
              "lossRate": 0,
              "cleanSheets": 6,
              "cleanSheetRate": 0.6,
              "failedToScore": 0,
              "failedToScoreRate": 0,
              "goalDiffs": [
                1,
                1,
                2,
                2,
                3,
                3,
                2,
                5,
                1,
                2
              ],
              "goalDiffPerMatch": 2.2
            },
            "worldCupStats": {
              "worldCupMatches": 265,
              "worldCupWins": 151,
              "worldCupDraws": 61,
              "worldCupLosses": 53,
              "worldCupWinRate": 0.569811320754717,
              "worldCupGoalsFor": 462,
              "worldCupGoalsAgainst": 252
            },
            "currentTournamentStats": {
              "tournamentMatches": 6,
              "tournamentWins": 6,
              "tournamentDraws": 0,
              "tournamentLosses": 0,
              "tournamentPoints": 18,
              "tournamentGoalsFor": 17,
              "tournamentGoalsAgainst": 6,
              "tournamentGoalDiff": 11,
              "tournamentWinRate": 1
            },
            "styleTags": [
              "进攻强队",
              "状态火热",
              "大赛经验丰富",
              "当届势头强"
            ],
            "strengths": [
              "排名实力",
              "当届势头",
              "大赛经验"
            ],
            "weaknesses": [],
            "keyInsights": [
              "Argentina 是夺冠热门之一"
            ],
            "dataConfidence": 1,
            "dataWarnings": [],
            "analysisDate": "2026-07-12"
          }
        },
        {
          "teamId": "FRA",
          "teamName": "France",
          "championProbability": 0.2858,
          "finalProbability": 0.5655,
          "semiFinalProbability": 0,
          "analysis": {
            "teamId": "FRA",
            "teamName": "France",
            "powerScore": 82.44,
            "rankingStrength": 96.58,
            "formIndex": 72,
            "attackIndex": 76.61,
            "defenseIndex": 71.99,
            "worldCupExperienceIndex": 82.56,
            "momentumIndex": 97.78,
            "stabilityIndex": 79.01,
            "darkHorseIndex": 21.26,
            "upsetRisk": 18.78,
            "recentStats": {
              "matches": 10,
              "wins": 9,
              "draws": 0,
              "losses": 1,
              "goalsFor": 25,
              "goalsAgainst": 7,
              "goalDiff": 18,
              "avgGoalsFor": 2.5,
              "avgGoalsAgainst": 0.7,
              "winRate": 0.9,
              "drawRate": 0,
              "lossRate": 0.1,
              "cleanSheets": 4,
              "cleanSheetRate": 0.4,
              "failedToScore": 0,
              "failedToScoreRate": 0,
              "goalDiffs": [
                2,
                1,
                3,
                3,
                3,
                2,
                2,
                -1,
                2,
                1
              ],
              "goalDiffPerMatch": 1.8
            },
            "worldCupStats": {
              "worldCupMatches": 204,
              "worldCupWins": 120,
              "worldCupDraws": 41,
              "worldCupLosses": 43,
              "worldCupWinRate": 0.5882352941176471,
              "worldCupGoalsFor": 402,
              "worldCupGoalsAgainst": 182
            },
            "currentTournamentStats": {
              "tournamentMatches": 6,
              "tournamentWins": 6,
              "tournamentDraws": 0,
              "tournamentLosses": 0,
              "tournamentPoints": 18,
              "tournamentGoalsFor": 16,
              "tournamentGoalsAgainst": 2,
              "tournamentGoalDiff": 14,
              "tournamentWinRate": 1
            },
            "styleTags": [
              "进攻强队",
              "大赛经验丰富",
              "当届势头强"
            ],
            "strengths": [
              "当届势头",
              "排名实力",
              "大赛经验"
            ],
            "weaknesses": [],
            "keyInsights": [
              "France 是夺冠热门之一"
            ],
            "dataConfidence": 1,
            "dataWarnings": [],
            "analysisDate": "2026-07-12"
          }
        },
        {
          "teamId": "ESP",
          "teamName": "Spain",
          "championProbability": 0.1857,
          "finalProbability": 0.4345,
          "semiFinalProbability": 0,
          "analysis": {
            "teamId": "ESP",
            "teamName": "Spain",
            "powerScore": 77.58,
            "rankingStrength": 93.16,
            "formIndex": 64,
            "attackIndex": 58.02,
            "defenseIndex": 81.35,
            "worldCupExperienceIndex": 83.93,
            "momentumIndex": 83.89,
            "stabilityIndex": 75.6,
            "darkHorseIndex": 20.58,
            "upsetRisk": 22.24,
            "recentStats": {
              "matches": 10,
              "wins": 7,
              "draws": 3,
              "losses": 0,
              "goalsFor": 18,
              "goalsAgainst": 3,
              "goalDiff": 15,
              "avgGoalsFor": 1.8,
              "avgGoalsAgainst": 0.3,
              "winRate": 0.7,
              "drawRate": 0.3,
              "lossRate": 0,
              "cleanSheets": 7,
              "cleanSheetRate": 0.7,
              "failedToScore": 2,
              "failedToScoreRate": 0.2,
              "goalDiffs": [
                1,
                1,
                3,
                1,
                4,
                0,
                2,
                0,
                0,
                3
              ],
              "goalDiffPerMatch": 1.5
            },
            "worldCupStats": {
              "worldCupMatches": 204,
              "worldCupWins": 128,
              "worldCupDraws": 45,
              "worldCupLosses": 31,
              "worldCupWinRate": 0.6274509803921569,
              "worldCupGoalsFor": 431,
              "worldCupGoalsAgainst": 159
            },
            "currentTournamentStats": {
              "tournamentMatches": 6,
              "tournamentWins": 5,
              "tournamentDraws": 1,
              "tournamentLosses": 0,
              "tournamentPoints": 16,
              "tournamentGoalsFor": 11,
              "tournamentGoalsAgainst": 1,
              "tournamentGoalDiff": 10,
              "tournamentWinRate": 0.8333333333333334
            },
            "styleTags": [
              "防守稳健",
              "大赛经验丰富",
              "当届势头强"
            ],
            "strengths": [
              "排名实力",
              "大赛经验",
              "当届势头"
            ],
            "weaknesses": [],
            "keyInsights": [
              "Spain 是夺冠热门之一"
            ],
            "dataConfidence": 1,
            "dataWarnings": [],
            "analysisDate": "2026-07-12"
          }
        },
        {
          "teamId": "ENG",
          "teamName": "England",
          "championProbability": 0.1445,
          "finalProbability": 0.3402,
          "semiFinalProbability": 0,
          "analysis": {
            "teamId": "ENG",
            "teamName": "England",
            "powerScore": 74.28,
            "rankingStrength": 90.56,
            "formIndex": 60,
            "attackIndex": 56.06,
            "defenseIndex": 74.04,
            "worldCupExperienceIndex": 83.44,
            "momentumIndex": 83.61,
            "stabilityIndex": 75.46,
            "darkHorseIndex": 19.93,
            "upsetRisk": 26.42,
            "recentStats": {
              "matches": 10,
              "wins": 7,
              "draws": 2,
              "losses": 1,
              "goalsFor": 18,
              "goalsAgainst": 7,
              "goalDiff": 11,
              "avgGoalsFor": 1.8,
              "avgGoalsAgainst": 0.7,
              "winRate": 0.7,
              "drawRate": 0.2,
              "lossRate": 0.1,
              "cleanSheets": 5,
              "cleanSheetRate": 0.5,
              "failedToScore": 2,
              "failedToScoreRate": 0.2,
              "goalDiffs": [
                1,
                1,
                2,
                0,
                2,
                3,
                1,
                -1,
                0,
                2
              ],
              "goalDiffPerMatch": 1.1
            },
            "worldCupStats": {
              "worldCupMatches": 207,
              "worldCupWins": 126,
              "worldCupDraws": 50,
              "worldCupLosses": 31,
              "worldCupWinRate": 0.6086956521739131,
              "worldCupGoalsFor": 442,
              "worldCupGoalsAgainst": 140
            },
            "currentTournamentStats": {
              "tournamentMatches": 6,
              "tournamentWins": 5,
              "tournamentDraws": 1,
              "tournamentLosses": 0,
              "tournamentPoints": 16,
              "tournamentGoalsFor": 13,
              "tournamentGoalsAgainst": 6,
              "tournamentGoalDiff": 7,
              "tournamentWinRate": 0.8333333333333334
            },
            "styleTags": [
              "大赛经验丰富",
              "当届势头强"
            ],
            "strengths": [
              "排名实力",
              "当届势头",
              "大赛经验"
            ],
            "weaknesses": [],
            "keyInsights": [
              "England 是夺冠热门之一"
            ],
            "dataConfidence": 1,
            "dataWarnings": [],
            "analysisDate": "2026-07-12"
          }
        }
      ],
      "semiFinals": [
        {
          "matchId": "semiFinal_01",
          "stage": "semiFinal",
          "homeTeamId": "FRA",
          "awayTeamId": "ESP",
          "expectedGoals": {
            "home": 1.69,
            "away": 1.44
          },
          "advance": {
            "FRA": 0.5866,
            "ESP": 0.4134
          },
          "predictedWinnerTeamId": "FRA",
          "confidence": 0.599,
          "homeAnalysis": {
            "teamId": "FRA",
            "teamName": "France",
            "powerScore": 82.44,
            "rankingStrength": 96.58,
            "formIndex": 72,
            "attackIndex": 76.61,
            "defenseIndex": 71.99,
            "worldCupExperienceIndex": 82.56,
            "momentumIndex": 97.78,
            "stabilityIndex": 79.01,
            "darkHorseIndex": 21.26,
            "upsetRisk": 18.78,
            "recentStats": {
              "matches": 10,
              "wins": 9,
              "draws": 0,
              "losses": 1,
              "goalsFor": 25,
              "goalsAgainst": 7,
              "goalDiff": 18,
              "avgGoalsFor": 2.5,
              "avgGoalsAgainst": 0.7,
              "winRate": 0.9,
              "drawRate": 0,
              "lossRate": 0.1,
              "cleanSheets": 4,
              "cleanSheetRate": 0.4,
              "failedToScore": 0,
              "failedToScoreRate": 0,
              "goalDiffs": [
                2,
                1,
                3,
                3,
                3,
                2,
                2,
                -1,
                2,
                1
              ],
              "goalDiffPerMatch": 1.8
            },
            "worldCupStats": {
              "worldCupMatches": 204,
              "worldCupWins": 120,
              "worldCupDraws": 41,
              "worldCupLosses": 43,
              "worldCupWinRate": 0.5882352941176471,
              "worldCupGoalsFor": 402,
              "worldCupGoalsAgainst": 182
            },
            "currentTournamentStats": {
              "tournamentMatches": 6,
              "tournamentWins": 6,
              "tournamentDraws": 0,
              "tournamentLosses": 0,
              "tournamentPoints": 18,
              "tournamentGoalsFor": 16,
              "tournamentGoalsAgainst": 2,
              "tournamentGoalDiff": 14,
              "tournamentWinRate": 1
            },
            "styleTags": [
              "进攻强队",
              "大赛经验丰富",
              "当届势头强"
            ],
            "strengths": [
              "当届势头",
              "排名实力",
              "大赛经验"
            ],
            "weaknesses": [],
            "keyInsights": [
              "France 是夺冠热门之一"
            ],
            "dataConfidence": 1,
            "dataWarnings": [],
            "analysisDate": "2026-07-12"
          },
          "awayAnalysis": {
            "teamId": "ESP",
            "teamName": "Spain",
            "powerScore": 77.58,
            "rankingStrength": 93.16,
            "formIndex": 64,
            "attackIndex": 58.02,
            "defenseIndex": 81.35,
            "worldCupExperienceIndex": 83.93,
            "momentumIndex": 83.89,
            "stabilityIndex": 75.6,
            "darkHorseIndex": 20.58,
            "upsetRisk": 22.24,
            "recentStats": {
              "matches": 10,
              "wins": 7,
              "draws": 3,
              "losses": 0,
              "goalsFor": 18,
              "goalsAgainst": 3,
              "goalDiff": 15,
              "avgGoalsFor": 1.8,
              "avgGoalsAgainst": 0.3,
              "winRate": 0.7,
              "drawRate": 0.3,
              "lossRate": 0,
              "cleanSheets": 7,
              "cleanSheetRate": 0.7,
              "failedToScore": 2,
              "failedToScoreRate": 0.2,
              "goalDiffs": [
                1,
                1,
                3,
                1,
                4,
                0,
                2,
                0,
                0,
                3
              ],
              "goalDiffPerMatch": 1.5
            },
            "worldCupStats": {
              "worldCupMatches": 204,
              "worldCupWins": 128,
              "worldCupDraws": 45,
              "worldCupLosses": 31,
              "worldCupWinRate": 0.6274509803921569,
              "worldCupGoalsFor": 431,
              "worldCupGoalsAgainst": 159
            },
            "currentTournamentStats": {
              "tournamentMatches": 6,
              "tournamentWins": 5,
              "tournamentDraws": 1,
              "tournamentLosses": 0,
              "tournamentPoints": 16,
              "tournamentGoalsFor": 11,
              "tournamentGoalsAgainst": 1,
              "tournamentGoalDiff": 10,
              "tournamentWinRate": 0.8333333333333334
            },
            "styleTags": [
              "防守稳健",
              "大赛经验丰富",
              "当届势头强"
            ],
            "strengths": [
              "排名实力",
              "大赛经验",
              "当届势头"
            ],
            "weaknesses": [],
            "keyInsights": [
              "Spain 是夺冠热门之一"
            ],
            "dataConfidence": 1,
            "dataWarnings": [],
            "analysisDate": "2026-07-12"
          }
        },
        {
          "matchId": "semiFinal_02",
          "stage": "semiFinal",
          "homeTeamId": "ARG",
          "awayTeamId": "ENG",
          "expectedGoals": {
            "home": 1.91,
            "away": 1.34
          },
          "advance": {
            "ARG": 0.6853,
            "ENG": 0.3147
          },
          "predictedWinnerTeamId": "ARG",
          "confidence": 0.757,
          "homeAnalysis": {
            "teamId": "ARG",
            "teamName": "Argentina",
            "powerScore": 86.31,
            "rankingStrength": 100,
            "formIndex": 79,
            "attackIndex": 81.64,
            "defenseIndex": 73.72,
            "worldCupExperienceIndex": 84.94,
            "momentumIndex": 98.06,
            "stabilityIndex": 82.51,
            "darkHorseIndex": 21.64,
            "upsetRisk": 15.32,
            "recentStats": {
              "matches": 10,
              "wins": 10,
              "draws": 0,
              "losses": 0,
              "goalsFor": 28,
              "goalsAgainst": 6,
              "goalDiff": 22,
              "avgGoalsFor": 2.8,
              "avgGoalsAgainst": 0.6,
              "winRate": 1,
              "drawRate": 0,
              "lossRate": 0,
              "cleanSheets": 6,
              "cleanSheetRate": 0.6,
              "failedToScore": 0,
              "failedToScoreRate": 0,
              "goalDiffs": [
                1,
                1,
                2,
                2,
                3,
                3,
                2,
                5,
                1,
                2
              ],
              "goalDiffPerMatch": 2.2
            },
            "worldCupStats": {
              "worldCupMatches": 265,
              "worldCupWins": 151,
              "worldCupDraws": 61,
              "worldCupLosses": 53,
              "worldCupWinRate": 0.569811320754717,
              "worldCupGoalsFor": 462,
              "worldCupGoalsAgainst": 252
            },
            "currentTournamentStats": {
              "tournamentMatches": 6,
              "tournamentWins": 6,
              "tournamentDraws": 0,
              "tournamentLosses": 0,
              "tournamentPoints": 18,
              "tournamentGoalsFor": 17,
              "tournamentGoalsAgainst": 6,
              "tournamentGoalDiff": 11,
              "tournamentWinRate": 1
            },
            "styleTags": [
              "进攻强队",
              "状态火热",
              "大赛经验丰富",
              "当届势头强"
            ],
            "strengths": [
              "排名实力",
              "当届势头",
              "大赛经验"
            ],
            "weaknesses": [],
            "keyInsights": [
              "Argentina 是夺冠热门之一"
            ],
            "dataConfidence": 1,
            "dataWarnings": [],
            "analysisDate": "2026-07-12"
          },
          "awayAnalysis": {
            "teamId": "ENG",
            "teamName": "England",
            "powerScore": 74.28,
            "rankingStrength": 90.56,
            "formIndex": 60,
            "attackIndex": 56.06,
            "defenseIndex": 74.04,
            "worldCupExperienceIndex": 83.44,
            "momentumIndex": 83.61,
            "stabilityIndex": 75.46,
            "darkHorseIndex": 19.93,
            "upsetRisk": 26.42,
            "recentStats": {
              "matches": 10,
              "wins": 7,
              "draws": 2,
              "losses": 1,
              "goalsFor": 18,
              "goalsAgainst": 7,
              "goalDiff": 11,
              "avgGoalsFor": 1.8,
              "avgGoalsAgainst": 0.7,
              "winRate": 0.7,
              "drawRate": 0.2,
              "lossRate": 0.1,
              "cleanSheets": 5,
              "cleanSheetRate": 0.5,
              "failedToScore": 2,
              "failedToScoreRate": 0.2,
              "goalDiffs": [
                1,
                1,
                2,
                0,
                2,
                3,
                1,
                -1,
                0,
                2
              ],
              "goalDiffPerMatch": 1.1
            },
            "worldCupStats": {
              "worldCupMatches": 207,
              "worldCupWins": 126,
              "worldCupDraws": 50,
              "worldCupLosses": 31,
              "worldCupWinRate": 0.6086956521739131,
              "worldCupGoalsFor": 442,
              "worldCupGoalsAgainst": 140
            },
            "currentTournamentStats": {
              "tournamentMatches": 6,
              "tournamentWins": 5,
              "tournamentDraws": 1,
              "tournamentLosses": 0,
              "tournamentPoints": 16,
              "tournamentGoalsFor": 13,
              "tournamentGoalsAgainst": 6,
              "tournamentGoalDiff": 7,
              "tournamentWinRate": 0.8333333333333334
            },
            "styleTags": [
              "大赛经验丰富",
              "当届势头强"
            ],
            "strengths": [
              "排名实力",
              "当届势头",
              "大赛经验"
            ],
            "weaknesses": [],
            "keyInsights": [
              "England 是夺冠热门之一"
            ],
            "dataConfidence": 1,
            "dataWarnings": [],
            "analysisDate": "2026-07-12"
          }
        }
      ],
      "finalCandidates": [
        {
          "pair": "ARG_vs_FRA",
          "probability": 0.3733
        },
        {
          "pair": "ARG_vs_ESP",
          "probability": 0.2865
        },
        {
          "pair": "ENG_vs_FRA",
          "probability": 0.1922
        },
        {
          "pair": "ENG_vs_ESP",
          "probability": 0.148
        }
      ],
      "futureMatchSkeleton": {
        "currentStage": "semiFinal",
        "semiFinals": [
          {
            "matchId": "semiFinal_01",
            "stage": "semiFinal",
            "status": "scheduled_or_projected",
            "homeTeamId": "FRA",
            "awayTeamId": "ESP",
            "predictedWinnerTeamId": "FRA",
            "homeAdvance": 0.5866,
            "awayAdvance": 0.4134
          },
          {
            "matchId": "semiFinal_02",
            "stage": "semiFinal",
            "status": "scheduled_or_projected",
            "homeTeamId": "ARG",
            "awayTeamId": "ENG",
            "predictedWinnerTeamId": "ARG",
            "homeAdvance": 0.6853,
            "awayAdvance": 0.3147
          }
        ],
        "final": {
          "stage": "final",
          "status": "awaiting_semifinal_winners",
          "dateWindow": "2026-07-19",
          "candidatePairs": [
            {
              "pair": "ARG_vs_FRA",
              "probability": 0.3733
            },
            {
              "pair": "ARG_vs_ESP",
              "probability": 0.2865
            },
            {
              "pair": "ENG_vs_FRA",
              "probability": 0.1922
            },
            {
              "pair": "ENG_vs_ESP",
              "probability": 0.148
            }
          ]
        },
        "thirdPlace": {
          "stage": "thirdPlace",
          "status": "awaiting_semifinal_losers",
          "dateWindow": "2026-07-18"
        }
      },
      "dataWarnings": {
        "sourceWarnings": [],
        "modelWarnings": [
          "Current bracket is extracted from known knockout matches; future semifinal/final paths depend on remaining results.",
          "Ranking data is manually maintained; keep source and confidence labels visible in UI."
        ]
      },
      "sourceFacts": {
        "manualResultOverridesApplied": 2,
        "dataWarnings": []
      },
      "topDarkHorses": [
        {
          "teamId": "ARG",
          "teamName": "Argentina",
          "darkHorseIndex": 21.64,
          "upsetRisk": 15.32,
          "powerScore": 86.31
        },
        {
          "teamId": "FRA",
          "teamName": "France",
          "darkHorseIndex": 21.26,
          "upsetRisk": 18.78,
          "powerScore": 82.44
        },
        {
          "teamId": "ESP",
          "teamName": "Spain",
          "darkHorseIndex": 20.58,
          "upsetRisk": 22.24,
          "powerScore": 77.58
        },
        {
          "teamId": "ENG",
          "teamName": "England",
          "darkHorseIndex": 19.93,
          "upsetRisk": 26.42,
          "powerScore": 74.28
        }
      ]
    },
    "headline": {
      "title": "世界杯半决赛前瞻：阿根廷与法国领跑夺冠热门",
      "subtitle": "阿根廷以38.4%的夺冠概率领先，法国紧随其后"
    },
    "championInsight": {
      "teamId": "ARG",
      "probability": 0.384,
      "summary": "阿根廷凭借强大的进攻火力、稳定的状态和丰富的大赛经验成为夺冠最大热门",
      "keyReasons": [
        "10场比赛全胜，场均进球2.8个",
        "当届势头指数高达98.06",
        "世界杯经验丰富，历史胜率超过56%"
      ]
    },
    "matchInsights": [
      {
        "matchId": "semiFinal_01",
        "match": "FRA vs ESP",
        "title": "法西对决：法国进攻占优",
        "prediction": "法国以58.7%的概率晋级决赛",
        "keyFactors": [
          "法国近期10场9胜，进攻火力强劲",
          "西班牙防守稳健，但进攻相对乏力",
          "法国当届势头指数97.78高于西班牙的83.89"
        ],
        "fanTakeaway": "法国的进攻火力可能成为决定性因素，但西班牙的防守不容小觑"
      },
      {
        "matchId": "semiFinal_02",
        "match": "ARG vs ENG",
        "title": "阿英大战：阿根廷状态火热",
        "prediction": "阿根廷以68.5%的概率晋级决赛",
        "keyFactors": [
          "阿根廷10场全胜，状态极佳",
          "英格兰近期表现不稳定，有1场失利",
          "阿根廷进攻火力场均2.8球，远超英格兰的1.8球"
        ],
        "fanTakeaway": "阿根廷的火热状态和强大进攻将是他们晋级的关键"
      }
    ],
    "finalPathInsights": [
      {
        "path": "ARG_vs_FRA",
        "probability": 0.3733,
        "summary": "最可能的决赛对阵，两支传统强队将争夺冠军"
      },
      {
        "path": "ARG_vs_ESP",
        "probability": 0.2865,
        "summary": "阿根廷与西班牙的决赛将是一场攻防对决"
      },
      {
        "path": "ENG_vs_FRA",
        "probability": 0.1922,
        "summary": "英法决赛将是欧洲强队之间的较量"
      },
      {
        "path": "ENG_vs_ESP",
        "probability": 0.148,
        "summary": "可能性最低的决赛对阵，但两支欧洲球队都有实力创造惊喜"
      }
    ],
    "darkHorseInsights": [
      {
        "teamId": "ARG",
        "summary": "阿根廷虽然是最热门球队，但黑马指数21.64显示仍有爆冷可能"
      },
      {
        "teamId": "FRA",
        "summary": "法国黑马指数21.26，18.78%的爆冷风险不容忽视"
      },
      {
        "teamId": "ESP",
        "summary": "西班牙黑马指数20.58，22.24%的爆冷风险主要来自防守优势"
      },
      {
        "teamId": "ENG",
        "summary": "英格兰黑马指数19.93，26.42%的爆冷风险最高，但大赛经验丰富"
      }
    ],
    "riskNotes": [
      "当前淘汰赛阶段数据基于已知比赛结果，未来半决赛和决赛路径取决于剩余比赛结果",
      "排名数据为人工维护，请确保在UI中显示来源和置信度标签",
      "所有球队都有爆冷可能，尤其是黑马指数较高的球队",
      "Current bracket is extracted from known knockout matches; future semifinal/final paths depend on remaining results.",
      "Ranking data is manually maintained; keep source and confidence labels visible in UI.",
      "Manual result overrides applied: 2.",
      "Probabilities are model outputs, not guaranteed results."
    ],
    "frontendCards": [
      {
        "type": "champion",
        "title": "夺冠热门",
        "content": "阿根廷以38.4%的夺冠概率领跑，法国以28.6%紧随其后"
      },
      {
        "type": "match",
        "title": "半决赛看点",
        "content": "阿根廷vs英格兰：阿根廷68.5%概率晋级；法国vs西班牙：法国58.7%概率晋级"
      },
      {
        "type": "final",
        "title": "最可能决赛",
        "content": "阿根廷vs法国（37.3%概率）将是最可能的决赛对阵"
      },
      {
        "type": "darkHorse",
        "title": "黑马潜力",
        "content": "英格兰虽然黑马指数最低，但爆冷风险最高（26.42%）"
      }
    ]
  },
  "dataset": {
    "teams": [
      {
        "id": "ALG",
        "name": "Algeria",
        "nameCn": "阿尔及利亚",
        "fifaCode": "ALG",
        "confederation": "CAF",
        "flag": "🇩🇿",
        "source": "team_aliases"
      },
      {
        "id": "ARG",
        "name": "Argentina",
        "nameCn": "阿根廷",
        "fifaCode": "ARG",
        "confederation": "CONMEBOL",
        "flag": "🇦🇷",
        "source": "team_aliases"
      },
      {
        "id": "AUS",
        "name": "Australia",
        "nameCn": "澳大利亚",
        "fifaCode": "AUS",
        "confederation": "AFC",
        "flag": "🇦🇺",
        "source": "team_aliases"
      },
      {
        "id": "AUT",
        "name": "Austria",
        "nameCn": "奥地利",
        "fifaCode": "AUT",
        "confederation": "UEFA",
        "flag": "🇦🇹",
        "source": "team_aliases"
      },
      {
        "id": "BEL",
        "name": "Belgium",
        "nameCn": "比利时",
        "fifaCode": "BEL",
        "confederation": "UEFA",
        "flag": "🇧🇪",
        "source": "team_aliases"
      },
      {
        "id": "BIH",
        "name": "Bosnia and Herzegovina",
        "nameCn": "波黑",
        "fifaCode": "BIH",
        "confederation": "UEFA",
        "flag": "🇧🇦",
        "source": "team_aliases"
      },
      {
        "id": "BRA",
        "name": "Brazil",
        "nameCn": "巴西",
        "fifaCode": "BRA",
        "confederation": "CONMEBOL",
        "flag": "🇧🇷",
        "source": "team_aliases"
      },
      {
        "id": "CAN",
        "name": "Canada",
        "nameCn": "加拿大",
        "fifaCode": "CAN",
        "confederation": "CONCACAF",
        "flag": "🇨🇦",
        "source": "team_aliases"
      },
      {
        "id": "CPV",
        "name": "Cape Verde",
        "nameCn": "佛得角",
        "fifaCode": "CPV",
        "confederation": "CAF",
        "flag": "🇨🇻",
        "source": "team_aliases"
      },
      {
        "id": "COL",
        "name": "Colombia",
        "nameCn": "哥伦比亚",
        "fifaCode": "COL",
        "confederation": "CONMEBOL",
        "flag": "🇨🇴",
        "source": "team_aliases"
      },
      {
        "id": "CRO",
        "name": "Croatia",
        "nameCn": "克罗地亚",
        "fifaCode": "CRO",
        "confederation": "UEFA",
        "flag": "🇭🇷",
        "source": "team_aliases"
      },
      {
        "id": "CUW",
        "name": "Curaçao",
        "nameCn": "库拉索",
        "fifaCode": "CUW",
        "confederation": "CONCACAF",
        "flag": "🇨🇼",
        "source": "team_aliases"
      },
      {
        "id": "CZE",
        "name": "Czech Republic",
        "nameCn": "捷克",
        "fifaCode": "CZE",
        "confederation": "UEFA",
        "flag": "🇨🇿",
        "source": "team_aliases"
      },
      {
        "id": "COD",
        "name": "DR Congo",
        "nameCn": "刚果民主共和国",
        "fifaCode": "COD",
        "confederation": "CAF",
        "flag": "🇨🇩",
        "source": "team_aliases"
      },
      {
        "id": "ECU",
        "name": "Ecuador",
        "nameCn": "厄瓜多尔",
        "fifaCode": "ECU",
        "confederation": "CONMEBOL",
        "flag": "🇪🇨",
        "source": "team_aliases"
      },
      {
        "id": "EGY",
        "name": "Egypt",
        "nameCn": "埃及",
        "fifaCode": "EGY",
        "confederation": "CAF",
        "flag": "🇪🇬",
        "source": "team_aliases"
      },
      {
        "id": "ENG",
        "name": "England",
        "nameCn": "英格兰",
        "fifaCode": "ENG",
        "confederation": "UEFA",
        "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
        "source": "team_aliases"
      },
      {
        "id": "FRA",
        "name": "France",
        "nameCn": "法国",
        "fifaCode": "FRA",
        "confederation": "UEFA",
        "flag": "🇫🇷",
        "source": "team_aliases"
      },
      {
        "id": "GER",
        "name": "Germany",
        "nameCn": "德国",
        "fifaCode": "GER",
        "confederation": "UEFA",
        "flag": "🇩🇪",
        "source": "team_aliases"
      },
      {
        "id": "GHA",
        "name": "Ghana",
        "nameCn": "加纳",
        "fifaCode": "GHA",
        "confederation": "CAF",
        "flag": "🇬🇭",
        "source": "team_aliases"
      },
      {
        "id": "HAI",
        "name": "Haiti",
        "nameCn": "海地",
        "fifaCode": "HAI",
        "confederation": "CONCACAF",
        "flag": "🇭🇹",
        "source": "team_aliases"
      },
      {
        "id": "IRN",
        "name": "Iran",
        "nameCn": "伊朗",
        "fifaCode": "IRN",
        "confederation": "AFC",
        "flag": "🇮🇷",
        "source": "team_aliases"
      },
      {
        "id": "IRQ",
        "name": "Iraq",
        "nameCn": "伊拉克",
        "fifaCode": "IRQ",
        "confederation": "AFC",
        "flag": "🇮🇶",
        "source": "team_aliases"
      },
      {
        "id": "CIV",
        "name": "Ivory Coast",
        "nameCn": "科特迪瓦",
        "fifaCode": "CIV",
        "confederation": "CAF",
        "flag": "🇨🇮",
        "source": "team_aliases"
      },
      {
        "id": "JPN",
        "name": "Japan",
        "nameCn": "日本",
        "fifaCode": "JPN",
        "confederation": "AFC",
        "flag": "🇯🇵",
        "source": "team_aliases"
      },
      {
        "id": "JOR",
        "name": "Jordan",
        "nameCn": "约旦",
        "fifaCode": "JOR",
        "confederation": "AFC",
        "flag": "🇯🇴",
        "source": "team_aliases"
      },
      {
        "id": "MEX",
        "name": "Mexico",
        "nameCn": "墨西哥",
        "fifaCode": "MEX",
        "confederation": "CONCACAF",
        "flag": "🇲🇽",
        "source": "team_aliases"
      },
      {
        "id": "MAR",
        "name": "Morocco",
        "nameCn": "摩洛哥",
        "fifaCode": "MAR",
        "confederation": "CAF",
        "flag": "🇲🇦",
        "source": "team_aliases"
      },
      {
        "id": "NED",
        "name": "Netherlands",
        "nameCn": "荷兰",
        "fifaCode": "NED",
        "confederation": "UEFA",
        "flag": "🇳🇱",
        "source": "team_aliases"
      },
      {
        "id": "NZL",
        "name": "New Zealand",
        "nameCn": "新西兰",
        "fifaCode": "NZL",
        "confederation": "OFC",
        "flag": "🇳🇿",
        "source": "team_aliases"
      },
      {
        "id": "NOR",
        "name": "Norway",
        "nameCn": "挪威",
        "fifaCode": "NOR",
        "confederation": "UEFA",
        "flag": "🇳🇴",
        "source": "team_aliases"
      },
      {
        "id": "PAN",
        "name": "Panama",
        "nameCn": "巴拿马",
        "fifaCode": "PAN",
        "confederation": "CONCACAF",
        "flag": "🇵🇦",
        "source": "team_aliases"
      },
      {
        "id": "PAR",
        "name": "Paraguay",
        "nameCn": "巴拉圭",
        "fifaCode": "PAR",
        "confederation": "CONMEBOL",
        "flag": "🇵🇾",
        "source": "team_aliases"
      },
      {
        "id": "POR",
        "name": "Portugal",
        "nameCn": "葡萄牙",
        "fifaCode": "POR",
        "confederation": "UEFA",
        "flag": "🇵🇹",
        "source": "team_aliases"
      },
      {
        "id": "QAT",
        "name": "Qatar",
        "nameCn": "卡塔尔",
        "fifaCode": "QAT",
        "confederation": "AFC",
        "flag": "🇶🇦",
        "source": "team_aliases"
      },
      {
        "id": "KSA",
        "name": "Saudi Arabia",
        "nameCn": "沙特阿拉伯",
        "fifaCode": "KSA",
        "confederation": "AFC",
        "flag": "🇸🇦",
        "source": "team_aliases"
      },
      {
        "id": "SCO",
        "name": "Scotland",
        "nameCn": "苏格兰",
        "fifaCode": "SCO",
        "confederation": "UEFA",
        "flag": "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
        "source": "team_aliases"
      },
      {
        "id": "SEN",
        "name": "Senegal",
        "nameCn": "塞内加尔",
        "fifaCode": "SEN",
        "confederation": "CAF",
        "flag": "🇸🇳",
        "source": "team_aliases"
      },
      {
        "id": "RSA",
        "name": "South Africa",
        "nameCn": "南非",
        "fifaCode": "RSA",
        "confederation": "CAF",
        "flag": "🇿🇦",
        "source": "team_aliases"
      },
      {
        "id": "KOR",
        "name": "South Korea",
        "nameCn": "韩国",
        "fifaCode": "KOR",
        "confederation": "AFC",
        "flag": "🇰🇷",
        "source": "team_aliases"
      },
      {
        "id": "ESP",
        "name": "Spain",
        "nameCn": "西班牙",
        "fifaCode": "ESP",
        "confederation": "UEFA",
        "flag": "🇪🇸",
        "source": "team_aliases"
      },
      {
        "id": "SWE",
        "name": "Sweden",
        "nameCn": "瑞典",
        "fifaCode": "SWE",
        "confederation": "UEFA",
        "flag": "🇸🇪",
        "source": "team_aliases"
      },
      {
        "id": "SUI",
        "name": "Switzerland",
        "nameCn": "瑞士",
        "fifaCode": "SUI",
        "confederation": "UEFA",
        "flag": "🇨🇭",
        "source": "team_aliases"
      },
      {
        "id": "TUN",
        "name": "Tunisia",
        "nameCn": "突尼斯",
        "fifaCode": "TUN",
        "confederation": "CAF",
        "flag": "🇹🇳",
        "source": "team_aliases"
      },
      {
        "id": "TUR",
        "name": "Turkey",
        "nameCn": "土耳其",
        "fifaCode": "TUR",
        "confederation": "UEFA",
        "flag": "🇹🇷",
        "source": "team_aliases"
      },
      {
        "id": "USA",
        "name": "United States",
        "nameCn": "美国",
        "fifaCode": "USA",
        "confederation": "CONCACAF",
        "flag": "🇺🇸",
        "source": "team_aliases"
      },
      {
        "id": "URU",
        "name": "Uruguay",
        "nameCn": "乌拉圭",
        "fifaCode": "URU",
        "confederation": "CONMEBOL",
        "flag": "🇺🇾",
        "source": "team_aliases"
      },
      {
        "id": "UZB",
        "name": "Uzbekistan",
        "nameCn": "乌兹别克斯坦",
        "fifaCode": "UZB",
        "confederation": "AFC",
        "flag": "🇺🇿",
        "source": "team_aliases"
      }
    ],
    "groups": [
      {
        "id": "G_A",
        "name": "Group A",
        "teamIds": [
          "MEX",
          "RSA",
          "KOR",
          "CZE"
        ],
        "source": "tiyufun_standings_manual_verified"
      },
      {
        "id": "G_B",
        "name": "Group B",
        "teamIds": [
          "SUI",
          "CAN",
          "BIH",
          "QAT"
        ],
        "source": "tiyufun_standings_manual_verified"
      },
      {
        "id": "G_C",
        "name": "Group C",
        "teamIds": [
          "BRA",
          "MAR",
          "SCO",
          "HAI"
        ],
        "source": "tiyufun_standings_manual_verified"
      },
      {
        "id": "G_D",
        "name": "Group D",
        "teamIds": [
          "USA",
          "AUS",
          "PAR",
          "TUR"
        ],
        "source": "tiyufun_standings_manual_verified"
      },
      {
        "id": "G_E",
        "name": "Group E",
        "teamIds": [
          "GER",
          "CIV",
          "ECU",
          "CUW"
        ],
        "source": "tiyufun_standings_manual_verified"
      },
      {
        "id": "G_F",
        "name": "Group F",
        "teamIds": [
          "NED",
          "JPN",
          "SWE",
          "TUN"
        ],
        "source": "tiyufun_standings_manual_verified"
      },
      {
        "id": "G_G",
        "name": "Group G",
        "teamIds": [
          "BEL",
          "EGY",
          "IRN",
          "NZL"
        ],
        "source": "tiyufun_standings_manual_verified"
      },
      {
        "id": "G_H",
        "name": "Group H",
        "teamIds": [
          "ESP",
          "CPV",
          "URU",
          "KSA"
        ],
        "source": "tiyufun_standings_manual_verified"
      },
      {
        "id": "G_I",
        "name": "Group I",
        "teamIds": [
          "FRA",
          "NOR",
          "SEN",
          "IRQ"
        ],
        "source": "tiyufun_standings_manual_verified"
      },
      {
        "id": "G_J",
        "name": "Group J",
        "teamIds": [
          "ARG",
          "AUT",
          "ALG",
          "JOR"
        ],
        "source": "tiyufun_standings_manual_verified"
      },
      {
        "id": "G_K",
        "name": "Group K",
        "teamIds": [
          "COL",
          "POR",
          "COD",
          "UZB"
        ],
        "source": "tiyufun_standings_manual_verified"
      },
      {
        "id": "G_L",
        "name": "Group L",
        "teamIds": [
          "ENG",
          "CRO",
          "GHA",
          "PAN"
        ],
        "source": "tiyufun_standings_manual_verified"
      }
    ],
    "fixtures": {
      "tournament": "FIFA World Cup 2026",
      "format": "group + knockout",
      "groupCount": 12,
      "teamsPerGroup": 4,
      "groupStageQualifiers": 2,
      "bestThirdPlaceCount": 8,
      "knockoutTeams": 32,
      "source": "fixtures_seed"
    },
    "rankings": [
      {
        "teamId": "ARG",
        "fifaRank": 1,
        "eloRating": 2180,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "FRA",
        "fifaRank": 2,
        "eloRating": 2150,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "ESP",
        "fifaRank": 3,
        "eloRating": 2120,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "ENG",
        "fifaRank": 4,
        "eloRating": 2100,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "BRA",
        "fifaRank": 5,
        "eloRating": 2080,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "BEL",
        "fifaRank": 6,
        "eloRating": 2050,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "NED",
        "fifaRank": 7,
        "eloRating": 2030,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "POR",
        "fifaRank": 8,
        "eloRating": 2010,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "COL",
        "fifaRank": 9,
        "eloRating": 1990,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "GER",
        "fifaRank": 10,
        "eloRating": 1980,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "URU",
        "fifaRank": 11,
        "eloRating": 1960,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "CRO",
        "fifaRank": 12,
        "eloRating": 1940,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "MEX",
        "fifaRank": 13,
        "eloRating": 1920,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "USA",
        "fifaRank": 14,
        "eloRating": 1900,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "SEN",
        "fifaRank": 15,
        "eloRating": 1880,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "JPN",
        "fifaRank": 16,
        "eloRating": 1860,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "MAR",
        "fifaRank": 17,
        "eloRating": 1840,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "IRN",
        "fifaRank": 18,
        "eloRating": 1820,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "KOR",
        "fifaRank": 19,
        "eloRating": 1800,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "ECU",
        "fifaRank": 20,
        "eloRating": 1790,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "AUT",
        "fifaRank": 21,
        "eloRating": 1780,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "AUS",
        "fifaRank": 22,
        "eloRating": 1770,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "SUI",
        "fifaRank": 23,
        "eloRating": 1760,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "TUR",
        "fifaRank": 24,
        "eloRating": 1750,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "CZE",
        "fifaRank": 25,
        "eloRating": 1740,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "NOR",
        "fifaRank": 26,
        "eloRating": 1730,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "SCO",
        "fifaRank": 27,
        "eloRating": 1720,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "CIV",
        "fifaRank": 28,
        "eloRating": 1710,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "EGY",
        "fifaRank": 29,
        "eloRating": 1700,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "ALG",
        "fifaRank": 30,
        "eloRating": 1690,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "GHA",
        "fifaRank": 31,
        "eloRating": 1680,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "CAN",
        "fifaRank": 32,
        "eloRating": 1670,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "QAT",
        "fifaRank": 33,
        "eloRating": 1660,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "KSA",
        "fifaRank": 34,
        "eloRating": 1650,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "PAR",
        "fifaRank": 35,
        "eloRating": 1640,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "TUN",
        "fifaRank": 36,
        "eloRating": 1630,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "BIH",
        "fifaRank": 37,
        "eloRating": 1620,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "SWE",
        "fifaRank": 38,
        "eloRating": 1610,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "PAN",
        "fifaRank": 39,
        "eloRating": 1600,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "UZB",
        "fifaRank": 40,
        "eloRating": 1590,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "CPV",
        "fifaRank": 41,
        "eloRating": 1580,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "COD",
        "fifaRank": 42,
        "eloRating": 1570,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "CUW",
        "fifaRank": 43,
        "eloRating": 1560,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "HAI",
        "fifaRank": 44,
        "eloRating": 1550,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "NZL",
        "fifaRank": 45,
        "eloRating": 1540,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "JOR",
        "fifaRank": 46,
        "eloRating": 1530,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "IRQ",
        "fifaRank": 47,
        "eloRating": 1520,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      },
      {
        "teamId": "RSA",
        "fifaRank": 48,
        "eloRating": 1510,
        "rankingDate": "2026-07-01",
        "source": "rankings_manual"
      }
    ],
    "matches": [
      {
        "date": "2026-06-11",
        "homeTeamId": "MEX",
        "awayTeamId": "RSA",
        "homeGoals": 2,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-11",
        "homeTeamId": "KOR",
        "awayTeamId": "CZE",
        "homeGoals": 2,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-12",
        "homeTeamId": "CAN",
        "awayTeamId": "BIH",
        "homeGoals": 1,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-12",
        "homeTeamId": "USA",
        "awayTeamId": "PAR",
        "homeGoals": 4,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-13",
        "homeTeamId": "QAT",
        "awayTeamId": "SUI",
        "homeGoals": 1,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-13",
        "homeTeamId": "BRA",
        "awayTeamId": "MAR",
        "homeGoals": 1,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-13",
        "homeTeamId": "HAI",
        "awayTeamId": "SCO",
        "homeGoals": 0,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-13",
        "homeTeamId": "AUS",
        "awayTeamId": "TUR",
        "homeGoals": 2,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-14",
        "homeTeamId": "GER",
        "awayTeamId": "CUW",
        "homeGoals": 7,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-14",
        "homeTeamId": "CIV",
        "awayTeamId": "ECU",
        "homeGoals": 1,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-14",
        "homeTeamId": "NED",
        "awayTeamId": "JPN",
        "homeGoals": 2,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-14",
        "homeTeamId": "SWE",
        "awayTeamId": "TUN",
        "homeGoals": 5,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-15",
        "homeTeamId": "BEL",
        "awayTeamId": "EGY",
        "homeGoals": 1,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-15",
        "homeTeamId": "IRN",
        "awayTeamId": "NZL",
        "homeGoals": 2,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-15",
        "homeTeamId": "ESP",
        "awayTeamId": "CPV",
        "homeGoals": 0,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-15",
        "homeTeamId": "KSA",
        "awayTeamId": "URU",
        "homeGoals": 1,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-16",
        "homeTeamId": "FRA",
        "awayTeamId": "SEN",
        "homeGoals": 3,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-16",
        "homeTeamId": "IRQ",
        "awayTeamId": "NOR",
        "homeGoals": 1,
        "awayGoals": 4,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-16",
        "homeTeamId": "ARG",
        "awayTeamId": "ALG",
        "homeGoals": 3,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-16",
        "homeTeamId": "AUT",
        "awayTeamId": "JOR",
        "homeGoals": 3,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-17",
        "homeTeamId": "POR",
        "awayTeamId": "COD",
        "homeGoals": 1,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-17",
        "homeTeamId": "UZB",
        "awayTeamId": "COL",
        "homeGoals": 1,
        "awayGoals": 3,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-17",
        "homeTeamId": "ENG",
        "awayTeamId": "CRO",
        "homeGoals": 4,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-17",
        "homeTeamId": "GHA",
        "awayTeamId": "PAN",
        "homeGoals": 1,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-18",
        "homeTeamId": "CZE",
        "awayTeamId": "RSA",
        "homeGoals": 1,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-18",
        "homeTeamId": "MEX",
        "awayTeamId": "KOR",
        "homeGoals": 1,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-18",
        "homeTeamId": "SUI",
        "awayTeamId": "BIH",
        "homeGoals": 4,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-18",
        "homeTeamId": "CAN",
        "awayTeamId": "QAT",
        "homeGoals": 6,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-19",
        "homeTeamId": "SCO",
        "awayTeamId": "MAR",
        "homeGoals": 0,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-19",
        "homeTeamId": "BRA",
        "awayTeamId": "HAI",
        "homeGoals": 3,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-19",
        "homeTeamId": "USA",
        "awayTeamId": "AUS",
        "homeGoals": 2,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-19",
        "homeTeamId": "TUR",
        "awayTeamId": "PAR",
        "homeGoals": 0,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-20",
        "homeTeamId": "GER",
        "awayTeamId": "CIV",
        "homeGoals": 2,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-20",
        "homeTeamId": "ECU",
        "awayTeamId": "CUW",
        "homeGoals": 0,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-20",
        "homeTeamId": "NED",
        "awayTeamId": "SWE",
        "homeGoals": 5,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-20",
        "homeTeamId": "TUN",
        "awayTeamId": "JPN",
        "homeGoals": 0,
        "awayGoals": 4,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-21",
        "homeTeamId": "BEL",
        "awayTeamId": "IRN",
        "homeGoals": 0,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-21",
        "homeTeamId": "NZL",
        "awayTeamId": "EGY",
        "homeGoals": 1,
        "awayGoals": 3,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-21",
        "homeTeamId": "ESP",
        "awayTeamId": "KSA",
        "homeGoals": 4,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-21",
        "homeTeamId": "URU",
        "awayTeamId": "CPV",
        "homeGoals": 2,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-22",
        "homeTeamId": "FRA",
        "awayTeamId": "IRQ",
        "homeGoals": 3,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-22",
        "homeTeamId": "NOR",
        "awayTeamId": "SEN",
        "homeGoals": 3,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-22",
        "homeTeamId": "ARG",
        "awayTeamId": "AUT",
        "homeGoals": 2,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-22",
        "homeTeamId": "JOR",
        "awayTeamId": "ALG",
        "homeGoals": 1,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-23",
        "homeTeamId": "POR",
        "awayTeamId": "UZB",
        "homeGoals": 5,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-23",
        "homeTeamId": "COL",
        "awayTeamId": "COD",
        "homeGoals": 1,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-23",
        "homeTeamId": "ENG",
        "awayTeamId": "GHA",
        "homeGoals": 0,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-23",
        "homeTeamId": "PAN",
        "awayTeamId": "CRO",
        "homeGoals": 0,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-24",
        "homeTeamId": "MEX",
        "awayTeamId": "CZE",
        "homeGoals": 3,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-24",
        "homeTeamId": "RSA",
        "awayTeamId": "KOR",
        "homeGoals": 1,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-24",
        "homeTeamId": "CAN",
        "awayTeamId": "SUI",
        "homeGoals": 1,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-24",
        "homeTeamId": "BIH",
        "awayTeamId": "QAT",
        "homeGoals": 3,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-24",
        "homeTeamId": "SCO",
        "awayTeamId": "BRA",
        "homeGoals": 0,
        "awayGoals": 3,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-24",
        "homeTeamId": "MAR",
        "awayTeamId": "HAI",
        "homeGoals": 4,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-25",
        "homeTeamId": "USA",
        "awayTeamId": "TUR",
        "homeGoals": 2,
        "awayGoals": 3,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-25",
        "homeTeamId": "PAR",
        "awayTeamId": "AUS",
        "homeGoals": 0,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-25",
        "homeTeamId": "CUW",
        "awayTeamId": "CIV",
        "homeGoals": 0,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-25",
        "homeTeamId": "ECU",
        "awayTeamId": "GER",
        "homeGoals": 2,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-25",
        "homeTeamId": "JPN",
        "awayTeamId": "SWE",
        "homeGoals": 1,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-25",
        "homeTeamId": "TUN",
        "awayTeamId": "NED",
        "homeGoals": 1,
        "awayGoals": 3,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-26",
        "homeTeamId": "EGY",
        "awayTeamId": "IRN",
        "homeGoals": 1,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-26",
        "homeTeamId": "NZL",
        "awayTeamId": "BEL",
        "homeGoals": 1,
        "awayGoals": 5,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-26",
        "homeTeamId": "CPV",
        "awayTeamId": "KSA",
        "homeGoals": 0,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-26",
        "homeTeamId": "URU",
        "awayTeamId": "ESP",
        "homeGoals": 0,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-26",
        "homeTeamId": "NOR",
        "awayTeamId": "FRA",
        "homeGoals": 1,
        "awayGoals": 4,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-26",
        "homeTeamId": "SEN",
        "awayTeamId": "IRQ",
        "homeGoals": 5,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-27",
        "homeTeamId": "ALG",
        "awayTeamId": "AUT",
        "homeGoals": 3,
        "awayGoals": 3,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-27",
        "homeTeamId": "JOR",
        "awayTeamId": "ARG",
        "homeGoals": 1,
        "awayGoals": 3,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-27",
        "homeTeamId": "COL",
        "awayTeamId": "POR",
        "homeGoals": 0,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-27",
        "homeTeamId": "COD",
        "awayTeamId": "UZB",
        "homeGoals": 3,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-27",
        "homeTeamId": "PAN",
        "awayTeamId": "ENG",
        "homeGoals": 0,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-27",
        "homeTeamId": "CRO",
        "awayTeamId": "GHA",
        "homeGoals": 2,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-28",
        "homeTeamId": "RSA",
        "awayTeamId": "CAN",
        "homeGoals": 0,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-29",
        "homeTeamId": "BRA",
        "awayTeamId": "JPN",
        "homeGoals": 2,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-29",
        "homeTeamId": "GER",
        "awayTeamId": "PAR",
        "homeGoals": 1,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-29",
        "homeTeamId": "NED",
        "awayTeamId": "MAR",
        "homeGoals": 1,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-30",
        "homeTeamId": "CIV",
        "awayTeamId": "NOR",
        "homeGoals": 1,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-30",
        "homeTeamId": "FRA",
        "awayTeamId": "SWE",
        "homeGoals": 3,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-30",
        "homeTeamId": "MEX",
        "awayTeamId": "ECU",
        "homeGoals": 2,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-01",
        "homeTeamId": "ENG",
        "awayTeamId": "COD",
        "homeGoals": 2,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-01",
        "homeTeamId": "BEL",
        "awayTeamId": "SEN",
        "homeGoals": 3,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-01",
        "homeTeamId": "USA",
        "awayTeamId": "BIH",
        "homeGoals": 2,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-02",
        "homeTeamId": "ESP",
        "awayTeamId": "AUT",
        "homeGoals": 3,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-02",
        "homeTeamId": "POR",
        "awayTeamId": "CRO",
        "homeGoals": 2,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-02",
        "homeTeamId": "SUI",
        "awayTeamId": "ALG",
        "homeGoals": 2,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-03",
        "homeTeamId": "AUS",
        "awayTeamId": "EGY",
        "homeGoals": 1,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-03",
        "homeTeamId": "ARG",
        "awayTeamId": "CPV",
        "homeGoals": 3,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-03",
        "homeTeamId": "COL",
        "awayTeamId": "GHA",
        "homeGoals": 1,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-04",
        "homeTeamId": "CAN",
        "awayTeamId": "MAR",
        "homeGoals": 0,
        "awayGoals": 3,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-04",
        "homeTeamId": "PAR",
        "awayTeamId": "FRA",
        "homeGoals": 0,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-05",
        "homeTeamId": "BRA",
        "awayTeamId": "NOR",
        "homeGoals": 1,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-05",
        "homeTeamId": "MEX",
        "awayTeamId": "ENG",
        "homeGoals": 2,
        "awayGoals": 3,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-06",
        "homeTeamId": "POR",
        "awayTeamId": "ESP",
        "homeGoals": 0,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-06",
        "homeTeamId": "USA",
        "awayTeamId": "BEL",
        "homeGoals": 1,
        "awayGoals": 4,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-07",
        "homeTeamId": "ARG",
        "awayTeamId": "EGY",
        "homeGoals": 3,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-07",
        "homeTeamId": "SUI",
        "awayTeamId": "COL",
        "homeGoals": 0,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-09",
        "homeTeamId": "FRA",
        "awayTeamId": "MAR",
        "homeGoals": 2,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-10",
        "homeTeamId": "ESP",
        "awayTeamId": "BEL",
        "homeGoals": 2,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-11",
        "homeTeamId": "NOR",
        "awayTeamId": "ENG",
        "homeGoals": 1,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches",
        "resultSource": "manual_verified_screenshot",
        "resultVerifiedAt": "2026-07-12",
        "displayDateAsiaShanghai": "2026-07-12",
        "kickoffTimeAsiaShanghai": "05:00",
        "timezoneNote": "source date uses match local/US date; displayDateAsiaShanghai is for China UI",
        "manualOverrideApplied": true
      },
      {
        "date": "2026-07-11",
        "homeTeamId": "ARG",
        "awayTeamId": "SUI",
        "homeGoals": 3,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches",
        "resultSource": "manual_verified_screenshot",
        "resultVerifiedAt": "2026-07-12",
        "displayDateAsiaShanghai": "2026-07-12",
        "kickoffTimeAsiaShanghai": "09:00",
        "timezoneNote": "source date uses match local/US date; displayDateAsiaShanghai is for China UI",
        "manualOverrideApplied": true
      }
    ],
    "completedMatches": [
      {
        "date": "2026-06-11",
        "homeTeamId": "MEX",
        "awayTeamId": "RSA",
        "homeGoals": 2,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-11",
        "homeTeamId": "KOR",
        "awayTeamId": "CZE",
        "homeGoals": 2,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-12",
        "homeTeamId": "CAN",
        "awayTeamId": "BIH",
        "homeGoals": 1,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-12",
        "homeTeamId": "USA",
        "awayTeamId": "PAR",
        "homeGoals": 4,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-13",
        "homeTeamId": "QAT",
        "awayTeamId": "SUI",
        "homeGoals": 1,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-13",
        "homeTeamId": "BRA",
        "awayTeamId": "MAR",
        "homeGoals": 1,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-13",
        "homeTeamId": "HAI",
        "awayTeamId": "SCO",
        "homeGoals": 0,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-13",
        "homeTeamId": "AUS",
        "awayTeamId": "TUR",
        "homeGoals": 2,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-14",
        "homeTeamId": "GER",
        "awayTeamId": "CUW",
        "homeGoals": 7,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-14",
        "homeTeamId": "CIV",
        "awayTeamId": "ECU",
        "homeGoals": 1,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-14",
        "homeTeamId": "NED",
        "awayTeamId": "JPN",
        "homeGoals": 2,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-14",
        "homeTeamId": "SWE",
        "awayTeamId": "TUN",
        "homeGoals": 5,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-15",
        "homeTeamId": "BEL",
        "awayTeamId": "EGY",
        "homeGoals": 1,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-15",
        "homeTeamId": "IRN",
        "awayTeamId": "NZL",
        "homeGoals": 2,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-15",
        "homeTeamId": "ESP",
        "awayTeamId": "CPV",
        "homeGoals": 0,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-15",
        "homeTeamId": "KSA",
        "awayTeamId": "URU",
        "homeGoals": 1,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-16",
        "homeTeamId": "FRA",
        "awayTeamId": "SEN",
        "homeGoals": 3,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-16",
        "homeTeamId": "IRQ",
        "awayTeamId": "NOR",
        "homeGoals": 1,
        "awayGoals": 4,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-16",
        "homeTeamId": "ARG",
        "awayTeamId": "ALG",
        "homeGoals": 3,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-16",
        "homeTeamId": "AUT",
        "awayTeamId": "JOR",
        "homeGoals": 3,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-17",
        "homeTeamId": "POR",
        "awayTeamId": "COD",
        "homeGoals": 1,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-17",
        "homeTeamId": "UZB",
        "awayTeamId": "COL",
        "homeGoals": 1,
        "awayGoals": 3,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-17",
        "homeTeamId": "ENG",
        "awayTeamId": "CRO",
        "homeGoals": 4,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-17",
        "homeTeamId": "GHA",
        "awayTeamId": "PAN",
        "homeGoals": 1,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-18",
        "homeTeamId": "CZE",
        "awayTeamId": "RSA",
        "homeGoals": 1,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-18",
        "homeTeamId": "MEX",
        "awayTeamId": "KOR",
        "homeGoals": 1,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-18",
        "homeTeamId": "SUI",
        "awayTeamId": "BIH",
        "homeGoals": 4,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-18",
        "homeTeamId": "CAN",
        "awayTeamId": "QAT",
        "homeGoals": 6,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-19",
        "homeTeamId": "SCO",
        "awayTeamId": "MAR",
        "homeGoals": 0,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-19",
        "homeTeamId": "BRA",
        "awayTeamId": "HAI",
        "homeGoals": 3,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-19",
        "homeTeamId": "USA",
        "awayTeamId": "AUS",
        "homeGoals": 2,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-19",
        "homeTeamId": "TUR",
        "awayTeamId": "PAR",
        "homeGoals": 0,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-20",
        "homeTeamId": "GER",
        "awayTeamId": "CIV",
        "homeGoals": 2,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-20",
        "homeTeamId": "ECU",
        "awayTeamId": "CUW",
        "homeGoals": 0,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-20",
        "homeTeamId": "NED",
        "awayTeamId": "SWE",
        "homeGoals": 5,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-20",
        "homeTeamId": "TUN",
        "awayTeamId": "JPN",
        "homeGoals": 0,
        "awayGoals": 4,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-21",
        "homeTeamId": "BEL",
        "awayTeamId": "IRN",
        "homeGoals": 0,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-21",
        "homeTeamId": "NZL",
        "awayTeamId": "EGY",
        "homeGoals": 1,
        "awayGoals": 3,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-21",
        "homeTeamId": "ESP",
        "awayTeamId": "KSA",
        "homeGoals": 4,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-21",
        "homeTeamId": "URU",
        "awayTeamId": "CPV",
        "homeGoals": 2,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-22",
        "homeTeamId": "FRA",
        "awayTeamId": "IRQ",
        "homeGoals": 3,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-22",
        "homeTeamId": "NOR",
        "awayTeamId": "SEN",
        "homeGoals": 3,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-22",
        "homeTeamId": "ARG",
        "awayTeamId": "AUT",
        "homeGoals": 2,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-22",
        "homeTeamId": "JOR",
        "awayTeamId": "ALG",
        "homeGoals": 1,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-23",
        "homeTeamId": "POR",
        "awayTeamId": "UZB",
        "homeGoals": 5,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-23",
        "homeTeamId": "COL",
        "awayTeamId": "COD",
        "homeGoals": 1,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-23",
        "homeTeamId": "ENG",
        "awayTeamId": "GHA",
        "homeGoals": 0,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-23",
        "homeTeamId": "PAN",
        "awayTeamId": "CRO",
        "homeGoals": 0,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-24",
        "homeTeamId": "MEX",
        "awayTeamId": "CZE",
        "homeGoals": 3,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-24",
        "homeTeamId": "RSA",
        "awayTeamId": "KOR",
        "homeGoals": 1,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-24",
        "homeTeamId": "CAN",
        "awayTeamId": "SUI",
        "homeGoals": 1,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-24",
        "homeTeamId": "BIH",
        "awayTeamId": "QAT",
        "homeGoals": 3,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-24",
        "homeTeamId": "SCO",
        "awayTeamId": "BRA",
        "homeGoals": 0,
        "awayGoals": 3,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-24",
        "homeTeamId": "MAR",
        "awayTeamId": "HAI",
        "homeGoals": 4,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-25",
        "homeTeamId": "USA",
        "awayTeamId": "TUR",
        "homeGoals": 2,
        "awayGoals": 3,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-25",
        "homeTeamId": "PAR",
        "awayTeamId": "AUS",
        "homeGoals": 0,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-25",
        "homeTeamId": "CUW",
        "awayTeamId": "CIV",
        "homeGoals": 0,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-25",
        "homeTeamId": "ECU",
        "awayTeamId": "GER",
        "homeGoals": 2,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-25",
        "homeTeamId": "JPN",
        "awayTeamId": "SWE",
        "homeGoals": 1,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-25",
        "homeTeamId": "TUN",
        "awayTeamId": "NED",
        "homeGoals": 1,
        "awayGoals": 3,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-26",
        "homeTeamId": "EGY",
        "awayTeamId": "IRN",
        "homeGoals": 1,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-26",
        "homeTeamId": "NZL",
        "awayTeamId": "BEL",
        "homeGoals": 1,
        "awayGoals": 5,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-26",
        "homeTeamId": "CPV",
        "awayTeamId": "KSA",
        "homeGoals": 0,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-26",
        "homeTeamId": "URU",
        "awayTeamId": "ESP",
        "homeGoals": 0,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-26",
        "homeTeamId": "NOR",
        "awayTeamId": "FRA",
        "homeGoals": 1,
        "awayGoals": 4,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-26",
        "homeTeamId": "SEN",
        "awayTeamId": "IRQ",
        "homeGoals": 5,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-27",
        "homeTeamId": "ALG",
        "awayTeamId": "AUT",
        "homeGoals": 3,
        "awayGoals": 3,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-27",
        "homeTeamId": "JOR",
        "awayTeamId": "ARG",
        "homeGoals": 1,
        "awayGoals": 3,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-27",
        "homeTeamId": "COL",
        "awayTeamId": "POR",
        "homeGoals": 0,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-27",
        "homeTeamId": "COD",
        "awayTeamId": "UZB",
        "homeGoals": 3,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-27",
        "homeTeamId": "PAN",
        "awayTeamId": "ENG",
        "homeGoals": 0,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-27",
        "homeTeamId": "CRO",
        "awayTeamId": "GHA",
        "homeGoals": 2,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-28",
        "homeTeamId": "RSA",
        "awayTeamId": "CAN",
        "homeGoals": 0,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-29",
        "homeTeamId": "BRA",
        "awayTeamId": "JPN",
        "homeGoals": 2,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-29",
        "homeTeamId": "GER",
        "awayTeamId": "PAR",
        "homeGoals": 1,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-29",
        "homeTeamId": "NED",
        "awayTeamId": "MAR",
        "homeGoals": 1,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-30",
        "homeTeamId": "CIV",
        "awayTeamId": "NOR",
        "homeGoals": 1,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-30",
        "homeTeamId": "FRA",
        "awayTeamId": "SWE",
        "homeGoals": 3,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-06-30",
        "homeTeamId": "MEX",
        "awayTeamId": "ECU",
        "homeGoals": 2,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-01",
        "homeTeamId": "ENG",
        "awayTeamId": "COD",
        "homeGoals": 2,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-01",
        "homeTeamId": "BEL",
        "awayTeamId": "SEN",
        "homeGoals": 3,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-01",
        "homeTeamId": "USA",
        "awayTeamId": "BIH",
        "homeGoals": 2,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-02",
        "homeTeamId": "ESP",
        "awayTeamId": "AUT",
        "homeGoals": 3,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-02",
        "homeTeamId": "POR",
        "awayTeamId": "CRO",
        "homeGoals": 2,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-02",
        "homeTeamId": "SUI",
        "awayTeamId": "ALG",
        "homeGoals": 2,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-03",
        "homeTeamId": "AUS",
        "awayTeamId": "EGY",
        "homeGoals": 1,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-03",
        "homeTeamId": "ARG",
        "awayTeamId": "CPV",
        "homeGoals": 3,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-03",
        "homeTeamId": "COL",
        "awayTeamId": "GHA",
        "homeGoals": 1,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-04",
        "homeTeamId": "CAN",
        "awayTeamId": "MAR",
        "homeGoals": 0,
        "awayGoals": 3,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-04",
        "homeTeamId": "PAR",
        "awayTeamId": "FRA",
        "homeGoals": 0,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-05",
        "homeTeamId": "BRA",
        "awayTeamId": "NOR",
        "homeGoals": 1,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-05",
        "homeTeamId": "MEX",
        "awayTeamId": "ENG",
        "homeGoals": 2,
        "awayGoals": 3,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-06",
        "homeTeamId": "POR",
        "awayTeamId": "ESP",
        "homeGoals": 0,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-06",
        "homeTeamId": "USA",
        "awayTeamId": "BEL",
        "homeGoals": 1,
        "awayGoals": 4,
        "tournament": "FIFA World Cup",
        "neutral": false,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-07",
        "homeTeamId": "ARG",
        "awayTeamId": "EGY",
        "homeGoals": 3,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-07",
        "homeTeamId": "SUI",
        "awayTeamId": "COL",
        "homeGoals": 0,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-09",
        "homeTeamId": "FRA",
        "awayTeamId": "MAR",
        "homeGoals": 2,
        "awayGoals": 0,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-10",
        "homeTeamId": "ESP",
        "awayTeamId": "BEL",
        "homeGoals": 2,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches"
      },
      {
        "date": "2026-07-11",
        "homeTeamId": "NOR",
        "awayTeamId": "ENG",
        "homeGoals": 1,
        "awayGoals": 2,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches",
        "resultSource": "manual_verified_screenshot",
        "resultVerifiedAt": "2026-07-12",
        "displayDateAsiaShanghai": "2026-07-12",
        "kickoffTimeAsiaShanghai": "05:00",
        "timezoneNote": "source date uses match local/US date; displayDateAsiaShanghai is for China UI",
        "manualOverrideApplied": true
      },
      {
        "date": "2026-07-11",
        "homeTeamId": "ARG",
        "awayTeamId": "SUI",
        "homeGoals": 3,
        "awayGoals": 1,
        "tournament": "FIFA World Cup",
        "neutral": true,
        "matchStatus": "completed",
        "source": "worldcup_matches",
        "resultSource": "manual_verified_screenshot",
        "resultVerifiedAt": "2026-07-12",
        "displayDateAsiaShanghai": "2026-07-12",
        "kickoffTimeAsiaShanghai": "09:00",
        "timezoneNote": "source date uses match local/US date; displayDateAsiaShanghai is for China UI",
        "manualOverrideApplied": true
      }
    ],
    "upcomingMatches": [],
    "missingResultMatches": [],
    "dataSources": [
      {
        "id": "teams",
        "name": "Teams",
        "type": "manual_file",
        "method": "manual_file",
        "path": "data/raw/teams.json",
        "url": "",
        "updatedAt": "2026-07-12",
        "refreshPolicy": "manual",
        "confidence": 0.7,
        "status": "ok",
        "note": "手工维护，需人工核验 FIFA 官方信息"
      },
      {
        "id": "groups",
        "name": "Groups",
        "type": "manual_file",
        "method": "manual_file",
        "path": "data/raw/groups.json",
        "url": "",
        "updatedAt": "2026-07-12",
        "refreshPolicy": "manual",
        "confidence": 0.7,
        "status": "ok",
        "note": "手工维护，FIFA 抽签结果公布后录入"
      },
      {
        "id": "fixtures",
        "name": "Fixtures",
        "type": "manual_file",
        "method": "manual_file",
        "path": "data/raw/fixtures.json",
        "url": "",
        "updatedAt": "2026-07-12",
        "refreshPolicy": "manual",
        "confidence": 0.7,
        "status": "ok",
        "note": "手工维护，根据 FIFA 官方赛制说明整理"
      },
      {
        "id": "rankings",
        "name": "Rankings",
        "type": "manual_file",
        "method": "manual_file",
        "path": "data/raw/rankings.csv",
        "url": "",
        "updatedAt": "2026-07-12",
        "refreshPolicy": "weekly",
        "confidence": 0.6,
        "status": "ok",
        "note": "手工维护模板，后续可升级自动获取 FIFA/Elo 排名"
      },
      {
        "id": "worldcup_matches",
        "name": "FIFA World Cup Matches",
        "type": "public_dataset",
        "method": "derived_worldcup_matches",
        "path": "data/raw/worldcup_matches.csv",
        "url": "",
        "updatedAt": "2026-07-12",
        "refreshPolicy": "on_refresh",
        "confidence": 0.8,
        "status": "derived",
        "note": "从 historical_matches.csv 派生，包含历史世界杯正赛和 2026 World Cup 记录"
      }
    ],
    "dataQualityReport": {
      "generatedAt": "2026-07-13T08:40:51.125Z",
      "teamsCount": 48,
      "matchesCount": 100,
      "completedMatches": 100,
      "upcomingMatches": 0,
      "missingResultMatches": 0,
      "manualResultOverridesApplied": 2,
      "staleDataNeedsRefresh": false,
      "currentDate": "2026-07-13",
      "groupsComplete": true,
      "rankingsComplete": true,
      "isReadyForTeamAnalysis": true,
      "warnings": []
    }
  },
  "teamAnalysis": [
    {
      "teamId": "ARG",
      "teamName": "Argentina",
      "powerScore": 86.31,
      "rankingStrength": 100,
      "formIndex": 79,
      "attackIndex": 81.64,
      "defenseIndex": 73.72,
      "worldCupExperienceIndex": 84.94,
      "momentumIndex": 98.06,
      "stabilityIndex": 82.51,
      "darkHorseIndex": 21.64,
      "upsetRisk": 15.32,
      "recentStats": {
        "matches": 10,
        "wins": 10,
        "draws": 0,
        "losses": 0,
        "goalsFor": 28,
        "goalsAgainst": 6,
        "goalDiff": 22,
        "avgGoalsFor": 2.8,
        "avgGoalsAgainst": 0.6,
        "winRate": 1,
        "drawRate": 0,
        "lossRate": 0,
        "cleanSheets": 6,
        "cleanSheetRate": 0.6,
        "failedToScore": 0,
        "failedToScoreRate": 0,
        "goalDiffs": [
          1,
          1,
          2,
          2,
          3,
          3,
          2,
          5,
          1,
          2
        ],
        "goalDiffPerMatch": 2.2
      },
      "worldCupStats": {
        "worldCupMatches": 265,
        "worldCupWins": 151,
        "worldCupDraws": 61,
        "worldCupLosses": 53,
        "worldCupWinRate": 0.569811320754717,
        "worldCupGoalsFor": 462,
        "worldCupGoalsAgainst": 252
      },
      "currentTournamentStats": {
        "tournamentMatches": 6,
        "tournamentWins": 6,
        "tournamentDraws": 0,
        "tournamentLosses": 0,
        "tournamentPoints": 18,
        "tournamentGoalsFor": 17,
        "tournamentGoalsAgainst": 6,
        "tournamentGoalDiff": 11,
        "tournamentWinRate": 1
      },
      "styleTags": [
        "进攻强队",
        "状态火热",
        "大赛经验丰富",
        "当届势头强"
      ],
      "strengths": [
        "排名实力",
        "当届势头",
        "大赛经验"
      ],
      "weaknesses": [],
      "keyInsights": [
        "Argentina 是夺冠热门之一"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "FRA",
      "teamName": "France",
      "powerScore": 82.44,
      "rankingStrength": 96.58,
      "formIndex": 72,
      "attackIndex": 76.61,
      "defenseIndex": 71.99,
      "worldCupExperienceIndex": 82.56,
      "momentumIndex": 97.78,
      "stabilityIndex": 79.01,
      "darkHorseIndex": 21.26,
      "upsetRisk": 18.78,
      "recentStats": {
        "matches": 10,
        "wins": 9,
        "draws": 0,
        "losses": 1,
        "goalsFor": 25,
        "goalsAgainst": 7,
        "goalDiff": 18,
        "avgGoalsFor": 2.5,
        "avgGoalsAgainst": 0.7,
        "winRate": 0.9,
        "drawRate": 0,
        "lossRate": 0.1,
        "cleanSheets": 4,
        "cleanSheetRate": 0.4,
        "failedToScore": 0,
        "failedToScoreRate": 0,
        "goalDiffs": [
          2,
          1,
          3,
          3,
          3,
          2,
          2,
          -1,
          2,
          1
        ],
        "goalDiffPerMatch": 1.8
      },
      "worldCupStats": {
        "worldCupMatches": 204,
        "worldCupWins": 120,
        "worldCupDraws": 41,
        "worldCupLosses": 43,
        "worldCupWinRate": 0.5882352941176471,
        "worldCupGoalsFor": 402,
        "worldCupGoalsAgainst": 182
      },
      "currentTournamentStats": {
        "tournamentMatches": 6,
        "tournamentWins": 6,
        "tournamentDraws": 0,
        "tournamentLosses": 0,
        "tournamentPoints": 18,
        "tournamentGoalsFor": 16,
        "tournamentGoalsAgainst": 2,
        "tournamentGoalDiff": 14,
        "tournamentWinRate": 1
      },
      "styleTags": [
        "进攻强队",
        "大赛经验丰富",
        "当届势头强"
      ],
      "strengths": [
        "当届势头",
        "排名实力",
        "大赛经验"
      ],
      "weaknesses": [],
      "keyInsights": [
        "France 是夺冠热门之一"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "ESP",
      "teamName": "Spain",
      "powerScore": 77.58,
      "rankingStrength": 93.16,
      "formIndex": 64,
      "attackIndex": 58.02,
      "defenseIndex": 81.35,
      "worldCupExperienceIndex": 83.93,
      "momentumIndex": 83.89,
      "stabilityIndex": 75.6,
      "darkHorseIndex": 20.58,
      "upsetRisk": 22.24,
      "recentStats": {
        "matches": 10,
        "wins": 7,
        "draws": 3,
        "losses": 0,
        "goalsFor": 18,
        "goalsAgainst": 3,
        "goalDiff": 15,
        "avgGoalsFor": 1.8,
        "avgGoalsAgainst": 0.3,
        "winRate": 0.7,
        "drawRate": 0.3,
        "lossRate": 0,
        "cleanSheets": 7,
        "cleanSheetRate": 0.7,
        "failedToScore": 2,
        "failedToScoreRate": 0.2,
        "goalDiffs": [
          1,
          1,
          3,
          1,
          4,
          0,
          2,
          0,
          0,
          3
        ],
        "goalDiffPerMatch": 1.5
      },
      "worldCupStats": {
        "worldCupMatches": 204,
        "worldCupWins": 128,
        "worldCupDraws": 45,
        "worldCupLosses": 31,
        "worldCupWinRate": 0.6274509803921569,
        "worldCupGoalsFor": 431,
        "worldCupGoalsAgainst": 159
      },
      "currentTournamentStats": {
        "tournamentMatches": 6,
        "tournamentWins": 5,
        "tournamentDraws": 1,
        "tournamentLosses": 0,
        "tournamentPoints": 16,
        "tournamentGoalsFor": 11,
        "tournamentGoalsAgainst": 1,
        "tournamentGoalDiff": 10,
        "tournamentWinRate": 0.8333333333333334
      },
      "styleTags": [
        "防守稳健",
        "大赛经验丰富",
        "当届势头强"
      ],
      "strengths": [
        "排名实力",
        "大赛经验",
        "当届势头"
      ],
      "weaknesses": [],
      "keyInsights": [
        "Spain 是夺冠热门之一"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "GER",
      "teamName": "Germany",
      "powerScore": 76.52,
      "rankingStrength": 74.97,
      "formIndex": 73,
      "attackIndex": 89.44,
      "defenseIndex": 64.76,
      "worldCupExperienceIndex": 87.62,
      "momentumIndex": 75.83,
      "stabilityIndex": 62,
      "darkHorseIndex": 55.13,
      "upsetRisk": 27.03,
      "recentStats": {
        "matches": 10,
        "wins": 8,
        "draws": 1,
        "losses": 1,
        "goalsFor": 31,
        "goalsAgainst": 10,
        "goalDiff": 21,
        "avgGoalsFor": 3.1,
        "avgGoalsAgainst": 1,
        "winRate": 0.8,
        "drawRate": 0.1,
        "lossRate": 0.1,
        "cleanSheets": 3,
        "cleanSheetRate": 0.3,
        "failedToScore": 0,
        "failedToScoreRate": 0,
        "goalDiffs": [
          0,
          -1,
          1,
          6,
          1,
          4,
          1,
          1,
          6,
          2
        ],
        "goalDiffPerMatch": 2.1
      },
      "worldCupStats": {
        "worldCupMatches": 226,
        "worldCupWins": 158,
        "worldCupDraws": 40,
        "worldCupLosses": 28,
        "worldCupWinRate": 0.6991150442477876,
        "worldCupGoalsFor": 587,
        "worldCupGoalsAgainst": 212
      },
      "currentTournamentStats": {
        "tournamentMatches": 4,
        "tournamentWins": 2,
        "tournamentDraws": 1,
        "tournamentLosses": 1,
        "tournamentPoints": 7,
        "tournamentGoalsFor": 11,
        "tournamentGoalsAgainst": 5,
        "tournamentGoalDiff": 6,
        "tournamentWinRate": 0.5
      },
      "styleTags": [
        "进攻强队",
        "大赛经验丰富",
        "当届势头强"
      ],
      "strengths": [
        "攻击力",
        "大赛经验",
        "当届势头"
      ],
      "weaknesses": [],
      "keyInsights": [
        "Germany 是夺冠热门之一"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "BRA",
      "teamName": "Brazil",
      "powerScore": 74.68,
      "rankingStrength": 87.96,
      "formIndex": 58.5,
      "attackIndex": 74.05,
      "defenseIndex": 65.19,
      "worldCupExperienceIndex": 87.36,
      "momentumIndex": 73.33,
      "stabilityIndex": 68.08,
      "darkHorseIndex": 18.62,
      "upsetRisk": 28.64,
      "recentStats": {
        "matches": 10,
        "wins": 6,
        "draws": 2,
        "losses": 2,
        "goalsFor": 23,
        "goalsAgainst": 11,
        "goalDiff": 12,
        "avgGoalsFor": 2.3,
        "avgGoalsAgainst": 1.1,
        "winRate": 0.6,
        "drawRate": 0.2,
        "lossRate": 0.2,
        "cleanSheets": 2,
        "cleanSheetRate": 0.2,
        "failedToScore": 0,
        "failedToScoreRate": 0,
        "goalDiffs": [
          -1,
          1,
          3,
          3,
          0,
          1,
          4,
          2,
          -1,
          0
        ],
        "goalDiffPerMatch": 1.2
      },
      "worldCupStats": {
        "worldCupMatches": 264,
        "worldCupWins": 169,
        "worldCupDraws": 57,
        "worldCupLosses": 38,
        "worldCupWinRate": 0.6401515151515151,
        "worldCupGoalsFor": 550,
        "worldCupGoalsAgainst": 204
      },
      "currentTournamentStats": {
        "tournamentMatches": 5,
        "tournamentWins": 3,
        "tournamentDraws": 1,
        "tournamentLosses": 1,
        "tournamentPoints": 10,
        "tournamentGoalsFor": 10,
        "tournamentGoalsAgainst": 4,
        "tournamentGoalDiff": 6,
        "tournamentWinRate": 0.6
      },
      "styleTags": [
        "大赛经验丰富"
      ],
      "strengths": [
        "排名实力",
        "大赛经验",
        "攻击力"
      ],
      "weaknesses": [],
      "keyInsights": [
        "Brazil 是夺冠热门之一"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "ENG",
      "teamName": "England",
      "powerScore": 74.28,
      "rankingStrength": 90.56,
      "formIndex": 60,
      "attackIndex": 56.06,
      "defenseIndex": 74.04,
      "worldCupExperienceIndex": 83.44,
      "momentumIndex": 83.61,
      "stabilityIndex": 75.46,
      "darkHorseIndex": 19.93,
      "upsetRisk": 26.42,
      "recentStats": {
        "matches": 10,
        "wins": 7,
        "draws": 2,
        "losses": 1,
        "goalsFor": 18,
        "goalsAgainst": 7,
        "goalDiff": 11,
        "avgGoalsFor": 1.8,
        "avgGoalsAgainst": 0.7,
        "winRate": 0.7,
        "drawRate": 0.2,
        "lossRate": 0.1,
        "cleanSheets": 5,
        "cleanSheetRate": 0.5,
        "failedToScore": 2,
        "failedToScoreRate": 0.2,
        "goalDiffs": [
          1,
          1,
          2,
          0,
          2,
          3,
          1,
          -1,
          0,
          2
        ],
        "goalDiffPerMatch": 1.1
      },
      "worldCupStats": {
        "worldCupMatches": 207,
        "worldCupWins": 126,
        "worldCupDraws": 50,
        "worldCupLosses": 31,
        "worldCupWinRate": 0.6086956521739131,
        "worldCupGoalsFor": 442,
        "worldCupGoalsAgainst": 140
      },
      "currentTournamentStats": {
        "tournamentMatches": 6,
        "tournamentWins": 5,
        "tournamentDraws": 1,
        "tournamentLosses": 0,
        "tournamentPoints": 16,
        "tournamentGoalsFor": 13,
        "tournamentGoalsAgainst": 6,
        "tournamentGoalDiff": 7,
        "tournamentWinRate": 0.8333333333333334
      },
      "styleTags": [
        "大赛经验丰富",
        "当届势头强"
      ],
      "strengths": [
        "排名实力",
        "当届势头",
        "大赛经验"
      ],
      "weaknesses": [],
      "keyInsights": [
        "England 是夺冠热门之一"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "BEL",
      "teamName": "Belgium",
      "powerScore": 73.94,
      "rankingStrength": 84.54,
      "formIndex": 65,
      "attackIndex": 75.49,
      "defenseIndex": 61.75,
      "worldCupExperienceIndex": 81.11,
      "momentumIndex": 71.39,
      "stabilityIndex": 66,
      "darkHorseIndex": 19.32,
      "upsetRisk": 29.23,
      "recentStats": {
        "matches": 10,
        "wins": 6,
        "draws": 3,
        "losses": 1,
        "goalsFor": 27,
        "goalsAgainst": 10,
        "goalDiff": 17,
        "avgGoalsFor": 2.7,
        "avgGoalsAgainst": 1,
        "winRate": 0.6,
        "drawRate": 0.3,
        "lossRate": 0.1,
        "cleanSheets": 3,
        "cleanSheetRate": 0.3,
        "failedToScore": 1,
        "failedToScoreRate": 0.1,
        "goalDiffs": [
          -1,
          3,
          1,
          4,
          0,
          0,
          5,
          2,
          0,
          3
        ],
        "goalDiffPerMatch": 1.7
      },
      "worldCupStats": {
        "worldCupMatches": 206,
        "worldCupWins": 112,
        "worldCupDraws": 42,
        "worldCupLosses": 52,
        "worldCupWinRate": 0.5436893203883495,
        "worldCupGoalsFor": 414,
        "worldCupGoalsAgainst": 235
      },
      "currentTournamentStats": {
        "tournamentMatches": 6,
        "tournamentWins": 3,
        "tournamentDraws": 2,
        "tournamentLosses": 1,
        "tournamentPoints": 11,
        "tournamentGoalsFor": 14,
        "tournamentGoalsAgainst": 7,
        "tournamentGoalDiff": 7,
        "tournamentWinRate": 0.5
      },
      "styleTags": [
        "进攻强队",
        "大赛经验丰富"
      ],
      "strengths": [
        "排名实力",
        "大赛经验",
        "攻击力"
      ],
      "weaknesses": [],
      "keyInsights": [
        "Belgium 是夺冠热门之一"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "POR",
      "teamName": "Portugal",
      "powerScore": 72.67,
      "rankingStrength": 79.34,
      "formIndex": 63,
      "attackIndex": 69.96,
      "defenseIndex": 74.17,
      "worldCupExperienceIndex": 80.47,
      "momentumIndex": 61.67,
      "stabilityIndex": 51.36,
      "darkHorseIndex": 50.15,
      "upsetRisk": 35.43,
      "recentStats": {
        "matches": 10,
        "wins": 6,
        "draws": 3,
        "losses": 1,
        "goalsFor": 23,
        "goalsAgainst": 6,
        "goalDiff": 17,
        "avgGoalsFor": 2.3,
        "avgGoalsAgainst": 0.6,
        "winRate": 0.6,
        "drawRate": 0.3,
        "lossRate": 0.1,
        "cleanSheets": 4,
        "cleanSheetRate": 0.4,
        "failedToScore": 3,
        "failedToScoreRate": 0.3,
        "goalDiffs": [
          -1,
          1,
          0,
          5,
          0,
          1,
          1,
          2,
          0,
          8
        ],
        "goalDiffPerMatch": 1.7
      },
      "worldCupStats": {
        "worldCupMatches": 195,
        "worldCupWins": 106,
        "worldCupDraws": 44,
        "worldCupLosses": 45,
        "worldCupWinRate": 0.5435897435897435,
        "worldCupGoalsFor": 373,
        "worldCupGoalsAgainst": 197
      },
      "currentTournamentStats": {
        "tournamentMatches": 5,
        "tournamentWins": 2,
        "tournamentDraws": 2,
        "tournamentLosses": 1,
        "tournamentPoints": 8,
        "tournamentGoalsFor": 8,
        "tournamentGoalsAgainst": 3,
        "tournamentGoalDiff": 5,
        "tournamentWinRate": 0.4
      },
      "styleTags": [
        "大赛经验丰富"
      ],
      "strengths": [
        "大赛经验",
        "排名实力",
        "防守力"
      ],
      "weaknesses": [],
      "keyInsights": [
        "Portugal 是夺冠热门之一"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "NED",
      "teamName": "Netherlands",
      "powerScore": 71.29,
      "rankingStrength": 81.94,
      "formIndex": 56.5,
      "attackIndex": 66.66,
      "defenseIndex": 67.06,
      "worldCupExperienceIndex": 83.86,
      "momentumIndex": 75.83,
      "stabilityIndex": 69.9,
      "darkHorseIndex": 19.61,
      "upsetRisk": 29.57,
      "recentStats": {
        "matches": 10,
        "wins": 5,
        "draws": 4,
        "losses": 1,
        "goalsFor": 21,
        "goalsAgainst": 10,
        "goalDiff": 11,
        "avgGoalsFor": 2.1,
        "avgGoalsAgainst": 1,
        "winRate": 0.5,
        "drawRate": 0.4,
        "lossRate": 0.1,
        "cleanSheets": 1,
        "cleanSheetRate": 0.1,
        "failedToScore": 1,
        "failedToScoreRate": 0.1,
        "goalDiffs": [
          0,
          2,
          4,
          0,
          1,
          -1,
          0,
          1,
          4,
          0
        ],
        "goalDiffPerMatch": 1.1
      },
      "worldCupStats": {
        "worldCupMatches": 202,
        "worldCupWins": 127,
        "worldCupDraws": 44,
        "worldCupLosses": 31,
        "worldCupWinRate": 0.6287128712871287,
        "worldCupGoalsFor": 463,
        "worldCupGoalsAgainst": 162
      },
      "currentTournamentStats": {
        "tournamentMatches": 4,
        "tournamentWins": 2,
        "tournamentDraws": 2,
        "tournamentLosses": 0,
        "tournamentPoints": 8,
        "tournamentGoalsFor": 11,
        "tournamentGoalsAgainst": 5,
        "tournamentGoalDiff": 6,
        "tournamentWinRate": 0.5
      },
      "styleTags": [
        "大赛经验丰富",
        "当届势头强"
      ],
      "strengths": [
        "大赛经验",
        "排名实力",
        "当届势头"
      ],
      "weaknesses": [],
      "keyInsights": [
        "Netherlands 是夺冠热门之一"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "MEX",
      "teamName": "Mexico",
      "powerScore": 66.54,
      "rankingStrength": 67.17,
      "formIndex": 62,
      "attackIndex": 54.09,
      "defenseIndex": 70.5,
      "worldCupExperienceIndex": 82.7,
      "momentumIndex": 82.33,
      "stabilityIndex": 73.08,
      "darkHorseIndex": 57.56,
      "upsetRisk": 23.19,
      "recentStats": {
        "matches": 10,
        "wins": 7,
        "draws": 2,
        "losses": 1,
        "goalsFor": 19,
        "goalsAgainst": 5,
        "goalDiff": 14,
        "avgGoalsFor": 1.9,
        "avgGoalsAgainst": 0.5,
        "winRate": 0.7,
        "drawRate": 0.2,
        "lossRate": 0.1,
        "cleanSheets": 7,
        "cleanSheetRate": 0.7,
        "failedToScore": 1,
        "failedToScoreRate": 0.1,
        "goalDiffs": [
          -1,
          2,
          3,
          1,
          2,
          4,
          1,
          2,
          0,
          0
        ],
        "goalDiffPerMatch": 1.4
      },
      "worldCupStats": {
        "worldCupMatches": 225,
        "worldCupWins": 126,
        "worldCupDraws": 47,
        "worldCupLosses": 52,
        "worldCupWinRate": 0.56,
        "worldCupGoalsFor": 462,
        "worldCupGoalsAgainst": 216
      },
      "currentTournamentStats": {
        "tournamentMatches": 5,
        "tournamentWins": 4,
        "tournamentDraws": 0,
        "tournamentLosses": 1,
        "tournamentPoints": 12,
        "tournamentGoalsFor": 10,
        "tournamentGoalsAgainst": 3,
        "tournamentGoalDiff": 7,
        "tournamentWinRate": 0.8
      },
      "styleTags": [
        "大赛经验丰富",
        "当届势头强"
      ],
      "strengths": [
        "大赛经验",
        "当届势头",
        "稳定性"
      ],
      "weaknesses": [],
      "keyInsights": [
        "Mexico 具备竞争力"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "COL",
      "teamName": "Colombia",
      "powerScore": 65.16,
      "rankingStrength": 76.74,
      "formIndex": 52.5,
      "attackIndex": 48.49,
      "defenseIndex": 71.44,
      "worldCupExperienceIndex": 75.76,
      "momentumIndex": 64.67,
      "stabilityIndex": 66.95,
      "darkHorseIndex": 48.49,
      "upsetRisk": 30.9,
      "recentStats": {
        "matches": 10,
        "wins": 6,
        "draws": 2,
        "losses": 2,
        "goalsFor": 15,
        "goalsAgainst": 7,
        "goalDiff": 8,
        "avgGoalsFor": 1.5,
        "avgGoalsAgainst": 0.7,
        "winRate": 0.6,
        "drawRate": 0.2,
        "lossRate": 0.2,
        "cleanSheets": 6,
        "cleanSheetRate": 0.6,
        "failedToScore": 2,
        "failedToScoreRate": 0.2,
        "goalDiffs": [
          0,
          1,
          0,
          1,
          2,
          2,
          2,
          -2,
          -1,
          3
        ],
        "goalDiffPerMatch": 0.8
      },
      "worldCupStats": {
        "worldCupMatches": 215,
        "worldCupWins": 81,
        "worldCupDraws": 66,
        "worldCupLosses": 68,
        "worldCupWinRate": 0.3767441860465116,
        "worldCupGoalsFor": 265,
        "worldCupGoalsAgainst": 227
      },
      "currentTournamentStats": {
        "tournamentMatches": 5,
        "tournamentWins": 3,
        "tournamentDraws": 2,
        "tournamentLosses": 0,
        "tournamentPoints": 11,
        "tournamentGoalsFor": 5,
        "tournamentGoalsAgainst": 1,
        "tournamentGoalDiff": 4,
        "tournamentWinRate": 0.6
      },
      "styleTags": [
        "大赛经验丰富"
      ],
      "strengths": [
        "排名实力",
        "大赛经验",
        "防守力"
      ],
      "weaknesses": [
        "攻击力"
      ],
      "keyInsights": [
        "Colombia 具备竞争力"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "MAR",
      "teamName": "Morocco",
      "powerScore": 62.49,
      "rankingStrength": 56.77,
      "formIndex": 61,
      "attackIndex": 59.74,
      "defenseIndex": 69.39,
      "worldCupExperienceIndex": 75.5,
      "momentumIndex": 64.44,
      "stabilityIndex": 64.35,
      "darkHorseIndex": 57.15,
      "upsetRisk": 20.26,
      "recentStats": {
        "matches": 10,
        "wins": 6,
        "draws": 3,
        "losses": 1,
        "goalsFor": 22,
        "goalsAgainst": 8,
        "goalDiff": 14,
        "avgGoalsFor": 2.2,
        "avgGoalsAgainst": 0.8,
        "winRate": 0.6,
        "drawRate": 0.3,
        "lossRate": 0.1,
        "cleanSheets": 4,
        "cleanSheetRate": 0.4,
        "failedToScore": 1,
        "failedToScoreRate": 0.1,
        "goalDiffs": [
          -2,
          3,
          0,
          2,
          1,
          0,
          0,
          4,
          5,
          1
        ],
        "goalDiffPerMatch": 1.4
      },
      "worldCupStats": {
        "worldCupMatches": 155,
        "worldCupWins": 74,
        "worldCupDraws": 48,
        "worldCupLosses": 33,
        "worldCupWinRate": 0.4774193548387097,
        "worldCupGoalsFor": 227,
        "worldCupGoalsAgainst": 116
      },
      "currentTournamentStats": {
        "tournamentMatches": 6,
        "tournamentWins": 3,
        "tournamentDraws": 2,
        "tournamentLosses": 1,
        "tournamentPoints": 11,
        "tournamentGoalsFor": 10,
        "tournamentGoalsAgainst": 6,
        "tournamentGoalDiff": 4,
        "tournamentWinRate": 0.5
      },
      "styleTags": [
        "大赛经验丰富"
      ],
      "strengths": [
        "大赛经验",
        "防守力",
        "当届势头"
      ],
      "weaknesses": [],
      "keyInsights": [
        "Morocco 具备竞争力"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "JPN",
      "teamName": "Japan",
      "powerScore": 62.42,
      "rankingStrength": 59.37,
      "formIndex": 61,
      "attackIndex": 54.44,
      "defenseIndex": 69.55,
      "worldCupExperienceIndex": 80.45,
      "momentumIndex": 57.08,
      "stabilityIndex": 75.5,
      "darkHorseIndex": 54.8,
      "upsetRisk": 15.55,
      "recentStats": {
        "matches": 10,
        "wins": 7,
        "draws": 2,
        "losses": 1,
        "goalsFor": 19,
        "goalsAgainst": 7,
        "goalDiff": 12,
        "avgGoalsFor": 1.9,
        "avgGoalsAgainst": 0.7,
        "winRate": 0.7,
        "drawRate": 0.2,
        "lossRate": 0.1,
        "cleanSheets": 6,
        "cleanSheetRate": 0.6,
        "failedToScore": 0,
        "failedToScoreRate": 0,
        "goalDiffs": [
          -1,
          0,
          4,
          0,
          1,
          1,
          1,
          3,
          2,
          1
        ],
        "goalDiffPerMatch": 1.2
      },
      "worldCupStats": {
        "worldCupMatches": 182,
        "worldCupWins": 103,
        "worldCupDraws": 37,
        "worldCupLosses": 42,
        "worldCupWinRate": 0.5659340659340659,
        "worldCupGoalsFor": 389,
        "worldCupGoalsAgainst": 132
      },
      "currentTournamentStats": {
        "tournamentMatches": 4,
        "tournamentWins": 1,
        "tournamentDraws": 2,
        "tournamentLosses": 1,
        "tournamentPoints": 5,
        "tournamentGoalsFor": 8,
        "tournamentGoalsAgainst": 5,
        "tournamentGoalDiff": 3,
        "tournamentWinRate": 0.25
      },
      "styleTags": [
        "大赛经验丰富"
      ],
      "strengths": [
        "大赛经验",
        "稳定性",
        "防守力"
      ],
      "weaknesses": [],
      "keyInsights": [
        "Japan 具备竞争力"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "CRO",
      "teamName": "Croatia",
      "powerScore": 58.29,
      "rankingStrength": 69.77,
      "formIndex": 45.5,
      "attackIndex": 53.65,
      "defenseIndex": 49.44,
      "worldCupExperienceIndex": 75.19,
      "momentumIndex": 58.75,
      "stabilityIndex": 61.75,
      "darkHorseIndex": 43.59,
      "upsetRisk": 40.45,
      "recentStats": {
        "matches": 10,
        "wins": 6,
        "draws": 0,
        "losses": 4,
        "goalsFor": 17,
        "goalsAgainst": 17,
        "goalDiff": 0,
        "avgGoalsFor": 1.7,
        "avgGoalsAgainst": 1.7,
        "winRate": 0.6,
        "drawRate": 0,
        "lossRate": 0.4,
        "cleanSheets": 1,
        "cleanSheetRate": 0.1,
        "failedToScore": 1,
        "failedToScoreRate": 0.1,
        "goalDiffs": [
          -1,
          1,
          1,
          -2,
          1,
          -2,
          -2,
          1,
          1,
          2
        ],
        "goalDiffPerMatch": 0
      },
      "worldCupStats": {
        "worldCupMatches": 114,
        "worldCupWins": 65,
        "worldCupDraws": 29,
        "worldCupLosses": 20,
        "worldCupWinRate": 0.5701754385964912,
        "worldCupGoalsFor": 204,
        "worldCupGoalsAgainst": 95
      },
      "currentTournamentStats": {
        "tournamentMatches": 4,
        "tournamentWins": 2,
        "tournamentDraws": 0,
        "tournamentLosses": 2,
        "tournamentPoints": 6,
        "tournamentGoalsFor": 6,
        "tournamentGoalsAgainst": 7,
        "tournamentGoalDiff": -1,
        "tournamentWinRate": 0.5
      },
      "styleTags": [
        "大赛经验丰富"
      ],
      "strengths": [
        "大赛经验",
        "排名实力",
        "稳定性"
      ],
      "weaknesses": [
        "防守力",
        "近期状态"
      ],
      "keyInsights": [
        "Croatia 具备竞争力"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "USA",
      "teamName": "United States",
      "powerScore": 56.44,
      "rankingStrength": 64.57,
      "formIndex": 44.5,
      "attackIndex": 61.83,
      "defenseIndex": 36.11,
      "worldCupExperienceIndex": 77.3,
      "momentumIndex": 71.67,
      "stabilityIndex": 44.5,
      "darkHorseIndex": 45.08,
      "upsetRisk": 49.19,
      "recentStats": {
        "matches": 10,
        "wins": 5,
        "draws": 0,
        "losses": 5,
        "goalsFor": 22,
        "goalsAgainst": 20,
        "goalDiff": 2,
        "avgGoalsFor": 2.2,
        "avgGoalsAgainst": 2,
        "winRate": 0.5,
        "drawRate": 0,
        "lossRate": 0.5,
        "cleanSheets": 2,
        "cleanSheetRate": 0.2,
        "failedToScore": 1,
        "failedToScoreRate": 0.1,
        "goalDiffs": [
          -3,
          2,
          -1,
          2,
          3,
          -1,
          1,
          -2,
          -3,
          4
        ],
        "goalDiffPerMatch": 0.2
      },
      "worldCupStats": {
        "worldCupMatches": 178,
        "worldCupWins": 86,
        "worldCupDraws": 36,
        "worldCupLosses": 56,
        "worldCupWinRate": 0.48314606741573035,
        "worldCupGoalsFor": 305,
        "worldCupGoalsAgainst": 226
      },
      "currentTournamentStats": {
        "tournamentMatches": 5,
        "tournamentWins": 3,
        "tournamentDraws": 0,
        "tournamentLosses": 2,
        "tournamentPoints": 9,
        "tournamentGoalsFor": 11,
        "tournamentGoalsAgainst": 8,
        "tournamentGoalDiff": 3,
        "tournamentWinRate": 0.6
      },
      "styleTags": [
        "高波动",
        "大赛经验丰富"
      ],
      "strengths": [
        "大赛经验",
        "当届势头",
        "排名实力"
      ],
      "weaknesses": [
        "近期状态",
        "稳定性",
        "防守力"
      ],
      "keyInsights": [
        "United States 具备竞争力"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "TUR",
      "teamName": "Turkey",
      "powerScore": 55.4,
      "rankingStrength": 42.68,
      "formIndex": 58,
      "attackIndex": 61.81,
      "defenseIndex": 60.76,
      "worldCupExperienceIndex": 73.37,
      "momentumIndex": 46.67,
      "stabilityIndex": 63.9,
      "darkHorseIndex": 56.05,
      "upsetRisk": 22.77,
      "recentStats": {
        "matches": 10,
        "wins": 7,
        "draws": 1,
        "losses": 2,
        "goalsFor": 19,
        "goalsAgainst": 9,
        "goalDiff": 10,
        "avgGoalsFor": 1.9,
        "avgGoalsAgainst": 0.9,
        "winRate": 0.7,
        "drawRate": 0.1,
        "lossRate": 0.2,
        "cleanSheets": 4,
        "cleanSheetRate": 0.4,
        "failedToScore": 2,
        "failedToScoreRate": 0.2,
        "goalDiffs": [
          1,
          -1,
          -2,
          1,
          4,
          1,
          1,
          0,
          2,
          3
        ],
        "goalDiffPerMatch": 1
      },
      "worldCupStats": {
        "worldCupMatches": 160,
        "worldCupWins": 65,
        "worldCupDraws": 29,
        "worldCupLosses": 66,
        "worldCupWinRate": 0.40625,
        "worldCupGoalsFor": 246,
        "worldCupGoalsAgainst": 240
      },
      "currentTournamentStats": {
        "tournamentMatches": 3,
        "tournamentWins": 1,
        "tournamentDraws": 0,
        "tournamentLosses": 2,
        "tournamentPoints": 3,
        "tournamentGoalsFor": 3,
        "tournamentGoalsAgainst": 5,
        "tournamentGoalDiff": -2,
        "tournamentWinRate": 0.3333333333333333
      },
      "styleTags": [],
      "strengths": [
        "大赛经验",
        "稳定性",
        "攻击力"
      ],
      "weaknesses": [
        "当届势头",
        "排名实力"
      ],
      "keyInsights": [
        "Turkey 具备竞争力"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "IRN",
      "teamName": "Iran",
      "powerScore": 54.99,
      "rankingStrength": 54.17,
      "formIndex": 51,
      "attackIndex": 43.56,
      "defenseIndex": 68.11,
      "worldCupExperienceIndex": 80.84,
      "momentumIndex": 23.33,
      "stabilityIndex": 65.4,
      "darkHorseIndex": 47.08,
      "upsetRisk": 23.04,
      "recentStats": {
        "matches": 10,
        "wins": 4,
        "draws": 5,
        "losses": 1,
        "goalsFor": 16,
        "goalsAgainst": 6,
        "goalDiff": 10,
        "avgGoalsFor": 1.6,
        "avgGoalsAgainst": 0.6,
        "winRate": 0.4,
        "drawRate": 0.5,
        "lossRate": 0.1,
        "cleanSheets": 6,
        "cleanSheetRate": 0.6,
        "failedToScore": 3,
        "failedToScoreRate": 0.3,
        "goalDiffs": [
          0,
          0,
          0,
          2,
          2,
          5,
          -1,
          0,
          0,
          2
        ],
        "goalDiffPerMatch": 1
      },
      "worldCupStats": {
        "worldCupMatches": 182,
        "worldCupWins": 105,
        "worldCupDraws": 46,
        "worldCupLosses": 31,
        "worldCupWinRate": 0.5769230769230769,
        "worldCupGoalsFor": 365,
        "worldCupGoalsAgainst": 135
      },
      "currentTournamentStats": {
        "tournamentMatches": 3,
        "tournamentWins": 0,
        "tournamentDraws": 3,
        "tournamentLosses": 0,
        "tournamentPoints": 3,
        "tournamentGoalsFor": 3,
        "tournamentGoalsAgainst": 3,
        "tournamentGoalDiff": 0,
        "tournamentWinRate": 0
      },
      "styleTags": [
        "大赛经验丰富"
      ],
      "strengths": [
        "大赛经验",
        "防守力",
        "稳定性"
      ],
      "weaknesses": [
        "攻击力",
        "当届势头"
      ],
      "keyInsights": [
        "Iran 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "SEN",
      "teamName": "Senegal",
      "powerScore": 54.53,
      "rankingStrength": 61.97,
      "formIndex": 40,
      "attackIndex": 57.96,
      "defenseIndex": 46.38,
      "worldCupExperienceIndex": 69.61,
      "momentumIndex": 57.92,
      "stabilityIndex": 45.09,
      "darkHorseIndex": 44.17,
      "upsetRisk": 48.55,
      "recentStats": {
        "matches": 10,
        "wins": 4,
        "draws": 1,
        "losses": 5,
        "goalsFor": 18,
        "goalsAgainst": 16,
        "goalDiff": 2,
        "avgGoalsFor": 1.8,
        "avgGoalsAgainst": 1.6,
        "winRate": 0.4,
        "drawRate": 0.1,
        "lossRate": 0.5,
        "cleanSheets": 4,
        "cleanSheetRate": 0.4,
        "failedToScore": 2,
        "failedToScoreRate": 0.2,
        "goalDiffs": [
          -1,
          5,
          -1,
          -2,
          0,
          -1,
          2,
          2,
          -3,
          1
        ],
        "goalDiffPerMatch": 0.2
      },
      "worldCupStats": {
        "worldCupMatches": 97,
        "worldCupWins": 45,
        "worldCupDraws": 29,
        "worldCupLosses": 23,
        "worldCupWinRate": 0.4639175257731959,
        "worldCupGoalsFor": 154,
        "worldCupGoalsAgainst": 90
      },
      "currentTournamentStats": {
        "tournamentMatches": 4,
        "tournamentWins": 1,
        "tournamentDraws": 0,
        "tournamentLosses": 3,
        "tournamentPoints": 3,
        "tournamentGoalsFor": 10,
        "tournamentGoalsAgainst": 9,
        "tournamentGoalDiff": 1,
        "tournamentWinRate": 0.25
      },
      "styleTags": [],
      "strengths": [
        "大赛经验",
        "排名实力",
        "攻击力"
      ],
      "weaknesses": [
        "防守力",
        "稳定性",
        "近期状态"
      ],
      "keyInsights": [
        "Senegal 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "SUI",
      "teamName": "Switzerland",
      "powerScore": 54.23,
      "rankingStrength": 44.46,
      "formIndex": 51,
      "attackIndex": 55.13,
      "defenseIndex": 58.72,
      "worldCupExperienceIndex": 77.47,
      "momentumIndex": 64.44,
      "stabilityIndex": 72.6,
      "darkHorseIndex": 56.82,
      "upsetRisk": 22.21,
      "recentStats": {
        "matches": 10,
        "wins": 4,
        "draws": 5,
        "losses": 1,
        "goalsFor": 18,
        "goalsAgainst": 10,
        "goalDiff": 8,
        "avgGoalsFor": 1.8,
        "avgGoalsAgainst": 1,
        "winRate": 0.4,
        "drawRate": 0.5,
        "lossRate": 0.1,
        "cleanSheets": 3,
        "cleanSheetRate": 0.3,
        "failedToScore": 2,
        "failedToScoreRate": 0.2,
        "goalDiffs": [
          0,
          2,
          1,
          3,
          0,
          0,
          3,
          0,
          -1,
          0
        ],
        "goalDiffPerMatch": 0.8
      },
      "worldCupStats": {
        "worldCupMatches": 193,
        "worldCupWins": 89,
        "worldCupDraws": 49,
        "worldCupLosses": 55,
        "worldCupWinRate": 0.46113989637305697,
        "worldCupGoalsFor": 299,
        "worldCupGoalsAgainst": 231
      },
      "currentTournamentStats": {
        "tournamentMatches": 6,
        "tournamentWins": 3,
        "tournamentDraws": 2,
        "tournamentLosses": 1,
        "tournamentPoints": 11,
        "tournamentGoalsFor": 10,
        "tournamentGoalsAgainst": 6,
        "tournamentGoalDiff": 4,
        "tournamentWinRate": 0.5
      },
      "styleTags": [
        "大赛经验丰富"
      ],
      "strengths": [
        "大赛经验",
        "稳定性",
        "当届势头"
      ],
      "weaknesses": [
        "排名实力"
      ],
      "keyInsights": [
        "Switzerland 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "NOR",
      "teamName": "Norway",
      "powerScore": 53.82,
      "rankingStrength": 39.12,
      "formIndex": 55,
      "attackIndex": 62.17,
      "defenseIndex": 53.83,
      "worldCupExperienceIndex": 72.97,
      "momentumIndex": 72.78,
      "stabilityIndex": 64.98,
      "darkHorseIndex": 60.38,
      "upsetRisk": 24.45,
      "recentStats": {
        "matches": 10,
        "wins": 6,
        "draws": 2,
        "losses": 2,
        "goalsFor": 21,
        "goalsAgainst": 14,
        "goalDiff": 7,
        "avgGoalsFor": 2.1,
        "avgGoalsAgainst": 1.4,
        "winRate": 0.6,
        "drawRate": 0.2,
        "lossRate": 0.2,
        "cleanSheets": 1,
        "cleanSheetRate": 0.1,
        "failedToScore": 1,
        "failedToScoreRate": 0.1,
        "goalDiffs": [
          1,
          1,
          -3,
          1,
          3,
          0,
          2,
          0,
          -1,
          3
        ],
        "goalDiffPerMatch": 0.7
      },
      "worldCupStats": {
        "worldCupMatches": 158,
        "worldCupWins": 63,
        "worldCupDraws": 36,
        "worldCupLosses": 59,
        "worldCupWinRate": 0.3987341772151899,
        "worldCupGoalsFor": 242,
        "worldCupGoalsAgainst": 210
      },
      "currentTournamentStats": {
        "tournamentMatches": 6,
        "tournamentWins": 4,
        "tournamentDraws": 0,
        "tournamentLosses": 2,
        "tournamentPoints": 12,
        "tournamentGoalsFor": 13,
        "tournamentGoalsAgainst": 11,
        "tournamentGoalDiff": 2,
        "tournamentWinRate": 0.6666666666666666
      },
      "styleTags": [],
      "strengths": [
        "大赛经验",
        "当届势头",
        "稳定性"
      ],
      "weaknesses": [
        "排名实力"
      ],
      "keyInsights": [
        "Norway 需要提升整体表现",
        "有黑马潜力"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "URU",
      "teamName": "Uruguay",
      "powerScore": 53.78,
      "rankingStrength": 72.37,
      "formIndex": 33.5,
      "attackIndex": 34.65,
      "defenseIndex": 61.11,
      "worldCupExperienceIndex": 79.56,
      "momentumIndex": 19.44,
      "stabilityIndex": 64.82,
      "darkHorseIndex": 34.16,
      "upsetRisk": 42.78,
      "recentStats": {
        "matches": 10,
        "wins": 2,
        "draws": 6,
        "losses": 2,
        "goalsFor": 8,
        "goalsAgainst": 11,
        "goalDiff": -3,
        "avgGoalsFor": 0.8,
        "avgGoalsAgainst": 1.1,
        "winRate": 0.2,
        "drawRate": 0.6,
        "lossRate": 0.2,
        "cleanSheets": 4,
        "cleanSheetRate": 0.4,
        "failedToScore": 4,
        "failedToScoreRate": 0.4,
        "goalDiffs": [
          -1,
          0,
          0,
          0,
          0,
          -4,
          0,
          1,
          1,
          0
        ],
        "goalDiffPerMatch": -0.3
      },
      "worldCupStats": {
        "worldCupMatches": 252,
        "worldCupWins": 109,
        "worldCupDraws": 68,
        "worldCupLosses": 75,
        "worldCupWinRate": 0.43253968253968256,
        "worldCupGoalsFor": 354,
        "worldCupGoalsAgainst": 278
      },
      "currentTournamentStats": {
        "tournamentMatches": 3,
        "tournamentWins": 0,
        "tournamentDraws": 2,
        "tournamentLosses": 1,
        "tournamentPoints": 2,
        "tournamentGoalsFor": 3,
        "tournamentGoalsAgainst": 4,
        "tournamentGoalDiff": -1,
        "tournamentWinRate": 0
      },
      "styleTags": [
        "大赛经验丰富"
      ],
      "strengths": [
        "大赛经验",
        "排名实力",
        "稳定性"
      ],
      "weaknesses": [
        "攻击力",
        "近期状态",
        "当届势头"
      ],
      "keyInsights": [
        "Uruguay 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "CIV",
      "teamName": "Ivory Coast",
      "powerScore": 53.49,
      "rankingStrength": 35.57,
      "formIndex": 56.5,
      "attackIndex": 59.49,
      "defenseIndex": 62.18,
      "worldCupExperienceIndex": 73.73,
      "momentumIndex": 59.58,
      "stabilityIndex": 65.31,
      "darkHorseIndex": 61.03,
      "upsetRisk": 20.42,
      "recentStats": {
        "matches": 10,
        "wins": 7,
        "draws": 0,
        "losses": 3,
        "goalsFor": 20,
        "goalsAgainst": 10,
        "goalDiff": 10,
        "avgGoalsFor": 2,
        "avgGoalsAgainst": 1,
        "winRate": 0.7,
        "drawRate": 0,
        "lossRate": 0.3,
        "cleanSheets": 5,
        "cleanSheetRate": 0.5,
        "failedToScore": 0,
        "failedToScoreRate": 0,
        "goalDiffs": [
          -1,
          2,
          -1,
          1,
          1,
          1,
          4,
          -1,
          3,
          1
        ],
        "goalDiffPerMatch": 1
      },
      "worldCupStats": {
        "worldCupMatches": 108,
        "worldCupWins": 59,
        "worldCupDraws": 29,
        "worldCupLosses": 20,
        "worldCupWinRate": 0.5462962962962963,
        "worldCupGoalsFor": 198,
        "worldCupGoalsAgainst": 88
      },
      "currentTournamentStats": {
        "tournamentMatches": 4,
        "tournamentWins": 2,
        "tournamentDraws": 0,
        "tournamentLosses": 2,
        "tournamentPoints": 6,
        "tournamentGoalsFor": 5,
        "tournamentGoalsAgainst": 4,
        "tournamentGoalDiff": 1,
        "tournamentWinRate": 0.5
      },
      "styleTags": [],
      "strengths": [
        "大赛经验",
        "稳定性",
        "防守力"
      ],
      "weaknesses": [
        "排名实力"
      ],
      "keyInsights": [
        "Ivory Coast 需要提升整体表现",
        "有黑马潜力"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "KOR",
      "teamName": "South Korea",
      "powerScore": 52.17,
      "rankingStrength": 51.57,
      "formIndex": 46,
      "attackIndex": 39.83,
      "defenseIndex": 59.62,
      "worldCupExperienceIndex": 81.04,
      "momentumIndex": 46.11,
      "stabilityIndex": 43.63,
      "darkHorseIndex": 49.6,
      "upsetRisk": 31.64,
      "recentStats": {
        "matches": 10,
        "wins": 6,
        "draws": 0,
        "losses": 4,
        "goalsFor": 13,
        "goalsAgainst": 8,
        "goalDiff": 5,
        "avgGoalsFor": 1.3,
        "avgGoalsAgainst": 0.8,
        "winRate": 0.6,
        "drawRate": 0,
        "lossRate": 0.4,
        "cleanSheets": 5,
        "cleanSheetRate": 0.5,
        "failedToScore": 4,
        "failedToScoreRate": 0.4,
        "goalDiffs": [
          -1,
          -1,
          1,
          1,
          5,
          -1,
          -4,
          1,
          2,
          2
        ],
        "goalDiffPerMatch": 0.5
      },
      "worldCupStats": {
        "worldCupMatches": 208,
        "worldCupWins": 112,
        "worldCupDraws": 55,
        "worldCupLosses": 41,
        "worldCupWinRate": 0.5384615384615384,
        "worldCupGoalsFor": 377,
        "worldCupGoalsAgainst": 179
      },
      "currentTournamentStats": {
        "tournamentMatches": 3,
        "tournamentWins": 1,
        "tournamentDraws": 0,
        "tournamentLosses": 2,
        "tournamentPoints": 3,
        "tournamentGoalsFor": 2,
        "tournamentGoalsAgainst": 3,
        "tournamentGoalDiff": -1,
        "tournamentWinRate": 0.3333333333333333
      },
      "styleTags": [
        "高波动",
        "大赛经验丰富"
      ],
      "strengths": [
        "大赛经验",
        "防守力",
        "排名实力"
      ],
      "weaknesses": [
        "近期状态",
        "稳定性",
        "攻击力"
      ],
      "keyInsights": [
        "South Korea 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "AUT",
      "teamName": "Austria",
      "powerScore": 52.04,
      "rankingStrength": 48.02,
      "formIndex": 46.5,
      "attackIndex": 51.99,
      "defenseIndex": 54.2,
      "worldCupExperienceIndex": 76.79,
      "momentumIndex": 46.25,
      "stabilityIndex": 54.11,
      "darkHorseIndex": 49.91,
      "upsetRisk": 29.93,
      "recentStats": {
        "matches": 10,
        "wins": 5,
        "draws": 2,
        "losses": 3,
        "goalsFor": 16,
        "goalsAgainst": 12,
        "goalDiff": 4,
        "avgGoalsFor": 1.6,
        "avgGoalsAgainst": 1.2,
        "winRate": 0.5,
        "drawRate": 0.2,
        "lossRate": 0.3,
        "cleanSheets": 3,
        "cleanSheetRate": 0.3,
        "failedToScore": 3,
        "failedToScoreRate": 0.3,
        "goalDiffs": [
          -3,
          0,
          -2,
          2,
          1,
          1,
          4,
          0,
          2,
          -1
        ],
        "goalDiffPerMatch": 0.4
      },
      "worldCupStats": {
        "worldCupMatches": 175,
        "worldCupWins": 83,
        "worldCupDraws": 35,
        "worldCupLosses": 57,
        "worldCupWinRate": 0.4742857142857143,
        "worldCupGoalsFor": 303,
        "worldCupGoalsAgainst": 215
      },
      "currentTournamentStats": {
        "tournamentMatches": 4,
        "tournamentWins": 1,
        "tournamentDraws": 1,
        "tournamentLosses": 2,
        "tournamentPoints": 4,
        "tournamentGoalsFor": 6,
        "tournamentGoalsAgainst": 9,
        "tournamentGoalDiff": -3,
        "tournamentWinRate": 0.25
      },
      "styleTags": [
        "大赛经验丰富"
      ],
      "strengths": [
        "大赛经验",
        "防守力",
        "稳定性"
      ],
      "weaknesses": [
        "排名实力",
        "近期状态",
        "当届势头"
      ],
      "keyInsights": [
        "Austria 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "ECU",
      "teamName": "Ecuador",
      "powerScore": 51.62,
      "rankingStrength": 49.79,
      "formIndex": 43.5,
      "attackIndex": 34.81,
      "defenseIndex": 72.48,
      "worldCupExperienceIndex": 73.65,
      "momentumIndex": 40.83,
      "stabilityIndex": 64.65,
      "darkHorseIndex": 51.11,
      "upsetRisk": 26.25,
      "recentStats": {
        "matches": 10,
        "wins": 4,
        "draws": 4,
        "losses": 2,
        "goalsFor": 11,
        "goalsAgainst": 7,
        "goalDiff": 4,
        "avgGoalsFor": 1.1,
        "avgGoalsAgainst": 0.7,
        "winRate": 0.4,
        "drawRate": 0.4,
        "lossRate": 0.2,
        "cleanSheets": 4,
        "cleanSheetRate": 0.4,
        "failedToScore": 4,
        "failedToScoreRate": 0.4,
        "goalDiffs": [
          -2,
          1,
          0,
          -1,
          3,
          1,
          0,
          0,
          2,
          0
        ],
        "goalDiffPerMatch": 0.4
      },
      "worldCupStats": {
        "worldCupMatches": 196,
        "worldCupWins": 68,
        "worldCupDraws": 49,
        "worldCupLosses": 79,
        "worldCupWinRate": 0.3469387755102041,
        "worldCupGoalsFor": 226,
        "worldCupGoalsAgainst": 244
      },
      "currentTournamentStats": {
        "tournamentMatches": 4,
        "tournamentWins": 1,
        "tournamentDraws": 1,
        "tournamentLosses": 2,
        "tournamentPoints": 4,
        "tournamentGoalsFor": 2,
        "tournamentGoalsAgainst": 4,
        "tournamentGoalDiff": -2,
        "tournamentWinRate": 0.25
      },
      "styleTags": [],
      "strengths": [
        "大赛经验",
        "防守力",
        "稳定性"
      ],
      "weaknesses": [
        "近期状态",
        "当届势头",
        "攻击力"
      ],
      "keyInsights": [
        "Ecuador 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "CZE",
      "teamName": "Czech Republic",
      "powerScore": 47.61,
      "rankingStrength": 40.9,
      "formIndex": 48,
      "attackIndex": 55.22,
      "defenseIndex": 50.22,
      "worldCupExperienceIndex": 69.56,
      "momentumIndex": 10,
      "stabilityIndex": 50.73,
      "darkHorseIndex": 44.73,
      "upsetRisk": 28.92,
      "recentStats": {
        "matches": 10,
        "wins": 4,
        "draws": 3,
        "losses": 3,
        "goalsFor": 21,
        "goalsAgainst": 14,
        "goalDiff": 7,
        "avgGoalsFor": 2.1,
        "avgGoalsAgainst": 1.4,
        "winRate": 0.4,
        "drawRate": 0.3,
        "lossRate": 0.3,
        "cleanSheets": 2,
        "cleanSheetRate": 0.2,
        "failedToScore": 1,
        "failedToScoreRate": 0.1,
        "goalDiffs": [
          -3,
          0,
          -1,
          4,
          1,
          0,
          0,
          6,
          1,
          -1
        ],
        "goalDiffPerMatch": 0.7
      },
      "worldCupStats": {
        "worldCupMatches": 91,
        "worldCupWins": 44,
        "worldCupDraws": 19,
        "worldCupLosses": 28,
        "worldCupWinRate": 0.4835164835164835,
        "worldCupGoalsFor": 161,
        "worldCupGoalsAgainst": 85
      },
      "currentTournamentStats": {
        "tournamentMatches": 3,
        "tournamentWins": 0,
        "tournamentDraws": 1,
        "tournamentLosses": 2,
        "tournamentPoints": 1,
        "tournamentGoalsFor": 2,
        "tournamentGoalsAgainst": 6,
        "tournamentGoalDiff": -4,
        "tournamentWinRate": 0
      },
      "styleTags": [],
      "strengths": [
        "大赛经验",
        "攻击力",
        "稳定性"
      ],
      "weaknesses": [
        "近期状态",
        "排名实力",
        "当届势头"
      ],
      "keyInsights": [
        "Czech Republic 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "ALG",
      "teamName": "Algeria",
      "powerScore": 47.57,
      "rankingStrength": 32.01,
      "formIndex": 49,
      "attackIndex": 51.35,
      "defenseIndex": 56.95,
      "worldCupExperienceIndex": 72.3,
      "momentumIndex": 43.33,
      "stabilityIndex": 39.05,
      "darkHorseIndex": 56.1,
      "upsetRisk": 34.09,
      "recentStats": {
        "matches": 10,
        "wins": 5,
        "draws": 2,
        "losses": 3,
        "goalsFor": 18,
        "goalsAgainst": 11,
        "goalDiff": 7,
        "avgGoalsFor": 1.8,
        "avgGoalsAgainst": 1.1,
        "winRate": 0.5,
        "drawRate": 0.2,
        "lossRate": 0.3,
        "cleanSheets": 5,
        "cleanSheetRate": 0.5,
        "failedToScore": 4,
        "failedToScoreRate": 0.4,
        "goalDiffs": [
          -2,
          0,
          1,
          -3,
          4,
          1,
          0,
          7,
          -2,
          1
        ],
        "goalDiffPerMatch": 0.7
      },
      "worldCupStats": {
        "worldCupMatches": 124,
        "worldCupWins": 57,
        "worldCupDraws": 30,
        "worldCupLosses": 37,
        "worldCupWinRate": 0.4596774193548387,
        "worldCupGoalsFor": 195,
        "worldCupGoalsAgainst": 133
      },
      "currentTournamentStats": {
        "tournamentMatches": 4,
        "tournamentWins": 1,
        "tournamentDraws": 1,
        "tournamentLosses": 2,
        "tournamentPoints": 4,
        "tournamentGoalsFor": 5,
        "tournamentGoalsAgainst": 9,
        "tournamentGoalDiff": -4,
        "tournamentWinRate": 0.25
      },
      "styleTags": [
        "高波动"
      ],
      "strengths": [
        "大赛经验",
        "防守力",
        "攻击力"
      ],
      "weaknesses": [
        "当届势头",
        "稳定性",
        "排名实力"
      ],
      "keyInsights": [
        "Algeria 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "CAN",
      "teamName": "Canada",
      "powerScore": 46.86,
      "rankingStrength": 28.45,
      "formIndex": 47.5,
      "attackIndex": 46.33,
      "defenseIndex": 61.41,
      "worldCupExperienceIndex": 70.9,
      "momentumIndex": 61,
      "stabilityIndex": 55.43,
      "darkHorseIndex": 61.4,
      "upsetRisk": 26.32,
      "recentStats": {
        "matches": 10,
        "wins": 4,
        "draws": 4,
        "losses": 2,
        "goalsFor": 16,
        "goalsAgainst": 9,
        "goalDiff": 7,
        "avgGoalsFor": 1.6,
        "avgGoalsAgainst": 0.9,
        "winRate": 0.4,
        "drawRate": 0.4,
        "lossRate": 0.2,
        "cleanSheets": 5,
        "cleanSheetRate": 0.5,
        "failedToScore": 2,
        "failedToScoreRate": 0.2,
        "goalDiffs": [
          -3,
          1,
          -1,
          6,
          0,
          0,
          2,
          0,
          0,
          2
        ],
        "goalDiffPerMatch": 0.7
      },
      "worldCupStats": {
        "worldCupMatches": 114,
        "worldCupWins": 51,
        "worldCupDraws": 25,
        "worldCupLosses": 38,
        "worldCupWinRate": 0.4473684210526316,
        "worldCupGoalsFor": 184,
        "worldCupGoalsAgainst": 128
      },
      "currentTournamentStats": {
        "tournamentMatches": 5,
        "tournamentWins": 2,
        "tournamentDraws": 1,
        "tournamentLosses": 2,
        "tournamentPoints": 7,
        "tournamentGoalsFor": 9,
        "tournamentGoalsAgainst": 6,
        "tournamentGoalDiff": 3,
        "tournamentWinRate": 0.4
      },
      "styleTags": [],
      "strengths": [
        "大赛经验",
        "防守力",
        "当届势头"
      ],
      "weaknesses": [
        "近期状态",
        "攻击力",
        "排名实力"
      ],
      "keyInsights": [
        "Canada 需要提升整体表现",
        "有黑马潜力"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "EGY",
      "teamName": "Egypt",
      "powerScore": 46.86,
      "rankingStrength": 33.79,
      "formIndex": 43,
      "attackIndex": 42.97,
      "defenseIndex": 62.03,
      "worldCupExperienceIndex": 74.9,
      "momentumIndex": 49.67,
      "stabilityIndex": 67.52,
      "darkHorseIndex": 56.26,
      "upsetRisk": 23.99,
      "recentStats": {
        "matches": 10,
        "wins": 3,
        "draws": 5,
        "losses": 2,
        "goalsFor": 14,
        "goalsAgainst": 9,
        "goalDiff": 5,
        "avgGoalsFor": 1.4,
        "avgGoalsAgainst": 0.9,
        "winRate": 0.3,
        "drawRate": 0.5,
        "lossRate": 0.2,
        "cleanSheets": 4,
        "cleanSheetRate": 0.4,
        "failedToScore": 2,
        "failedToScoreRate": 0.2,
        "goalDiffs": [
          -1,
          0,
          0,
          2,
          0,
          -1,
          1,
          0,
          4,
          0
        ],
        "goalDiffPerMatch": 0.5
      },
      "worldCupStats": {
        "worldCupMatches": 123,
        "worldCupWins": 66,
        "worldCupDraws": 28,
        "worldCupLosses": 29,
        "worldCupWinRate": 0.5365853658536586,
        "worldCupGoalsFor": 209,
        "worldCupGoalsAgainst": 115
      },
      "currentTournamentStats": {
        "tournamentMatches": 5,
        "tournamentWins": 1,
        "tournamentDraws": 3,
        "tournamentLosses": 1,
        "tournamentPoints": 6,
        "tournamentGoalsFor": 8,
        "tournamentGoalsAgainst": 7,
        "tournamentGoalDiff": 1,
        "tournamentWinRate": 0.2
      },
      "styleTags": [],
      "strengths": [
        "大赛经验",
        "稳定性",
        "防守力"
      ],
      "weaknesses": [
        "近期状态",
        "攻击力",
        "排名实力"
      ],
      "keyInsights": [
        "Egypt 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "SCO",
      "teamName": "Scotland",
      "powerScore": 46.68,
      "rankingStrength": 37.35,
      "formIndex": 43,
      "attackIndex": 48.5,
      "defenseIndex": 51.64,
      "worldCupExperienceIndex": 75.84,
      "momentumIndex": 40.56,
      "stabilityIndex": 43.61,
      "darkHorseIndex": 51.12,
      "upsetRisk": 34.98,
      "recentStats": {
        "matches": 10,
        "wins": 5,
        "draws": 0,
        "losses": 5,
        "goalsFor": 17,
        "goalsAgainst": 13,
        "goalDiff": 4,
        "avgGoalsFor": 1.7,
        "avgGoalsAgainst": 1.3,
        "winRate": 0.5,
        "drawRate": 0,
        "lossRate": 0.5,
        "cleanSheets": 2,
        "cleanSheetRate": 0.2,
        "failedToScore": 4,
        "failedToScoreRate": 0.4,
        "goalDiffs": [
          -3,
          -1,
          1,
          4,
          3,
          -1,
          -1,
          2,
          -1,
          1
        ],
        "goalDiffPerMatch": 0.4
      },
      "worldCupStats": {
        "worldCupMatches": 165,
        "worldCupWins": 77,
        "worldCupDraws": 37,
        "worldCupLosses": 51,
        "worldCupWinRate": 0.4666666666666667,
        "worldCupGoalsFor": 241,
        "worldCupGoalsAgainst": 190
      },
      "currentTournamentStats": {
        "tournamentMatches": 3,
        "tournamentWins": 1,
        "tournamentDraws": 0,
        "tournamentLosses": 2,
        "tournamentPoints": 3,
        "tournamentGoalsFor": 1,
        "tournamentGoalsAgainst": 4,
        "tournamentGoalDiff": -3,
        "tournamentWinRate": 0.3333333333333333
      },
      "styleTags": [
        "高波动",
        "大赛经验丰富"
      ],
      "strengths": [
        "大赛经验",
        "防守力"
      ],
      "weaknesses": [
        "近期状态",
        "当届势头",
        "排名实力"
      ],
      "keyInsights": [
        "Scotland 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "AUS",
      "teamName": "Australia",
      "powerScore": 46.53,
      "rankingStrength": 46.24,
      "formIndex": 34.5,
      "attackIndex": 31.39,
      "defenseIndex": 58.89,
      "worldCupExperienceIndex": 80.65,
      "momentumIndex": 45,
      "stabilityIndex": 47.54,
      "darkHorseIndex": 48.22,
      "upsetRisk": 34.86,
      "recentStats": {
        "matches": 10,
        "wins": 3,
        "draws": 3,
        "losses": 4,
        "goalsFor": 10,
        "goalsAgainst": 10,
        "goalDiff": 0,
        "avgGoalsFor": 1,
        "avgGoalsAgainst": 1,
        "winRate": 0.3,
        "drawRate": 0.3,
        "lossRate": 0.4,
        "cleanSheets": 3,
        "cleanSheetRate": 0.3,
        "failedToScore": 5,
        "failedToScoreRate": 0.5,
        "goalDiffs": [
          0,
          0,
          -2,
          2,
          0,
          -1,
          4,
          1,
          -3,
          -1
        ],
        "goalDiffPerMatch": 0
      },
      "worldCupStats": {
        "worldCupMatches": 195,
        "worldCupWins": 107,
        "worldCupDraws": 48,
        "worldCupLosses": 40,
        "worldCupWinRate": 0.5487179487179488,
        "worldCupGoalsFor": 444,
        "worldCupGoalsAgainst": 169
      },
      "currentTournamentStats": {
        "tournamentMatches": 4,
        "tournamentWins": 1,
        "tournamentDraws": 2,
        "tournamentLosses": 1,
        "tournamentPoints": 5,
        "tournamentGoalsFor": 3,
        "tournamentGoalsAgainst": 3,
        "tournamentGoalDiff": 0,
        "tournamentWinRate": 0.25
      },
      "styleTags": [
        "大赛经验丰富"
      ],
      "strengths": [
        "大赛经验",
        "防守力"
      ],
      "weaknesses": [
        "当届势头",
        "近期状态",
        "攻击力"
      ],
      "keyInsights": [
        "Australia 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "PAR",
      "teamName": "Paraguay",
      "powerScore": 41.11,
      "rankingStrength": 23.12,
      "formIndex": 38.5,
      "attackIndex": 38.03,
      "defenseIndex": 60.13,
      "worldCupExperienceIndex": 76.19,
      "momentumIndex": 39,
      "stabilityIndex": 55.63,
      "darkHorseIndex": 56.36,
      "upsetRisk": 28.7,
      "recentStats": {
        "matches": 10,
        "wins": 4,
        "draws": 2,
        "losses": 4,
        "goalsFor": 12,
        "goalsAgainst": 11,
        "goalDiff": 1,
        "avgGoalsFor": 1.2,
        "avgGoalsAgainst": 1.1,
        "winRate": 0.4,
        "drawRate": 0.2,
        "lossRate": 0.4,
        "cleanSheets": 4,
        "cleanSheetRate": 0.4,
        "failedToScore": 2,
        "failedToScoreRate": 0.2,
        "goalDiffs": [
          -1,
          0,
          0,
          1,
          -3,
          4,
          -1,
          1,
          1,
          -1
        ],
        "goalDiffPerMatch": 0.1
      },
      "worldCupStats": {
        "worldCupMatches": 222,
        "worldCupWins": 84,
        "worldCupDraws": 56,
        "worldCupLosses": 82,
        "worldCupWinRate": 0.3783783783783784,
        "worldCupGoalsFor": 260,
        "worldCupGoalsAgainst": 269
      },
      "currentTournamentStats": {
        "tournamentMatches": 5,
        "tournamentWins": 1,
        "tournamentDraws": 2,
        "tournamentLosses": 2,
        "tournamentPoints": 5,
        "tournamentGoalsFor": 3,
        "tournamentGoalsAgainst": 6,
        "tournamentGoalDiff": -3,
        "tournamentWinRate": 0.2
      },
      "styleTags": [
        "大赛经验丰富"
      ],
      "strengths": [
        "大赛经验",
        "防守力",
        "稳定性"
      ],
      "weaknesses": [
        "近期状态",
        "攻击力",
        "排名实力"
      ],
      "keyInsights": [
        "Paraguay 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "SWE",
      "teamName": "Sweden",
      "powerScore": 38.38,
      "rankingStrength": 17.78,
      "formIndex": 36,
      "attackIndex": 57.45,
      "defenseIndex": 32.56,
      "worldCupExperienceIndex": 80.5,
      "momentumIndex": 47.92,
      "stabilityIndex": 48.35,
      "darkHorseIndex": 53.87,
      "upsetRisk": 36.43,
      "recentStats": {
        "matches": 10,
        "wins": 3,
        "draws": 3,
        "losses": 4,
        "goalsFor": 18,
        "goalsAgainst": 23,
        "goalDiff": -5,
        "avgGoalsFor": 1.8,
        "avgGoalsAgainst": 2.3,
        "winRate": 0.3,
        "drawRate": 0.3,
        "lossRate": 0.4,
        "cleanSheets": 0,
        "cleanSheetRate": 0,
        "failedToScore": 1,
        "failedToScoreRate": 0.1,
        "goalDiffs": [
          -3,
          0,
          -4,
          4,
          0,
          -2,
          1,
          2,
          0,
          -3
        ],
        "goalDiffPerMatch": -0.5
      },
      "worldCupStats": {
        "worldCupMatches": 204,
        "worldCupWins": 108,
        "worldCupDraws": 37,
        "worldCupLosses": 59,
        "worldCupWinRate": 0.5294117647058824,
        "worldCupGoalsFor": 377,
        "worldCupGoalsAgainst": 227
      },
      "currentTournamentStats": {
        "tournamentMatches": 4,
        "tournamentWins": 1,
        "tournamentDraws": 1,
        "tournamentLosses": 2,
        "tournamentPoints": 4,
        "tournamentGoalsFor": 7,
        "tournamentGoalsAgainst": 10,
        "tournamentGoalDiff": -3,
        "tournamentWinRate": 0.25
      },
      "styleTags": [
        "大赛经验丰富"
      ],
      "strengths": [
        "大赛经验",
        "攻击力"
      ],
      "weaknesses": [
        "近期状态",
        "防守力",
        "排名实力"
      ],
      "keyInsights": [
        "Sweden 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "BIH",
      "teamName": "Bosnia and Herzegovina",
      "powerScore": 38.12,
      "rankingStrength": 19.56,
      "formIndex": 36.5,
      "attackIndex": 41,
      "defenseIndex": 51.83,
      "worldCupExperienceIndex": 66.76,
      "momentumIndex": 44.58,
      "stabilityIndex": 67.31,
      "darkHorseIndex": 56.56,
      "upsetRisk": 27.28,
      "recentStats": {
        "matches": 10,
        "wins": 2,
        "draws": 6,
        "losses": 2,
        "goalsFor": 12,
        "goalsAgainst": 13,
        "goalDiff": -1,
        "avgGoalsFor": 1.2,
        "avgGoalsAgainst": 1.3,
        "winRate": 0.2,
        "drawRate": 0.6,
        "lossRate": 0.2,
        "cleanSheets": 1,
        "cleanSheetRate": 0.1,
        "failedToScore": 2,
        "failedToScoreRate": 0.2,
        "goalDiffs": [
          -2,
          2,
          -3,
          0,
          0,
          0,
          0,
          0,
          0,
          2
        ],
        "goalDiffPerMatch": -0.1
      },
      "worldCupStats": {
        "worldCupMatches": 83,
        "worldCupWins": 36,
        "worldCupDraws": 19,
        "worldCupLosses": 28,
        "worldCupWinRate": 0.43373493975903615,
        "worldCupGoalsFor": 149,
        "worldCupGoalsAgainst": 102
      },
      "currentTournamentStats": {
        "tournamentMatches": 4,
        "tournamentWins": 1,
        "tournamentDraws": 1,
        "tournamentLosses": 2,
        "tournamentPoints": 4,
        "tournamentGoalsFor": 5,
        "tournamentGoalsAgainst": 8,
        "tournamentGoalDiff": -3,
        "tournamentWinRate": 0.25
      },
      "styleTags": [],
      "strengths": [
        "稳定性",
        "大赛经验",
        "防守力"
      ],
      "weaknesses": [
        "攻击力",
        "近期状态",
        "排名实力"
      ],
      "keyInsights": [
        "Bosnia and Herzegovina 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "COD",
      "teamName": "DR Congo",
      "powerScore": 35.34,
      "rankingStrength": 10.67,
      "formIndex": 40,
      "attackIndex": 34.33,
      "defenseIndex": 51,
      "worldCupExperienceIndex": 70.67,
      "momentumIndex": 48.33,
      "stabilityIndex": 58.58,
      "darkHorseIndex": 61.13,
      "upsetRisk": 27.42,
      "recentStats": {
        "matches": 10,
        "wins": 4,
        "draws": 2,
        "losses": 4,
        "goalsFor": 12,
        "goalsAgainst": 8,
        "goalDiff": 4,
        "avgGoalsFor": 1.2,
        "avgGoalsAgainst": 0.8,
        "winRate": 0.4,
        "drawRate": 0.2,
        "lossRate": 0.4,
        "cleanSheets": 4,
        "cleanSheetRate": 0.4,
        "failedToScore": 3,
        "failedToScoreRate": 0.3,
        "goalDiffs": [
          -1,
          2,
          -1,
          0,
          -1,
          0,
          1,
          2,
          -1,
          3
        ],
        "goalDiffPerMatch": 0.4
      },
      "worldCupStats": {
        "worldCupMatches": 104,
        "worldCupWins": 49,
        "worldCupDraws": 23,
        "worldCupLosses": 32,
        "worldCupWinRate": 0.47115384615384615,
        "worldCupGoalsFor": 164,
        "worldCupGoalsAgainst": 120
      },
      "currentTournamentStats": {
        "tournamentMatches": 4,
        "tournamentWins": 1,
        "tournamentDraws": 1,
        "tournamentLosses": 2,
        "tournamentPoints": 4,
        "tournamentGoalsFor": 5,
        "tournamentGoalsAgainst": 5,
        "tournamentGoalDiff": 0,
        "tournamentWinRate": 0.25
      },
      "styleTags": [],
      "strengths": [
        "大赛经验",
        "稳定性",
        "防守力"
      ],
      "weaknesses": [
        "近期状态",
        "攻击力",
        "排名实力"
      ],
      "keyInsights": [
        "DR Congo 需要提升整体表现",
        "有黑马潜力"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "GHA",
      "teamName": "Ghana",
      "powerScore": 33.87,
      "rankingStrength": 30.23,
      "formIndex": 15.5,
      "attackIndex": 23.11,
      "defenseIndex": 49.37,
      "worldCupExperienceIndex": 72.75,
      "momentumIndex": 42.08,
      "stabilityIndex": 46,
      "darkHorseIndex": 46.58,
      "upsetRisk": 41.39,
      "recentStats": {
        "matches": 10,
        "wins": 1,
        "draws": 2,
        "losses": 7,
        "goalsFor": 5,
        "goalsAgainst": 16,
        "goalDiff": -11,
        "avgGoalsFor": 0.5,
        "avgGoalsAgainst": 1.6,
        "winRate": 0.1,
        "drawRate": 0.2,
        "lossRate": 0.7,
        "cleanSheets": 2,
        "cleanSheetRate": 0.2,
        "failedToScore": 5,
        "failedToScoreRate": 0.5,
        "goalDiffs": [
          -1,
          -1,
          0,
          1,
          0,
          -2,
          -1,
          -4,
          -1,
          -2
        ],
        "goalDiffPerMatch": -1.1
      },
      "worldCupStats": {
        "worldCupMatches": 120,
        "worldCupWins": 58,
        "worldCupDraws": 30,
        "worldCupLosses": 32,
        "worldCupWinRate": 0.48333333333333334,
        "worldCupGoalsFor": 184,
        "worldCupGoalsAgainst": 104
      },
      "currentTournamentStats": {
        "tournamentMatches": 4,
        "tournamentWins": 1,
        "tournamentDraws": 1,
        "tournamentLosses": 2,
        "tournamentPoints": 4,
        "tournamentGoalsFor": 2,
        "tournamentGoalsAgainst": 3,
        "tournamentGoalDiff": -1,
        "tournamentWinRate": 0.25
      },
      "styleTags": [],
      "strengths": [
        "大赛经验"
      ],
      "weaknesses": [
        "排名实力",
        "攻击力",
        "近期状态"
      ],
      "keyInsights": [
        "Ghana 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "CPV",
      "teamName": "Cape Verde",
      "powerScore": 32.7,
      "rankingStrength": 12.45,
      "formIndex": 30.5,
      "attackIndex": 35.5,
      "defenseIndex": 55.08,
      "worldCupExperienceIndex": 61.56,
      "momentumIndex": 20.42,
      "stabilityIndex": 59.2,
      "darkHorseIndex": 53.37,
      "upsetRisk": 33.49,
      "recentStats": {
        "matches": 10,
        "wins": 1,
        "draws": 6,
        "losses": 3,
        "goalsFor": 11,
        "goalsAgainst": 14,
        "goalDiff": -3,
        "avgGoalsFor": 1.1,
        "avgGoalsAgainst": 1.4,
        "winRate": 0.1,
        "drawRate": 0.6,
        "lossRate": 0.3,
        "cleanSheets": 4,
        "cleanSheetRate": 0.4,
        "failedToScore": 4,
        "failedToScoreRate": 0.4,
        "goalDiffs": [
          -1,
          0,
          0,
          0,
          -3,
          3,
          0,
          -2,
          0,
          0
        ],
        "goalDiffPerMatch": -0.3
      },
      "worldCupStats": {
        "worldCupMatches": 54,
        "worldCupWins": 23,
        "worldCupDraws": 10,
        "worldCupLosses": 21,
        "worldCupWinRate": 0.42592592592592593,
        "worldCupGoalsFor": 62,
        "worldCupGoalsAgainst": 65
      },
      "currentTournamentStats": {
        "tournamentMatches": 4,
        "tournamentWins": 0,
        "tournamentDraws": 3,
        "tournamentLosses": 1,
        "tournamentPoints": 3,
        "tournamentGoalsFor": 4,
        "tournamentGoalsAgainst": 5,
        "tournamentGoalDiff": -1,
        "tournamentWinRate": 0
      },
      "styleTags": [],
      "strengths": [
        "大赛经验",
        "稳定性",
        "防守力"
      ],
      "weaknesses": [
        "近期状态",
        "当届势头",
        "排名实力"
      ],
      "keyInsights": [
        "Cape Verde 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "KSA",
      "teamName": "Saudi Arabia",
      "powerScore": 32.18,
      "rankingStrength": 24.9,
      "formIndex": 25.5,
      "attackIndex": 25.29,
      "defenseIndex": 41.52,
      "worldCupExperienceIndex": 78.75,
      "momentumIndex": 10,
      "stabilityIndex": 42.46,
      "darkHorseIndex": 42.96,
      "upsetRisk": 40.28,
      "recentStats": {
        "matches": 10,
        "wins": 2,
        "draws": 3,
        "losses": 5,
        "goalsFor": 8,
        "goalsAgainst": 15,
        "goalDiff": -7,
        "avgGoalsFor": 0.8,
        "avgGoalsAgainst": 1.5,
        "winRate": 0.2,
        "drawRate": 0.3,
        "lossRate": 0.5,
        "cleanSheets": 3,
        "cleanSheetRate": 0.3,
        "failedToScore": 5,
        "failedToScoreRate": 0.5,
        "goalDiffs": [
          0,
          -4,
          0,
          0,
          3,
          -1,
          -1,
          -4,
          -1,
          1
        ],
        "goalDiffPerMatch": -0.7
      },
      "worldCupStats": {
        "worldCupMatches": 176,
        "worldCupWins": 93,
        "worldCupDraws": 42,
        "worldCupLosses": 41,
        "worldCupWinRate": 0.5284090909090909,
        "worldCupGoalsFor": 303,
        "worldCupGoalsAgainst": 165
      },
      "currentTournamentStats": {
        "tournamentMatches": 3,
        "tournamentWins": 0,
        "tournamentDraws": 2,
        "tournamentLosses": 1,
        "tournamentPoints": 2,
        "tournamentGoalsFor": 1,
        "tournamentGoalsAgainst": 5,
        "tournamentGoalDiff": -4,
        "tournamentWinRate": 0
      },
      "styleTags": [
        "高波动",
        "大赛经验丰富"
      ],
      "strengths": [
        "大赛经验"
      ],
      "weaknesses": [
        "攻击力",
        "排名实力",
        "当届势头"
      ],
      "keyInsights": [
        "Saudi Arabia 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "RSA",
      "teamName": "South Africa",
      "powerScore": 30.92,
      "rankingStrength": 0,
      "formIndex": 33,
      "attackIndex": 31.17,
      "defenseIndex": 58.22,
      "worldCupExperienceIndex": 68.73,
      "momentumIndex": 40.83,
      "stabilityIndex": 65.3,
      "darkHorseIndex": 63.06,
      "upsetRisk": 28.5,
      "recentStats": {
        "matches": 10,
        "wins": 3,
        "draws": 3,
        "losses": 4,
        "goalsFor": 9,
        "goalsAgainst": 11,
        "goalDiff": -2,
        "avgGoalsFor": 0.9,
        "avgGoalsAgainst": 1.1,
        "winRate": 0.3,
        "drawRate": 0.3,
        "lossRate": 0.4,
        "cleanSheets": 3,
        "cleanSheetRate": 0.3,
        "failedToScore": 3,
        "failedToScoreRate": 0.3,
        "goalDiffs": [
          -1,
          1,
          0,
          -2,
          1,
          0,
          -1,
          0,
          -1,
          1
        ],
        "goalDiffPerMatch": -0.2
      },
      "worldCupStats": {
        "worldCupMatches": 79,
        "worldCupWins": 40,
        "worldCupDraws": 17,
        "worldCupLosses": 22,
        "worldCupWinRate": 0.5063291139240507,
        "worldCupGoalsFor": 100,
        "worldCupGoalsAgainst": 76
      },
      "currentTournamentStats": {
        "tournamentMatches": 4,
        "tournamentWins": 1,
        "tournamentDraws": 1,
        "tournamentLosses": 2,
        "tournamentPoints": 4,
        "tournamentGoalsFor": 2,
        "tournamentGoalsAgainst": 4,
        "tournamentGoalDiff": -2,
        "tournamentWinRate": 0.25
      },
      "styleTags": [],
      "strengths": [
        "大赛经验",
        "稳定性",
        "防守力"
      ],
      "weaknesses": [
        "近期状态",
        "攻击力",
        "排名实力"
      ],
      "keyInsights": [
        "South Africa 需要提升整体表现",
        "有黑马潜力"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "PAN",
      "teamName": "Panama",
      "powerScore": 27.77,
      "rankingStrength": 16.01,
      "formIndex": 27.5,
      "attackIndex": 27.72,
      "defenseIndex": 34,
      "worldCupExperienceIndex": 68.78,
      "momentumIndex": 3.33,
      "stabilityIndex": 51.07,
      "darkHorseIndex": 43.74,
      "upsetRisk": 37.65,
      "recentStats": {
        "matches": 10,
        "wins": 2,
        "draws": 3,
        "losses": 5,
        "goalsFor": 11,
        "goalsAgainst": 17,
        "goalDiff": -6,
        "avgGoalsFor": 1.1,
        "avgGoalsAgainst": 1.7,
        "winRate": 0.2,
        "drawRate": 0.3,
        "lossRate": 0.5,
        "cleanSheets": 0,
        "cleanSheetRate": 0,
        "failedToScore": 4,
        "failedToScoreRate": 0.4,
        "goalDiffs": [
          -2,
          -1,
          -1,
          0,
          2,
          -4,
          1,
          0,
          -1,
          0
        ],
        "goalDiffPerMatch": -0.6
      },
      "worldCupStats": {
        "worldCupMatches": 112,
        "worldCupWins": 44,
        "worldCupDraws": 26,
        "worldCupLosses": 42,
        "worldCupWinRate": 0.39285714285714285,
        "worldCupGoalsFor": 152,
        "worldCupGoalsAgainst": 146
      },
      "currentTournamentStats": {
        "tournamentMatches": 3,
        "tournamentWins": 0,
        "tournamentDraws": 0,
        "tournamentLosses": 3,
        "tournamentPoints": 0,
        "tournamentGoalsFor": 0,
        "tournamentGoalsAgainst": 4,
        "tournamentGoalDiff": -4,
        "tournamentWinRate": 0
      },
      "styleTags": [],
      "strengths": [
        "大赛经验",
        "稳定性"
      ],
      "weaknesses": [
        "近期状态",
        "排名实力",
        "当届势头"
      ],
      "keyInsights": [
        "Panama 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "QAT",
      "teamName": "Qatar",
      "powerScore": 26.45,
      "rankingStrength": 26.68,
      "formIndex": 17,
      "attackIndex": 18.83,
      "defenseIndex": 25.78,
      "worldCupExperienceIndex": 74.22,
      "momentumIndex": 6.67,
      "stabilityIndex": 40.5,
      "darkHorseIndex": 36.4,
      "upsetRisk": 44.28,
      "recentStats": {
        "matches": 10,
        "wins": 1,
        "draws": 3,
        "losses": 6,
        "goalsFor": 6,
        "goalsAgainst": 19,
        "goalDiff": -13,
        "avgGoalsFor": 0.6,
        "avgGoalsAgainst": 1.9,
        "winRate": 0.1,
        "drawRate": 0.3,
        "lossRate": 0.6,
        "cleanSheets": 1,
        "cleanSheetRate": 0.1,
        "failedToScore": 5,
        "failedToScoreRate": 0.5,
        "goalDiffs": [
          -2,
          -6,
          0,
          0,
          -1,
          -3,
          0,
          -1,
          -1,
          1
        ],
        "goalDiffPerMatch": -1.3
      },
      "worldCupStats": {
        "worldCupMatches": 144,
        "worldCupWins": 67,
        "worldCupDraws": 27,
        "worldCupLosses": 50,
        "worldCupWinRate": 0.4652777777777778,
        "worldCupGoalsFor": 239,
        "worldCupGoalsAgainst": 167
      },
      "currentTournamentStats": {
        "tournamentMatches": 3,
        "tournamentWins": 0,
        "tournamentDraws": 1,
        "tournamentLosses": 2,
        "tournamentPoints": 1,
        "tournamentGoalsFor": 2,
        "tournamentGoalsAgainst": 10,
        "tournamentGoalDiff": -8,
        "tournamentWinRate": 0
      },
      "styleTags": [
        "高波动"
      ],
      "strengths": [
        "大赛经验"
      ],
      "weaknesses": [
        "攻击力",
        "近期状态",
        "当届势头"
      ],
      "keyInsights": [
        "Qatar 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "UZB",
      "teamName": "Uzbekistan",
      "powerScore": 26.37,
      "rankingStrength": 14.23,
      "formIndex": 26,
      "attackIndex": 29.44,
      "defenseIndex": 26,
      "worldCupExperienceIndex": 74.44,
      "momentumIndex": 4.44,
      "stabilityIndex": 44.65,
      "darkHorseIndex": 42.61,
      "upsetRisk": 40.02,
      "recentStats": {
        "matches": 10,
        "wins": 2,
        "draws": 3,
        "losses": 5,
        "goalsFor": 10,
        "goalsAgainst": 18,
        "goalDiff": -8,
        "avgGoalsFor": 1,
        "avgGoalsAgainst": 1.8,
        "winRate": 0.2,
        "drawRate": 0.3,
        "lossRate": 0.5,
        "cleanSheets": 3,
        "cleanSheetRate": 0.3,
        "failedToScore": 4,
        "failedToScoreRate": 0.4,
        "goalDiffs": [
          -2,
          -5,
          -2,
          -1,
          -2,
          0,
          2,
          0,
          0,
          2
        ],
        "goalDiffPerMatch": -0.8
      },
      "worldCupStats": {
        "worldCupMatches": 121,
        "worldCupWins": 64,
        "worldCupDraws": 24,
        "worldCupLosses": 33,
        "worldCupWinRate": 0.5289256198347108,
        "worldCupGoalsFor": 224,
        "worldCupGoalsAgainst": 126
      },
      "currentTournamentStats": {
        "tournamentMatches": 3,
        "tournamentWins": 0,
        "tournamentDraws": 0,
        "tournamentLosses": 3,
        "tournamentPoints": 0,
        "tournamentGoalsFor": 2,
        "tournamentGoalsAgainst": 11,
        "tournamentGoalDiff": -9,
        "tournamentWinRate": 0
      },
      "styleTags": [
        "高波动"
      ],
      "strengths": [
        "大赛经验"
      ],
      "weaknesses": [
        "防守力",
        "排名实力",
        "当届势头"
      ],
      "keyInsights": [
        "Uzbekistan 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "TUN",
      "teamName": "Tunisia",
      "powerScore": 26.22,
      "rankingStrength": 21.34,
      "formIndex": 16,
      "attackIndex": 24.06,
      "defenseIndex": 29.06,
      "worldCupExperienceIndex": 75.97,
      "momentumIndex": 4.44,
      "stabilityIndex": 41.61,
      "darkHorseIndex": 38.23,
      "upsetRisk": 45.08,
      "recentStats": {
        "matches": 10,
        "wins": 1,
        "draws": 3,
        "losses": 6,
        "goalsFor": 7,
        "goalsAgainst": 23,
        "goalDiff": -16,
        "avgGoalsFor": 0.7,
        "avgGoalsAgainst": 2.3,
        "winRate": 0.1,
        "drawRate": 0.3,
        "lossRate": 0.6,
        "cleanSheets": 2,
        "cleanSheetRate": 0.2,
        "failedToScore": 4,
        "failedToScoreRate": 0.4,
        "goalDiffs": [
          -2,
          -4,
          -4,
          -5,
          -1,
          0,
          1,
          0,
          0,
          -1
        ],
        "goalDiffPerMatch": -1.6
      },
      "worldCupStats": {
        "worldCupMatches": 143,
        "worldCupWins": 74,
        "worldCupDraws": 36,
        "worldCupLosses": 33,
        "worldCupWinRate": 0.5174825174825175,
        "worldCupGoalsFor": 230,
        "worldCupGoalsAgainst": 124
      },
      "currentTournamentStats": {
        "tournamentMatches": 3,
        "tournamentWins": 0,
        "tournamentDraws": 0,
        "tournamentLosses": 3,
        "tournamentPoints": 0,
        "tournamentGoalsFor": 2,
        "tournamentGoalsAgainst": 12,
        "tournamentGoalDiff": -10,
        "tournamentWinRate": 0
      },
      "styleTags": [
        "高波动",
        "大赛经验丰富"
      ],
      "strengths": [
        "大赛经验"
      ],
      "weaknesses": [
        "排名实力",
        "近期状态",
        "当届势头"
      ],
      "keyInsights": [
        "Tunisia 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "HAI",
      "teamName": "Haiti",
      "powerScore": 25.53,
      "rankingStrength": 7.11,
      "formIndex": 29,
      "attackIndex": 31.61,
      "defenseIndex": 32.5,
      "worldCupExperienceIndex": 64.81,
      "momentumIndex": 4.44,
      "stabilityIndex": 39.39,
      "darkHorseIndex": 47.15,
      "upsetRisk": 39.14,
      "recentStats": {
        "matches": 10,
        "wins": 3,
        "draws": 1,
        "losses": 6,
        "goalsFor": 11,
        "goalsAgainst": 15,
        "goalDiff": -4,
        "avgGoalsFor": 1.1,
        "avgGoalsAgainst": 1.5,
        "winRate": 0.3,
        "drawRate": 0.1,
        "lossRate": 0.6,
        "cleanSheets": 3,
        "cleanSheetRate": 0.3,
        "failedToScore": 4,
        "failedToScoreRate": 0.4,
        "goalDiffs": [
          -2,
          -3,
          -1,
          -1,
          4,
          0,
          -1,
          2,
          1,
          -3
        ],
        "goalDiffPerMatch": -0.4
      },
      "worldCupStats": {
        "worldCupMatches": 77,
        "worldCupWins": 31,
        "worldCupDraws": 13,
        "worldCupLosses": 33,
        "worldCupWinRate": 0.4025974025974026,
        "worldCupGoalsFor": 133,
        "worldCupGoalsAgainst": 125
      },
      "currentTournamentStats": {
        "tournamentMatches": 3,
        "tournamentWins": 0,
        "tournamentDraws": 0,
        "tournamentLosses": 3,
        "tournamentPoints": 0,
        "tournamentGoalsFor": 2,
        "tournamentGoalsAgainst": 8,
        "tournamentGoalDiff": -6,
        "tournamentWinRate": 0
      },
      "styleTags": [
        "高波动"
      ],
      "strengths": [
        "大赛经验"
      ],
      "weaknesses": [
        "近期状态",
        "排名实力",
        "当届势头"
      ],
      "keyInsights": [
        "Haiti 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "CUW",
      "teamName": "Curaçao",
      "powerScore": 24.26,
      "rankingStrength": 8.89,
      "formIndex": 29.5,
      "attackIndex": 36.39,
      "defenseIndex": 19.5,
      "worldCupExperienceIndex": 60.09,
      "momentumIndex": 4.44,
      "stabilityIndex": 29.5,
      "darkHorseIndex": 44.05,
      "upsetRisk": 44.99,
      "recentStats": {
        "matches": 10,
        "wins": 2,
        "draws": 3,
        "losses": 5,
        "goalsFor": 15,
        "goalsAgainst": 21,
        "goalDiff": -6,
        "avgGoalsFor": 1.5,
        "avgGoalsAgainst": 2.1,
        "winRate": 0.2,
        "drawRate": 0.3,
        "lossRate": 0.5,
        "cleanSheets": 4,
        "cleanSheetRate": 0.4,
        "failedToScore": 4,
        "failedToScoreRate": 0.4,
        "goalDiffs": [
          -2,
          0,
          -6,
          4,
          -3,
          -4,
          -2,
          0,
          7,
          0
        ],
        "goalDiffPerMatch": -0.6
      },
      "worldCupStats": {
        "worldCupMatches": 62,
        "worldCupWins": 21,
        "worldCupDraws": 18,
        "worldCupLosses": 23,
        "worldCupWinRate": 0.3387096774193548,
        "worldCupGoalsFor": 88,
        "worldCupGoalsAgainst": 90
      },
      "currentTournamentStats": {
        "tournamentMatches": 3,
        "tournamentWins": 0,
        "tournamentDraws": 1,
        "tournamentLosses": 2,
        "tournamentPoints": 1,
        "tournamentGoalsFor": 1,
        "tournamentGoalsAgainst": 9,
        "tournamentGoalDiff": -8,
        "tournamentWinRate": 0
      },
      "styleTags": [
        "高波动"
      ],
      "strengths": [
        "大赛经验"
      ],
      "weaknesses": [
        "防守力",
        "排名实力",
        "当届势头"
      ],
      "keyInsights": [
        "Curaçao 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "JOR",
      "teamName": "Jordan",
      "powerScore": 23.48,
      "rankingStrength": 3.56,
      "formIndex": 24.5,
      "attackIndex": 37.67,
      "defenseIndex": 23.39,
      "worldCupExperienceIndex": 67.81,
      "momentumIndex": 8.33,
      "stabilityIndex": 57.5,
      "darkHorseIndex": 46.22,
      "upsetRisk": 34.63,
      "recentStats": {
        "matches": 10,
        "wins": 2,
        "draws": 2,
        "losses": 6,
        "goalsFor": 12,
        "goalsAgainst": 21,
        "goalDiff": -9,
        "avgGoalsFor": 1.2,
        "avgGoalsAgainst": 2.1,
        "winRate": 0.2,
        "drawRate": 0.2,
        "lossRate": 0.6,
        "cleanSheets": 2,
        "cleanSheetRate": 0.2,
        "failedToScore": 1,
        "failedToScoreRate": 0.1,
        "goalDiffs": [
          -2,
          -1,
          -2,
          -2,
          -3,
          0,
          0,
          -1,
          1,
          1
        ],
        "goalDiffPerMatch": -0.9
      },
      "worldCupStats": {
        "worldCupMatches": 97,
        "worldCupWins": 40,
        "worldCupDraws": 21,
        "worldCupLosses": 36,
        "worldCupWinRate": 0.41237113402061853,
        "worldCupGoalsFor": 153,
        "worldCupGoalsAgainst": 115
      },
      "currentTournamentStats": {
        "tournamentMatches": 3,
        "tournamentWins": 0,
        "tournamentDraws": 0,
        "tournamentLosses": 3,
        "tournamentPoints": 0,
        "tournamentGoalsFor": 3,
        "tournamentGoalsAgainst": 8,
        "tournamentGoalDiff": -5,
        "tournamentWinRate": 0
      },
      "styleTags": [],
      "strengths": [
        "大赛经验",
        "稳定性"
      ],
      "weaknesses": [
        "防守力",
        "当届势头",
        "排名实力"
      ],
      "keyInsights": [
        "Jordan 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "NZL",
      "teamName": "New Zealand",
      "powerScore": 21.13,
      "rankingStrength": 5.34,
      "formIndex": 17,
      "attackIndex": 32.04,
      "defenseIndex": 19.06,
      "worldCupExperienceIndex": 70.89,
      "momentumIndex": 11.11,
      "stabilityIndex": 38.22,
      "darkHorseIndex": 43.42,
      "upsetRisk": 45.77,
      "recentStats": {
        "matches": 10,
        "wins": 1,
        "draws": 2,
        "losses": 7,
        "goalsFor": 10,
        "goalsAgainst": 23,
        "goalDiff": -13,
        "avgGoalsFor": 1,
        "avgGoalsAgainst": 2.3,
        "winRate": 0.1,
        "drawRate": 0.2,
        "lossRate": 0.7,
        "cleanSheets": 0,
        "cleanSheetRate": 0,
        "failedToScore": 4,
        "failedToScoreRate": 0.4,
        "goalDiffs": [
          -4,
          -2,
          0,
          -1,
          -4,
          3,
          -2,
          -2,
          -1,
          0
        ],
        "goalDiffPerMatch": -1.3
      },
      "worldCupStats": {
        "worldCupMatches": 94,
        "worldCupWins": 48,
        "worldCupDraws": 19,
        "worldCupLosses": 27,
        "worldCupWinRate": 0.5106382978723404,
        "worldCupGoalsFor": 227,
        "worldCupGoalsAgainst": 108
      },
      "currentTournamentStats": {
        "tournamentMatches": 3,
        "tournamentWins": 0,
        "tournamentDraws": 1,
        "tournamentLosses": 2,
        "tournamentPoints": 1,
        "tournamentGoalsFor": 4,
        "tournamentGoalsAgainst": 10,
        "tournamentGoalDiff": -6,
        "tournamentWinRate": 0
      },
      "styleTags": [
        "高波动"
      ],
      "strengths": [
        "大赛经验"
      ],
      "weaknesses": [
        "近期状态",
        "当届势头",
        "排名实力"
      ],
      "keyInsights": [
        "New Zealand 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    },
    {
      "teamId": "IRQ",
      "teamName": "Iraq",
      "powerScore": 20.34,
      "rankingStrength": 1.78,
      "formIndex": 23,
      "attackIndex": 19.06,
      "defenseIndex": 27.72,
      "worldCupExperienceIndex": 74.16,
      "momentumIndex": 2.22,
      "stabilityIndex": 37.68,
      "darkHorseIndex": 46.12,
      "upsetRisk": 44.13,
      "recentStats": {
        "matches": 10,
        "wins": 3,
        "draws": 1,
        "losses": 6,
        "goalsFor": 7,
        "goalsAgainst": 19,
        "goalDiff": -12,
        "avgGoalsFor": 0.7,
        "avgGoalsAgainst": 1.9,
        "winRate": 0.3,
        "drawRate": 0.1,
        "lossRate": 0.6,
        "cleanSheets": 2,
        "cleanSheetRate": 0.2,
        "failedToScore": 5,
        "failedToScoreRate": 0.5,
        "goalDiffs": [
          -5,
          -3,
          -3,
          -2,
          0,
          1,
          1,
          -1,
          -2,
          2
        ],
        "goalDiffPerMatch": -1.2
      },
      "worldCupStats": {
        "worldCupMatches": 146,
        "worldCupWins": 67,
        "worldCupDraws": 37,
        "worldCupLosses": 42,
        "worldCupWinRate": 0.4589041095890411,
        "worldCupGoalsFor": 255,
        "worldCupGoalsAgainst": 149
      },
      "currentTournamentStats": {
        "tournamentMatches": 3,
        "tournamentWins": 0,
        "tournamentDraws": 0,
        "tournamentLosses": 3,
        "tournamentPoints": 0,
        "tournamentGoalsFor": 1,
        "tournamentGoalsAgainst": 12,
        "tournamentGoalDiff": -11,
        "tournamentWinRate": 0
      },
      "styleTags": [
        "高波动"
      ],
      "strengths": [
        "大赛经验"
      ],
      "weaknesses": [
        "攻击力",
        "当届势头",
        "排名实力"
      ],
      "keyInsights": [
        "Iraq 需要提升整体表现"
      ],
      "dataConfidence": 1,
      "dataWarnings": [],
      "analysisDate": "2026-07-12"
    }
  ],
  "content": {
    "posterAssets": {
      "ALG": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Algerie1982.jpg/500px-Algerie1982.jpg",
          "orientation": "landscape",
          "sourceName": "Wikipedia / Wikimedia Commons",
          "sourceUrl": "https://en.wikipedia.org/wiki/Algeria_national_football_team",
          "status": "verified",
          "notes": "Selected from Algeria national football team media list: File:Algerie1982.jpg"
        }
      ],
      "ARG": [
        {
          "url": "https://cdn.mos.cms.futurecdn.net/bJRenCHYHBJ5bTTYhLf22m.jpg",
          "orientation": "landscape",
          "sourceName": "FourFourTwo / Future CDN",
          "sourceUrl": "https://www.fourfourtwo.com/person/live/live-lionel-messi-vs-switzerland-argentina-world-cup",
          "status": "verified",
          "notes": "Argentina player/team image used for poster preview."
        }
      ],
      "AUS": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Chile_vs._Australia_en_el_Arena_Pantanal_de_Cuiab%C3%A1.JPG/1280px-Chile_vs._Australia_en_el_Arena_Pantanal_de_Cuiab%C3%A1.JPG",
          "orientation": "landscape",
          "sourceName": "Wikipedia / Wikimedia Commons",
          "sourceUrl": "https://en.wikipedia.org/wiki/Australia_men's_national_soccer_team",
          "status": "verified",
          "notes": "Selected from Australia men's national soccer team media list: File:Chile_vs._Australia_en_el_Arena_Pantanal_de_Cuiabá.JPG"
        }
      ],
      "AUT": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/FIFA_WC-qualification_2014_-_Austria_vs._Germany_2012-09-11_%2801%29.jpg/1280px-FIFA_WC-qualification_2014_-_Austria_vs._Germany_2012-09-11_%2801%29.jpg",
          "orientation": "landscape",
          "sourceName": "Wikipedia / Wikimedia Commons",
          "sourceUrl": "https://en.wikipedia.org/wiki/Austria_national_football_team",
          "status": "verified",
          "notes": "Selected from Austria national football team media list: File:FIFA_WC-qualification_2014_-_Austria_vs._Germany_2012-09-11_(01).jpg"
        }
      ],
      "BEL": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Argentina_v_belgica_1986.jpg/500px-Argentina_v_belgica_1986.jpg",
          "orientation": "landscape",
          "sourceName": "Wikipedia / Wikimedia Commons",
          "sourceUrl": "https://en.wikipedia.org/wiki/Belgium_national_football_team",
          "status": "verified",
          "notes": "Selected from Belgium national football team media list: File:Argentina_v_belgica_1986.jpg"
        }
      ],
      "BIH": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/20150331_2028_AUT_BIH_2186.jpg/1280px-20150331_2028_AUT_BIH_2186.jpg",
          "orientation": "landscape",
          "sourceName": "Wikipedia / Wikimedia Commons",
          "sourceUrl": "https://en.wikipedia.org/wiki/Bosnia_and_Herzegovina_national_football_team",
          "status": "verified",
          "notes": "Selected from Bosnia and Herzegovina national football team media list: File:20150331_2028_AUT_BIH_2186.jpg"
        }
      ],
      "BRA": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Sele%C3%A7%C3%A3o_Brasileira_na_Copa_do_Mundo_de_1950.tif/lossy-page1-1280px-Sele%C3%A7%C3%A3o_Brasileira_na_Copa_do_Mundo_de_1950.tif.jpg",
          "orientation": "landscape",
          "sourceName": "Wikipedia / Wikimedia Commons",
          "sourceUrl": "https://en.wikipedia.org/wiki/Brazil_national_football_team",
          "status": "verified",
          "notes": "Selected from Brazil national football team media list: File:Seleção_Brasileira_na_Copa_do_Mundo_de_1950.tif"
        }
      ],
      "CAN": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Canada_national_football_team_WC2022.jpg/500px-Canada_national_football_team_WC2022.jpg",
          "orientation": "landscape",
          "sourceName": "Wikipedia / Wikimedia Commons",
          "sourceUrl": "https://en.wikipedia.org/wiki/Canada_men's_national_soccer_team",
          "status": "verified",
          "notes": "Selected from Canada men's national soccer team media list: File:Canada_national_football_team_WC2022.jpg"
        }
      ],
      "CPV": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Ryan_Mendes_%28LOSC_Lille%29.JPG/1280px-Ryan_Mendes_%28LOSC_Lille%29.JPG",
          "orientation": "landscape",
          "sourceName": "Wikipedia / Wikimedia Commons",
          "sourceUrl": "https://en.wikipedia.org/wiki/Cape_Verde_national_football_team",
          "status": "verified",
          "notes": "Selected from Cape Verde national football team media list: File:Ryan_Mendes_(LOSC_Lille).JPG"
        }
      ],
      "COL": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Argentina_-_Colombia_2022_%2857%29.jpg/1280px-Argentina_-_Colombia_2022_%2857%29.jpg",
          "orientation": "landscape",
          "sourceName": "Wikipedia / Wikimedia Commons",
          "sourceUrl": "https://en.wikipedia.org/wiki/Colombia_national_football_team",
          "status": "verified",
          "notes": "Selected from Colombia national football team media list: File:Argentina_-_Colombia_2022_(57).jpg"
        }
      ],
      "CRO": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/The_1998_Third_Place_Certificate_for_Croatia.jpg/1280px-The_1998_Third_Place_Certificate_for_Croatia.jpg",
          "orientation": "landscape",
          "sourceName": "Wikipedia / Wikimedia Commons",
          "sourceUrl": "https://en.wikipedia.org/wiki/Croatia_national_football_team",
          "status": "verified",
          "notes": "Selected from Croatia national football team media list: File:The_1998_Third_Place_Certificate_for_Croatia.jpg"
        }
      ],
      "CUW": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Room_Eloy_Columbus_Crew_SC_Meet_the_Team_2019.jpg/1280px-Room_Eloy_Columbus_Crew_SC_Meet_the_Team_2019.jpg",
          "orientation": "landscape",
          "sourceName": "Wikipedia / Wikimedia Commons",
          "sourceUrl": "https://en.wikipedia.org/wiki/Curacao_national_football_team",
          "status": "verified",
          "notes": "Selected from Curacao national football team media list: File:Room_Eloy_Columbus_Crew_SC_Meet_the_Team_2019.jpg"
        }
      ],
      "CZE": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Closeup_Czech_Republic_versus_Ghana_at_2006_World_Cup.jpg/1280px-Closeup_Czech_Republic_versus_Ghana_at_2006_World_Cup.jpg",
          "orientation": "landscape",
          "sourceName": "Wikipedia / Wikimedia Commons",
          "sourceUrl": "https://en.wikipedia.org/wiki/Czech_Republic_national_football_team",
          "status": "verified",
          "notes": "Selected from Czech Republic national football team media list: File:Closeup_Czech_Republic_versus_Ghana_at_2006_World_Cup.jpg"
        }
      ],
      "COD": [
        {
          "url": "https://7sur7.cd/sites/default/files/styles/article_2022/public/2023-10/590b1788-dcd6-4f03-93e9-918af44e18b2.jpeg?itok=gWXEm6Qa",
          "orientation": "landscape",
          "sourceName": "7sur7",
          "sourceUrl": "https://7sur7.cd/index.php/2023/10/12/can-2023-la-rdc-dans-le-groupe-f-avec-le-maroc-la-zambie-et-la-tanzanie",
          "status": "verified",
          "notes": "DR Congo national team lineup photo from article image."
        }
      ],
      "ECU": [
        {
          "url": "https://www.soccerblog.com.br/wp-content/uploads/2022/12/wall-e1669912915388.jpg",
          "orientation": "landscape",
          "sourceName": "SoccerBlog",
          "sourceUrl": "https://www.soccerblog.com.br/2022/12/01/equador-retorna-fortalecido-do-catar-e-ja-pensa-em-2026/",
          "status": "verified",
          "notes": "Ecuador Qatar World Cup lineup photo from article og:image."
        }
      ],
      "EGY": [
        {
          "url": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjMa1uVfL7UVQ1noQem9YKd__oIpGaJQLWNbmdmUNODbvOYBteOIW_HjPaxm2LLO5yERlylmZV_361sTNFOqIlR4zsmD5JqpOeKqxOmBjHF6Ifa95Lj_5BZ5-knL9MkQwhV41f6VuFadqmx/w1200-h630-p-k-no-nu/Arabia+Saudi+2018+06+25.jpg",
          "orientation": "landscape",
          "sourceName": "Equipos de Futbol",
          "sourceUrl": "https://equiposdefutbol2.blogspot.com/2018/06/seleccion-de-arabia-saudi-contra.html",
          "status": "verified",
          "notes": "Egypt World Cup lineup photo from article og:image."
        }
      ],
      "ENG": [
        {
          "url": "https://cdn.mos.cms.futurecdn.net/LKjt99uCoSxRWajxru2vYG.jpg",
          "orientation": "landscape",
          "sourceName": "FourFourTwo / Future CDN",
          "sourceUrl": "https://www.fourfourtwo.com/team/early-england-team-news-vs-norway-as-thomas-tuchel-makes-controversial-change",
          "status": "verified",
          "notes": "England player image used for poster preview."
        }
      ],
      "FRA": [
        {
          "url": "https://cdn.mos.cms.futurecdn.net/VRGps7WKTqckvv2SJYPm4B.jpg",
          "orientation": "landscape",
          "sourceName": "FourFourTwo / Future CDN",
          "sourceUrl": "https://www.fourfourtwo.com/competition/roy-keane-explains-how-teams-can-beat-france-at-the-2026-world-cup-after-didier-deschamps-men-decimate-morocco",
          "status": "verified",
          "notes": "France player image used for poster preview."
        }
      ],
      "GER": [
        {
          "url": "https://a.espncdn.com/combiner/i?img=%2Fphoto%2F2022%2F1116%2Fr1092094_1296x729_16%2D9.jpg",
          "orientation": "landscape",
          "sourceName": "ESPN Brasil",
          "sourceUrl": "https://www.espn.com.br/futebol/copa-do-mundo/artigo/_/id/11238175/guia-da-copa-do-mundo-alemanha-chega-em-reconstrucao-e-um-degrau-abaixo-de-outras-favoritas-ao-titulo",
          "status": "verified",
          "notes": "Germany World Cup squad/team photo from article og:image."
        }
      ],
      "GHA": [
        {
          "url": "https://sportsworldghana.com/site/wp-content/uploads/2022/11/20221124_230028.jpg",
          "orientation": "landscape",
          "sourceName": "SportsWorldGhana",
          "sourceUrl": "https://sportsworldghana.com/2022-fifa-world-cup-black-stars-coach-otto-addo-names-ghana-xi-for-south-korea-cliffhanger/",
          "status": "verified",
          "notes": "Ghana World Cup lineup photo from article og:image."
        }
      ],
      "HAI": [
        {
          "url": "https://media.lenouvelliste.com/articles/2022-12-22/FHFSELECTIONNATIONALEMASCULINE-1024x683_7874.jpg",
          "orientation": "landscape",
          "sourceName": "Le Nouvelliste",
          "sourceUrl": "https://lenouvelliste.com/article/239673/football-haiti-termine-lannee-2022-en-87e-position-au-classement-de-la-fifa",
          "status": "verified",
          "notes": "Haiti national team lineup photo from article og:image."
        }
      ],
      "IRN": [
        {
          "url": "https://assets.sbs.com.au/dims4/default/b067eee/2147483647/strip/true/crop/1920x1080+0+0/resize/1280x720!/quality/90/?url=https%3A%2F%2Fsbs-au-brightspot.s3.ap-southeast-2.amazonaws.com%2Fac%2F8a%2Fe45665284fc190f0479fd09697d5%2Funtitled-design-4.jpg",
          "orientation": "landscape",
          "sourceName": "SBS News",
          "sourceUrl": "https://www.sbs.com.au/news/article/why-the-iran-vs-usa-world-cup-clash-was-anything-but-a-football-game/b1wigdpfh",
          "status": "verified",
          "notes": "Iran World Cup lineup photo from article og:image."
        }
      ],
      "IRQ": [
        {
          "url": "https://22ale3lami.net/assets/2025-10-10/images/12_news_1760100742.webp",
          "orientation": "landscape",
          "sourceName": "22 Al E3lami",
          "sourceUrl": "https://nabd.com/s/162162386-acad0d/22-%D8%A7%D9%84%D8%A5%D8%B9%D9%84%D8%A7%D9%85%D9%8A-%D8%AA%D8%B5%D9%81%D9%8A%D8%A7%D8%AA-%D9%85%D9%88%D9%86%D8%AF%D9%8A%D8%A7%D9%84-2026..-%D8%A7%D9%84%D9%85%D9%86%D8%AA%D8%AE%D8%A8-%D8%A7%D9%84%D8%B9%D8%B1%D8%A7%D9%82%D9%8A-%D9%8A%D9%88%D8%A7%D8%AC%D9%87-%D8%BA%D8%AF%D8%A7-%D9%86%D8%B8%D9%8A%D8%B1%D9%87-%D8%A7%D9%84%D8%A5%D9%86%D8%AF%D9%88%D9%86%D9%8A%D8%B3%D9%8A",
          "status": "verified",
          "notes": "Iraq 2026 qualifier lineup photo from article og:image."
        }
      ],
      "CIV": [
        {
          "url": "https://imagenes.montevideo.com.uy/imgnoticias/202403/_W1200/875710.jpeg",
          "orientation": "landscape",
          "sourceName": "Montevideo Portal",
          "sourceUrl": "https://www.montevideo.com.uy/Deportes/Costa-de-Marfil-proximo-rival-de-Uruguay-en-la-fecha-FIFA-empato-2-2-con-Benin-uc883410",
          "status": "verified",
          "notes": "Ivory Coast lineup photo from article og:image."
        }
      ],
      "JPN": [
        {
          "url": "https://img.jfa.jp/samuraiblue/worldcup_history/assets/images/twitter-card_worldcup_history.jpg",
          "orientation": "landscape",
          "sourceName": "Japan Football Association",
          "sourceUrl": "https://www.jfa.jp/samuraiblue/worldcup_history/",
          "status": "verified",
          "notes": "Japan World Cup history/team visual from JFA official page og:image."
        }
      ],
      "JOR": [
        {
          "url": "https://petra.gov.jo/storage/old-live-images/Upload2/upload/1707993238249.jpg",
          "orientation": "landscape",
          "sourceName": "Petra News Agency",
          "sourceUrl": "https://petra.gov.jo/Include/InnerPage.jsp?ID=271475&lang=ar&name=news",
          "status": "verified",
          "notes": "Jordan national team lineup photo from article og:image."
        }
      ],
      "MEX": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Mexico_1930_vs_france.jpg/500px-Mexico_1930_vs_france.jpg",
          "orientation": "landscape",
          "sourceName": "Wikipedia / Wikimedia Commons",
          "sourceUrl": "https://en.wikipedia.org/wiki/Mexico_national_football_team",
          "status": "verified",
          "notes": "Selected from Mexico national football team media list: File:Mexico_1930_vs_france.jpg"
        }
      ],
      "MAR": [
        {
          "url": "https://livesport-ott-images.ssl.cdn.cra.cz/r1200xfq60/60e807a1-26ea-401b-9ed1-9aad09e94cc1.jpeg",
          "orientation": "landscape",
          "sourceName": "Flashscore",
          "sourceUrl": "https://www.flashscore.com.br/noticias/conheca-os-destaques-do-marrocos-que-fazem-historia-na-copa/4IvqU7v2/",
          "status": "verified",
          "notes": "Morocco World Cup lineup photo from article og:image."
        }
      ],
      "NED": [
        {
          "url": "https://d1uzk9o9cg136f.cloudfront.net/f/16783519/rc/2022/11/21/7a776f2cbe663ac66d4c7991a136905ea62d3752_xlarge.jpg",
          "orientation": "landscape",
          "sourceName": "Soccer Magazine WEB",
          "sourceUrl": "https://soccermagazine.jp/_ct/17586712/album/16812170/image/17022788",
          "status": "verified",
          "notes": "Netherlands World Cup lineup photo from article og:image."
        }
      ],
      "NZL": [
        {
          "url": "https://www.prensa.com/resizer/v2/HZI3KVM5BFGHRMIFNBATXRAOBU.jpeg?auth=96173a1f02725918930f123bb4664082c641d39fb0706e43844ad13b0d30a74e&width=1200",
          "orientation": "landscape",
          "sourceName": "La Prensa Panama",
          "sourceUrl": "https://www.prensa.com/deportes/nueva-zelanda-golea-a-nueva-caledonia-y-accede-al-mundial-2026/",
          "status": "verified",
          "notes": "New Zealand 2026 qualifier lineup photo from article og:image."
        }
      ],
      "NOR": [
        {
          "url": "https://images-tools.cadena3.com/tools/r/f89fde07-5975-49e8-b412-3ca75c20688e.jpg?width=1200&height=800",
          "orientation": "landscape",
          "sourceName": "La Popu",
          "sourceUrl": "https://www.lapopu.com.ar/noticia/noticias/paises-del-bombo-3-del-mundial-2026-que-aporta-cada-seleccion-en-el-sorteo_493158",
          "status": "verified",
          "notes": "Norway lineup photo from article og:image."
        }
      ],
      "PAN": [
        {
          "url": "https://static.bongda24h.vn/medias/standard/2026/06/10/panamateam-1006185549.jpg",
          "orientation": "landscape",
          "sourceName": "Bongda24h",
          "sourceUrl": "https://bongda24h.vn/world-cup/nhan-dinh-dt-panama-bang-l-world-cup-2026-chuyen-di-dang-nho-498-452249.html",
          "status": "verified",
          "notes": "Panama 2026 World Cup lineup photo from article image."
        }
      ],
      "PAR": [
        {
          "url": "https://imgmedia.libero.pe/1200x660/libero/migration/imagen/2018/08/17/noticia-seleccion-paraguaya.jpg",
          "orientation": "landscape",
          "sourceName": "Libero",
          "sourceUrl": "https://libero.pe/futbol-internacional/1299812-insolito-seleccion-paraguay-subio-posiciones-ranking-fifa-jugar-mundial",
          "status": "verified",
          "notes": "Paraguay national team lineup photo from article og:image."
        }
      ],
      "POR": [
        {
          "url": "https://i.wpimg.pl/1280x/sf-administracja.wpcdn.pl/storage2/featured_original/637f9ba857d672_89086670.jpg",
          "orientation": "landscape",
          "sourceName": "WP SportoweFakty",
          "sourceUrl": "https://sportowefakty.wp.pl/pilka-nozna/1034523/znamy-sklady-na-mecz-portugalia-szwajcaria-wielka-sensacja",
          "status": "verified",
          "notes": "Portugal World Cup lineup photo from article og:image."
        }
      ],
      "QAT": [
        {
          "url": "https://qdnewssl-5762.kxcdn.com/images/dev/qatar news/large/od_06-32-2026_02-32.jpg",
          "orientation": "landscape",
          "sourceName": "Qatar Day",
          "sourceUrl": "https://www.qatarday.com/fifa-world-cup",
          "status": "verified",
          "notes": "Qatar 2026 qualification lineup photo from article og:image."
        }
      ],
      "KSA": [
        {
          "url": "https://www.arabnews.pk/sites/default/files/styles/660x371_watermarkpakistan/public/main-image/2022/11/24/3557016-1141525251.jpg?itok=_f6ktrMM",
          "orientation": "landscape",
          "sourceName": "Arab News PK",
          "sourceUrl": "https://www.arabnews.pk/node/2205531/pakistan",
          "status": "verified",
          "notes": "Saudi Arabia World Cup lineup photo from article og:image."
        }
      ],
      "SCO": [
        {
          "url": "https://teamgroupname.com/wp-content/uploads/2024/06/scotland-national-football-team.jpg",
          "orientation": "landscape",
          "sourceName": "Team Group Name",
          "sourceUrl": "https://teamgroupname.com/scotland-national-football-team/",
          "status": "verified",
          "notes": "Scotland national team lineup photo from article image."
        }
      ],
      "SEN": [
        {
          "url": "https://static.gazetaesportiva.com/uploads/imagem/2022/11/29/000_32W294Z.jpg",
          "orientation": "landscape",
          "sourceName": "Gazeta Esportiva",
          "sourceUrl": "https://www.gazetaesportiva.com/times/senegal/senegal-vence-equador-e-vai-as-oitavas-de-final-da-copa-do-mundo/",
          "status": "verified",
          "notes": "Senegal World Cup lineup photo from article og:image."
        }
      ],
      "RSA": [
        {
          "url": "https://afrique.le360.ma/resizer/v2/2UQEVCTDENDFJDNTUJIG2S24GU.jpg?auth=2d728b4e36efc1518dbb2832d24a7d197d85838c31cf139afb8377e37a5bc80c&smart=true&width=1200&height=630",
          "orientation": "landscape",
          "sourceName": "Le360 Afrique",
          "sourceUrl": "https://afrique.le360.ma/sports/coupe-du-monde-2026-afrique-du-sud-un-probleme-de-visas-retarde-le-depart-des-bafana-bafana-pour-le_UQCIXMBWYZF23FS4MBY4K5ABAM/",
          "status": "verified",
          "notes": "South Africa national team lineup photo from article og:image."
        }
      ],
      "KOR": [
        {
          "url": "https://d1uzk9o9cg136f.cloudfront.net/f/16783519/rc/2022/11/24/f4ff3e71ee55f2f217f094066110834bb33268a9_xlarge.jpg",
          "orientation": "landscape",
          "sourceName": "Soccer Magazine WEB",
          "sourceUrl": "https://soccermagazine.jp/_st/s16780660",
          "status": "verified",
          "notes": "South Korea World Cup lineup photo from article og:image."
        }
      ],
      "ESP": [
        {
          "url": "https://cdn.mos.cms.futurecdn.net/4EEbqKtxUpSs9PZkjqx4Ed.jpg",
          "orientation": "landscape",
          "sourceName": "FourFourTwo / Future CDN",
          "sourceUrl": "https://www.fourfourtwo.com/person/player/i-would-like-to-play-against-my-brother-him-for-ghana-and-me-for-spain-my-parents-would-have-a-heart-attack-because-they-wouldnt-know-who-to-go-with-nico-williams-hoping-to-live-out-his-world-cup-dream-this-summer",
          "status": "verified",
          "notes": "Spain player image used for poster preview."
        }
      ],
      "SWE": [
        {
          "url": "https://dohanews.co/wp-content/uploads/2021/09/E-T2FDPVgAA9lCE-scaled.jpeg",
          "orientation": "landscape",
          "sourceName": "Doha News",
          "sourceUrl": "https://dohanews.co/sweden-cancels-annual-football-training-camp-in-qatar/",
          "status": "verified",
          "notes": "Sweden national team lineup photo from article image."
        }
      ],
      "SUI": [
        {
          "url": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiFQ6jVI5mjV_2NIIN0g5Hvcp1m7Kfg3D1J0QLlTgnCGwy24j9Ix10x_DVu-b9vuc3doEhYLNUP1q3UaYw4AMvap0V8gNIG2LH0Z-ZcCa9MOUraug2GagRnJA39oiD6nn2jEgbMKlsIy6z1/w1200-h630-p-k-no-nu/Suiza+2018+06+27.jpg",
          "orientation": "landscape",
          "sourceName": "Equipos de Futbol",
          "sourceUrl": "https://equiposdefutbol2.blogspot.com/2018/06/seleccion-de-suiza-contra-seleccion-de.html",
          "status": "verified",
          "notes": "Switzerland World Cup lineup photo from article og:image."
        }
      ],
      "TUN": [
        {
          "url": "https://s2.elespanol.com/2022/11/29/deportes/futbol/mundial/722189030_229121292_1706x960.jpg",
          "orientation": "landscape",
          "sourceName": "El Espanol",
          "sourceUrl": "https://www.elespanol.com/deportes/futbol/mundial/20221130/tunez-juega-mundial-francia-jugadores-nacidos-territorio/722178191_0.html",
          "status": "verified",
          "notes": "Tunisia World Cup lineup photo from article og:image."
        }
      ],
      "TUR": [
        {
          "url": "https://iaaspr.tmgrup.com.tr/c1fcb2/1200/627/0/25/800/443?u=https://iaspr.tmgrup.com.tr/2022/09/23/turkiyenin-uluslar-liginden-euro-2024e-gitme-ihtimali-ortaya-cikti-iste-o-detay-1663886356521.jpeg",
          "orientation": "landscape",
          "sourceName": "Aspor",
          "sourceUrl": "https://www.aspor.com.tr/milli-takim/2022/09/22/turkiyenin-uluslar-liginden-euro-2024e-gitme-ihtimali-ortaya-cikti-iste-o-detay",
          "status": "verified",
          "notes": "Turkey national team lineup photo from article og:image."
        }
      ],
      "USA": [
        {
          "url": "https://images.foxtv.com/static.fox5atlanta.com/www.fox5atlanta.com/content/uploads/2022/12/1200/630/GettyImages-1446560106.jpg?ve=1&tl=1",
          "orientation": "landscape",
          "sourceName": "FOX 5 Atlanta",
          "sourceUrl": "https://www.fox5atlanta.com/sports/world-cup-2026-odds-france-opens-as-betting-favorite-lines-for-usmnt",
          "status": "verified",
          "notes": "USMNT World Cup lineup photo from article og:image."
        }
      ],
      "URU": [
        {
          "url": "https://cdn-s-www.ledauphine.com/images/7C8F1595-FDF1-437A-8A59-78F1ACF09830/FB1200/photo-1541967116.jpg",
          "orientation": "landscape",
          "sourceName": "Le Dauphine",
          "sourceUrl": "https://www.ledauphine.com/sport/2018/11/11/l-uruguay-decime-avant-d-affronter-l-equipe-de-france",
          "status": "verified",
          "notes": "Uruguay World Cup lineup photo from article og:image."
        }
      ],
      "UZB": [
        {
          "url": "https://cdn-uz.kursiv.media/wp-content/uploads/2025/06/09944f79fc20b81bc402.jpg",
          "orientation": "landscape",
          "sourceName": "Kursiv Media",
          "sourceUrl": "https://uz.kursiv.media/en/2025-06-11/uzbekistan-closes-out-2026-world-cup-qualifiers-with-victory-over-qatar/",
          "status": "verified",
          "notes": "Uzbekistan 2026 qualifier lineup photo from article og:image."
        }
      ]
    },
    "contentAgent": {
      "metadata": {
        "agent": "ContentAgent",
        "generatedAt": "2026-07-13T10:17:54.550Z",
        "inputFiles": [
          "data/content/poster_assets.json"
        ],
        "outputFiles": [
          "data/processed/poster_assets.json",
          "data/processed/content_agent_output.json"
        ],
        "policy": "Only manually verified football human/team images are exposed to the frontend. Random keyword image services are blocked."
      },
      "posterAssets": {
        "ALG": {
          "teamId": "ALG",
          "teamName": "Algeria",
          "teamNameCn": "阿尔及利亚",
          "assets": [
            {
              "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Algerie1982.jpg/500px-Algerie1982.jpg",
              "orientation": "landscape",
              "sourceName": "Wikipedia / Wikimedia Commons",
              "sourceUrl": "https://en.wikipedia.org/wiki/Algeria_national_football_team",
              "status": "verified",
              "notes": "Selected from Algeria national football team media list: File:Algerie1982.jpg"
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified Wikimedia football/person image added by Content Agent curation script.",
          "posterSearchTerms": [
            "Algeria national football team players 2026 World Cup",
            "Algeria football team lineup 2026",
            "Algeria soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "ARG": {
          "teamId": "ARG",
          "teamName": "Argentina",
          "teamNameCn": "阿根廷",
          "assets": [
            {
              "url": "https://cdn.mos.cms.futurecdn.net/bJRenCHYHBJ5bTTYhLf22m.jpg",
              "orientation": "landscape",
              "sourceName": "FourFourTwo / Future CDN",
              "sourceUrl": "https://www.fourfourtwo.com/person/live/live-lionel-messi-vs-switzerland-argentina-world-cup",
              "status": "verified",
              "notes": "Argentina player/team image used for poster preview."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Has at least one verified image; add one more portrait/landscape asset later.",
          "posterSearchTerms": [
            "Argentina national football team players 2026 World Cup",
            "Argentina football team lineup 2026",
            "Argentina soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "AUS": {
          "teamId": "AUS",
          "teamName": "Australia",
          "teamNameCn": "澳大利亚",
          "assets": [
            {
              "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Chile_vs._Australia_en_el_Arena_Pantanal_de_Cuiab%C3%A1.JPG/1280px-Chile_vs._Australia_en_el_Arena_Pantanal_de_Cuiab%C3%A1.JPG",
              "orientation": "landscape",
              "sourceName": "Wikipedia / Wikimedia Commons",
              "sourceUrl": "https://en.wikipedia.org/wiki/Australia_men's_national_soccer_team",
              "status": "verified",
              "notes": "Selected from Australia men's national soccer team media list: File:Chile_vs._Australia_en_el_Arena_Pantanal_de_Cuiabá.JPG"
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified Wikimedia football/person image added by Content Agent curation script.",
          "posterSearchTerms": [
            "Australia national football team players 2026 World Cup",
            "Australia football team lineup 2026",
            "Australia soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "AUT": {
          "teamId": "AUT",
          "teamName": "Austria",
          "teamNameCn": "奥地利",
          "assets": [
            {
              "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/FIFA_WC-qualification_2014_-_Austria_vs._Germany_2012-09-11_%2801%29.jpg/1280px-FIFA_WC-qualification_2014_-_Austria_vs._Germany_2012-09-11_%2801%29.jpg",
              "orientation": "landscape",
              "sourceName": "Wikipedia / Wikimedia Commons",
              "sourceUrl": "https://en.wikipedia.org/wiki/Austria_national_football_team",
              "status": "verified",
              "notes": "Selected from Austria national football team media list: File:FIFA_WC-qualification_2014_-_Austria_vs._Germany_2012-09-11_(01).jpg"
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified Wikimedia football/person image added by Content Agent curation script.",
          "posterSearchTerms": [
            "Austria national football team players 2026 World Cup",
            "Austria football team lineup 2026",
            "Austria soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "BEL": {
          "teamId": "BEL",
          "teamName": "Belgium",
          "teamNameCn": "比利时",
          "assets": [
            {
              "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Argentina_v_belgica_1986.jpg/500px-Argentina_v_belgica_1986.jpg",
              "orientation": "landscape",
              "sourceName": "Wikipedia / Wikimedia Commons",
              "sourceUrl": "https://en.wikipedia.org/wiki/Belgium_national_football_team",
              "status": "verified",
              "notes": "Selected from Belgium national football team media list: File:Argentina_v_belgica_1986.jpg"
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified Wikimedia football/person image added by Content Agent curation script.",
          "posterSearchTerms": [
            "Belgium national football team players 2026 World Cup",
            "Belgium football team lineup 2026",
            "Belgium soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "BIH": {
          "teamId": "BIH",
          "teamName": "Bosnia and Herzegovina",
          "teamNameCn": "波黑",
          "assets": [
            {
              "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/20150331_2028_AUT_BIH_2186.jpg/1280px-20150331_2028_AUT_BIH_2186.jpg",
              "orientation": "landscape",
              "sourceName": "Wikipedia / Wikimedia Commons",
              "sourceUrl": "https://en.wikipedia.org/wiki/Bosnia_and_Herzegovina_national_football_team",
              "status": "verified",
              "notes": "Selected from Bosnia and Herzegovina national football team media list: File:20150331_2028_AUT_BIH_2186.jpg"
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified Wikimedia football/person image added by Content Agent curation script.",
          "posterSearchTerms": [
            "Bosnia and Herzegovina national football team players 2026 World Cup",
            "Bosnia and Herzegovina football team lineup 2026",
            "Bosnia and Herzegovina soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "BRA": {
          "teamId": "BRA",
          "teamName": "Brazil",
          "teamNameCn": "巴西",
          "assets": [
            {
              "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Sele%C3%A7%C3%A3o_Brasileira_na_Copa_do_Mundo_de_1950.tif/lossy-page1-1280px-Sele%C3%A7%C3%A3o_Brasileira_na_Copa_do_Mundo_de_1950.tif.jpg",
              "orientation": "landscape",
              "sourceName": "Wikipedia / Wikimedia Commons",
              "sourceUrl": "https://en.wikipedia.org/wiki/Brazil_national_football_team",
              "status": "verified",
              "notes": "Selected from Brazil national football team media list: File:Seleção_Brasileira_na_Copa_do_Mundo_de_1950.tif"
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified Wikimedia football/person image added by Content Agent curation script.",
          "posterSearchTerms": [
            "Brazil national football team players 2026 World Cup",
            "Brazil football team lineup 2026",
            "Brazil soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "CAN": {
          "teamId": "CAN",
          "teamName": "Canada",
          "teamNameCn": "加拿大",
          "assets": [
            {
              "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Canada_national_football_team_WC2022.jpg/500px-Canada_national_football_team_WC2022.jpg",
              "orientation": "landscape",
              "sourceName": "Wikipedia / Wikimedia Commons",
              "sourceUrl": "https://en.wikipedia.org/wiki/Canada_men's_national_soccer_team",
              "status": "verified",
              "notes": "Selected from Canada men's national soccer team media list: File:Canada_national_football_team_WC2022.jpg"
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified Wikimedia football/person image added by Content Agent curation script.",
          "posterSearchTerms": [
            "Canada national football team players 2026 World Cup",
            "Canada football team lineup 2026",
            "Canada soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "CPV": {
          "teamId": "CPV",
          "teamName": "Cape Verde",
          "teamNameCn": "佛得角",
          "assets": [
            {
              "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Ryan_Mendes_%28LOSC_Lille%29.JPG/1280px-Ryan_Mendes_%28LOSC_Lille%29.JPG",
              "orientation": "landscape",
              "sourceName": "Wikipedia / Wikimedia Commons",
              "sourceUrl": "https://en.wikipedia.org/wiki/Cape_Verde_national_football_team",
              "status": "verified",
              "notes": "Selected from Cape Verde national football team media list: File:Ryan_Mendes_(LOSC_Lille).JPG"
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified Wikimedia football/person image added by Content Agent curation script.",
          "posterSearchTerms": [
            "Cape Verde national football team players 2026 World Cup",
            "Cape Verde football team lineup 2026",
            "Cape Verde soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "COL": {
          "teamId": "COL",
          "teamName": "Colombia",
          "teamNameCn": "哥伦比亚",
          "assets": [
            {
              "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Argentina_-_Colombia_2022_%2857%29.jpg/1280px-Argentina_-_Colombia_2022_%2857%29.jpg",
              "orientation": "landscape",
              "sourceName": "Wikipedia / Wikimedia Commons",
              "sourceUrl": "https://en.wikipedia.org/wiki/Colombia_national_football_team",
              "status": "verified",
              "notes": "Selected from Colombia national football team media list: File:Argentina_-_Colombia_2022_(57).jpg"
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified Wikimedia football/person image added by Content Agent curation script.",
          "posterSearchTerms": [
            "Colombia national football team players 2026 World Cup",
            "Colombia football team lineup 2026",
            "Colombia soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "CRO": {
          "teamId": "CRO",
          "teamName": "Croatia",
          "teamNameCn": "克罗地亚",
          "assets": [
            {
              "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/The_1998_Third_Place_Certificate_for_Croatia.jpg/1280px-The_1998_Third_Place_Certificate_for_Croatia.jpg",
              "orientation": "landscape",
              "sourceName": "Wikipedia / Wikimedia Commons",
              "sourceUrl": "https://en.wikipedia.org/wiki/Croatia_national_football_team",
              "status": "verified",
              "notes": "Selected from Croatia national football team media list: File:The_1998_Third_Place_Certificate_for_Croatia.jpg"
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified Wikimedia football/person image added by Content Agent curation script.",
          "posterSearchTerms": [
            "Croatia national football team players 2026 World Cup",
            "Croatia football team lineup 2026",
            "Croatia soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "CUW": {
          "teamId": "CUW",
          "teamName": "Curaçao",
          "teamNameCn": "库拉索",
          "assets": [
            {
              "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Room_Eloy_Columbus_Crew_SC_Meet_the_Team_2019.jpg/1280px-Room_Eloy_Columbus_Crew_SC_Meet_the_Team_2019.jpg",
              "orientation": "landscape",
              "sourceName": "Wikipedia / Wikimedia Commons",
              "sourceUrl": "https://en.wikipedia.org/wiki/Curacao_national_football_team",
              "status": "verified",
              "notes": "Selected from Curacao national football team media list: File:Room_Eloy_Columbus_Crew_SC_Meet_the_Team_2019.jpg"
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified Wikimedia football/person image added by Content Agent curation script.",
          "posterSearchTerms": [
            "Curaçao national football team players 2026 World Cup",
            "Curaçao football team lineup 2026",
            "Curaçao soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "CZE": {
          "teamId": "CZE",
          "teamName": "Czech Republic",
          "teamNameCn": "捷克",
          "assets": [
            {
              "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Closeup_Czech_Republic_versus_Ghana_at_2006_World_Cup.jpg/1280px-Closeup_Czech_Republic_versus_Ghana_at_2006_World_Cup.jpg",
              "orientation": "landscape",
              "sourceName": "Wikipedia / Wikimedia Commons",
              "sourceUrl": "https://en.wikipedia.org/wiki/Czech_Republic_national_football_team",
              "status": "verified",
              "notes": "Selected from Czech Republic national football team media list: File:Closeup_Czech_Republic_versus_Ghana_at_2006_World_Cup.jpg"
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified Wikimedia football/person image added by Content Agent curation script.",
          "posterSearchTerms": [
            "Czech Republic national football team players 2026 World Cup",
            "Czech Republic football team lineup 2026",
            "Czech Republic soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "COD": {
          "teamId": "COD",
          "teamName": "DR Congo",
          "teamNameCn": "刚果民主共和国",
          "assets": [
            {
              "url": "https://7sur7.cd/sites/default/files/styles/article_2022/public/2023-10/590b1788-dcd6-4f03-93e9-918af44e18b2.jpeg?itok=gWXEm6Qa",
              "orientation": "landscape",
              "sourceName": "7sur7",
              "sourceUrl": "https://7sur7.cd/index.php/2023/10/12/can-2023-la-rdc-dans-le-groupe-f-avec-le-maroc-la-zambie-et-la-tanzanie",
              "status": "verified",
              "notes": "DR Congo national team lineup photo from article image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "DR Congo national football team players 2026 World Cup",
            "DR Congo football team lineup 2026",
            "DR Congo soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "ECU": {
          "teamId": "ECU",
          "teamName": "Ecuador",
          "teamNameCn": "厄瓜多尔",
          "assets": [
            {
              "url": "https://www.soccerblog.com.br/wp-content/uploads/2022/12/wall-e1669912915388.jpg",
              "orientation": "landscape",
              "sourceName": "SoccerBlog",
              "sourceUrl": "https://www.soccerblog.com.br/2022/12/01/equador-retorna-fortalecido-do-catar-e-ja-pensa-em-2026/",
              "status": "verified",
              "notes": "Ecuador Qatar World Cup lineup photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Ecuador national football team players 2026 World Cup",
            "Ecuador football team lineup 2026",
            "Ecuador soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "EGY": {
          "teamId": "EGY",
          "teamName": "Egypt",
          "teamNameCn": "埃及",
          "assets": [
            {
              "url": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjMa1uVfL7UVQ1noQem9YKd__oIpGaJQLWNbmdmUNODbvOYBteOIW_HjPaxm2LLO5yERlylmZV_361sTNFOqIlR4zsmD5JqpOeKqxOmBjHF6Ifa95Lj_5BZ5-knL9MkQwhV41f6VuFadqmx/w1200-h630-p-k-no-nu/Arabia+Saudi+2018+06+25.jpg",
              "orientation": "landscape",
              "sourceName": "Equipos de Futbol",
              "sourceUrl": "https://equiposdefutbol2.blogspot.com/2018/06/seleccion-de-arabia-saudi-contra.html",
              "status": "verified",
              "notes": "Egypt World Cup lineup photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Egypt national football team players 2026 World Cup",
            "Egypt football team lineup 2026",
            "Egypt soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "ENG": {
          "teamId": "ENG",
          "teamName": "England",
          "teamNameCn": "英格兰",
          "assets": [
            {
              "url": "https://cdn.mos.cms.futurecdn.net/LKjt99uCoSxRWajxru2vYG.jpg",
              "orientation": "landscape",
              "sourceName": "FourFourTwo / Future CDN",
              "sourceUrl": "https://www.fourfourtwo.com/team/early-england-team-news-vs-norway-as-thomas-tuchel-makes-controversial-change",
              "status": "verified",
              "notes": "England player image used for poster preview."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Has at least one verified image; add one more portrait/landscape asset later.",
          "posterSearchTerms": [
            "England national football team players 2026 World Cup",
            "England football team lineup 2026",
            "England soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "FRA": {
          "teamId": "FRA",
          "teamName": "France",
          "teamNameCn": "法国",
          "assets": [
            {
              "url": "https://cdn.mos.cms.futurecdn.net/VRGps7WKTqckvv2SJYPm4B.jpg",
              "orientation": "landscape",
              "sourceName": "FourFourTwo / Future CDN",
              "sourceUrl": "https://www.fourfourtwo.com/competition/roy-keane-explains-how-teams-can-beat-france-at-the-2026-world-cup-after-didier-deschamps-men-decimate-morocco",
              "status": "verified",
              "notes": "France player image used for poster preview."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Has at least one verified image; add one more portrait/landscape asset later.",
          "posterSearchTerms": [
            "France national football team players 2026 World Cup",
            "France football team lineup 2026",
            "France soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "GER": {
          "teamId": "GER",
          "teamName": "Germany",
          "teamNameCn": "德国",
          "assets": [
            {
              "url": "https://a.espncdn.com/combiner/i?img=%2Fphoto%2F2022%2F1116%2Fr1092094_1296x729_16%2D9.jpg",
              "orientation": "landscape",
              "sourceName": "ESPN Brasil",
              "sourceUrl": "https://www.espn.com.br/futebol/copa-do-mundo/artigo/_/id/11238175/guia-da-copa-do-mundo-alemanha-chega-em-reconstrucao-e-um-degrau-abaixo-de-outras-favoritas-ao-titulo",
              "status": "verified",
              "notes": "Germany World Cup squad/team photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Germany national football team players 2026 World Cup",
            "Germany football team lineup 2026",
            "Germany soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "GHA": {
          "teamId": "GHA",
          "teamName": "Ghana",
          "teamNameCn": "加纳",
          "assets": [
            {
              "url": "https://sportsworldghana.com/site/wp-content/uploads/2022/11/20221124_230028.jpg",
              "orientation": "landscape",
              "sourceName": "SportsWorldGhana",
              "sourceUrl": "https://sportsworldghana.com/2022-fifa-world-cup-black-stars-coach-otto-addo-names-ghana-xi-for-south-korea-cliffhanger/",
              "status": "verified",
              "notes": "Ghana World Cup lineup photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Ghana national football team players 2026 World Cup",
            "Ghana football team lineup 2026",
            "Ghana soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "HAI": {
          "teamId": "HAI",
          "teamName": "Haiti",
          "teamNameCn": "海地",
          "assets": [
            {
              "url": "https://media.lenouvelliste.com/articles/2022-12-22/FHFSELECTIONNATIONALEMASCULINE-1024x683_7874.jpg",
              "orientation": "landscape",
              "sourceName": "Le Nouvelliste",
              "sourceUrl": "https://lenouvelliste.com/article/239673/football-haiti-termine-lannee-2022-en-87e-position-au-classement-de-la-fifa",
              "status": "verified",
              "notes": "Haiti national team lineup photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Haiti national football team players 2026 World Cup",
            "Haiti football team lineup 2026",
            "Haiti soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "IRN": {
          "teamId": "IRN",
          "teamName": "Iran",
          "teamNameCn": "伊朗",
          "assets": [
            {
              "url": "https://assets.sbs.com.au/dims4/default/b067eee/2147483647/strip/true/crop/1920x1080+0+0/resize/1280x720!/quality/90/?url=https%3A%2F%2Fsbs-au-brightspot.s3.ap-southeast-2.amazonaws.com%2Fac%2F8a%2Fe45665284fc190f0479fd09697d5%2Funtitled-design-4.jpg",
              "orientation": "landscape",
              "sourceName": "SBS News",
              "sourceUrl": "https://www.sbs.com.au/news/article/why-the-iran-vs-usa-world-cup-clash-was-anything-but-a-football-game/b1wigdpfh",
              "status": "verified",
              "notes": "Iran World Cup lineup photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Iran national football team players 2026 World Cup",
            "Iran football team lineup 2026",
            "Iran soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "IRQ": {
          "teamId": "IRQ",
          "teamName": "Iraq",
          "teamNameCn": "伊拉克",
          "assets": [
            {
              "url": "https://22ale3lami.net/assets/2025-10-10/images/12_news_1760100742.webp",
              "orientation": "landscape",
              "sourceName": "22 Al E3lami",
              "sourceUrl": "https://nabd.com/s/162162386-acad0d/22-%D8%A7%D9%84%D8%A5%D8%B9%D9%84%D8%A7%D9%85%D9%8A-%D8%AA%D8%B5%D9%81%D9%8A%D8%A7%D8%AA-%D9%85%D9%88%D9%86%D8%AF%D9%8A%D8%A7%D9%84-2026..-%D8%A7%D9%84%D9%85%D9%86%D8%AA%D8%AE%D8%A8-%D8%A7%D9%84%D8%B9%D8%B1%D8%A7%D9%82%D9%8A-%D9%8A%D9%88%D8%A7%D8%AC%D9%87-%D8%BA%D8%AF%D8%A7-%D9%86%D8%B8%D9%8A%D8%B1%D9%87-%D8%A7%D9%84%D8%A5%D9%86%D8%AF%D9%88%D9%86%D9%8A%D8%B3%D9%8A",
              "status": "verified",
              "notes": "Iraq 2026 qualifier lineup photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Iraq national football team players 2026 World Cup",
            "Iraq football team lineup 2026",
            "Iraq soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "CIV": {
          "teamId": "CIV",
          "teamName": "Ivory Coast",
          "teamNameCn": "科特迪瓦",
          "assets": [
            {
              "url": "https://imagenes.montevideo.com.uy/imgnoticias/202403/_W1200/875710.jpeg",
              "orientation": "landscape",
              "sourceName": "Montevideo Portal",
              "sourceUrl": "https://www.montevideo.com.uy/Deportes/Costa-de-Marfil-proximo-rival-de-Uruguay-en-la-fecha-FIFA-empato-2-2-con-Benin-uc883410",
              "status": "verified",
              "notes": "Ivory Coast lineup photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Ivory Coast national football team players 2026 World Cup",
            "Ivory Coast football team lineup 2026",
            "Ivory Coast soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "JPN": {
          "teamId": "JPN",
          "teamName": "Japan",
          "teamNameCn": "日本",
          "assets": [
            {
              "url": "https://img.jfa.jp/samuraiblue/worldcup_history/assets/images/twitter-card_worldcup_history.jpg",
              "orientation": "landscape",
              "sourceName": "Japan Football Association",
              "sourceUrl": "https://www.jfa.jp/samuraiblue/worldcup_history/",
              "status": "verified",
              "notes": "Japan World Cup history/team visual from JFA official page og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Japan national football team players 2026 World Cup",
            "Japan football team lineup 2026",
            "Japan soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "JOR": {
          "teamId": "JOR",
          "teamName": "Jordan",
          "teamNameCn": "约旦",
          "assets": [
            {
              "url": "https://petra.gov.jo/storage/old-live-images/Upload2/upload/1707993238249.jpg",
              "orientation": "landscape",
              "sourceName": "Petra News Agency",
              "sourceUrl": "https://petra.gov.jo/Include/InnerPage.jsp?ID=271475&lang=ar&name=news",
              "status": "verified",
              "notes": "Jordan national team lineup photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Jordan national football team players 2026 World Cup",
            "Jordan football team lineup 2026",
            "Jordan soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "MEX": {
          "teamId": "MEX",
          "teamName": "Mexico",
          "teamNameCn": "墨西哥",
          "assets": [
            {
              "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Mexico_1930_vs_france.jpg/500px-Mexico_1930_vs_france.jpg",
              "orientation": "landscape",
              "sourceName": "Wikipedia / Wikimedia Commons",
              "sourceUrl": "https://en.wikipedia.org/wiki/Mexico_national_football_team",
              "status": "verified",
              "notes": "Selected from Mexico national football team media list: File:Mexico_1930_vs_france.jpg"
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified Wikimedia football/person image added by Content Agent curation script.",
          "posterSearchTerms": [
            "Mexico national football team players 2026 World Cup",
            "Mexico football team lineup 2026",
            "Mexico soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "MAR": {
          "teamId": "MAR",
          "teamName": "Morocco",
          "teamNameCn": "摩洛哥",
          "assets": [
            {
              "url": "https://livesport-ott-images.ssl.cdn.cra.cz/r1200xfq60/60e807a1-26ea-401b-9ed1-9aad09e94cc1.jpeg",
              "orientation": "landscape",
              "sourceName": "Flashscore",
              "sourceUrl": "https://www.flashscore.com.br/noticias/conheca-os-destaques-do-marrocos-que-fazem-historia-na-copa/4IvqU7v2/",
              "status": "verified",
              "notes": "Morocco World Cup lineup photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Morocco national football team players 2026 World Cup",
            "Morocco football team lineup 2026",
            "Morocco soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "NED": {
          "teamId": "NED",
          "teamName": "Netherlands",
          "teamNameCn": "荷兰",
          "assets": [
            {
              "url": "https://d1uzk9o9cg136f.cloudfront.net/f/16783519/rc/2022/11/21/7a776f2cbe663ac66d4c7991a136905ea62d3752_xlarge.jpg",
              "orientation": "landscape",
              "sourceName": "Soccer Magazine WEB",
              "sourceUrl": "https://soccermagazine.jp/_ct/17586712/album/16812170/image/17022788",
              "status": "verified",
              "notes": "Netherlands World Cup lineup photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Netherlands national football team players 2026 World Cup",
            "Netherlands football team lineup 2026",
            "Netherlands soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "NZL": {
          "teamId": "NZL",
          "teamName": "New Zealand",
          "teamNameCn": "新西兰",
          "assets": [
            {
              "url": "https://www.prensa.com/resizer/v2/HZI3KVM5BFGHRMIFNBATXRAOBU.jpeg?auth=96173a1f02725918930f123bb4664082c641d39fb0706e43844ad13b0d30a74e&width=1200",
              "orientation": "landscape",
              "sourceName": "La Prensa Panama",
              "sourceUrl": "https://www.prensa.com/deportes/nueva-zelanda-golea-a-nueva-caledonia-y-accede-al-mundial-2026/",
              "status": "verified",
              "notes": "New Zealand 2026 qualifier lineup photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "New Zealand national football team players 2026 World Cup",
            "New Zealand football team lineup 2026",
            "New Zealand soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "NOR": {
          "teamId": "NOR",
          "teamName": "Norway",
          "teamNameCn": "挪威",
          "assets": [
            {
              "url": "https://images-tools.cadena3.com/tools/r/f89fde07-5975-49e8-b412-3ca75c20688e.jpg?width=1200&height=800",
              "orientation": "landscape",
              "sourceName": "La Popu",
              "sourceUrl": "https://www.lapopu.com.ar/noticia/noticias/paises-del-bombo-3-del-mundial-2026-que-aporta-cada-seleccion-en-el-sorteo_493158",
              "status": "verified",
              "notes": "Norway lineup photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Norway national football team players 2026 World Cup",
            "Norway football team lineup 2026",
            "Norway soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "PAN": {
          "teamId": "PAN",
          "teamName": "Panama",
          "teamNameCn": "巴拿马",
          "assets": [
            {
              "url": "https://static.bongda24h.vn/medias/standard/2026/06/10/panamateam-1006185549.jpg",
              "orientation": "landscape",
              "sourceName": "Bongda24h",
              "sourceUrl": "https://bongda24h.vn/world-cup/nhan-dinh-dt-panama-bang-l-world-cup-2026-chuyen-di-dang-nho-498-452249.html",
              "status": "verified",
              "notes": "Panama 2026 World Cup lineup photo from article image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Panama national football team players 2026 World Cup",
            "Panama football team lineup 2026",
            "Panama soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "PAR": {
          "teamId": "PAR",
          "teamName": "Paraguay",
          "teamNameCn": "巴拉圭",
          "assets": [
            {
              "url": "https://imgmedia.libero.pe/1200x660/libero/migration/imagen/2018/08/17/noticia-seleccion-paraguaya.jpg",
              "orientation": "landscape",
              "sourceName": "Libero",
              "sourceUrl": "https://libero.pe/futbol-internacional/1299812-insolito-seleccion-paraguay-subio-posiciones-ranking-fifa-jugar-mundial",
              "status": "verified",
              "notes": "Paraguay national team lineup photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Paraguay national football team players 2026 World Cup",
            "Paraguay football team lineup 2026",
            "Paraguay soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "POR": {
          "teamId": "POR",
          "teamName": "Portugal",
          "teamNameCn": "葡萄牙",
          "assets": [
            {
              "url": "https://i.wpimg.pl/1280x/sf-administracja.wpcdn.pl/storage2/featured_original/637f9ba857d672_89086670.jpg",
              "orientation": "landscape",
              "sourceName": "WP SportoweFakty",
              "sourceUrl": "https://sportowefakty.wp.pl/pilka-nozna/1034523/znamy-sklady-na-mecz-portugalia-szwajcaria-wielka-sensacja",
              "status": "verified",
              "notes": "Portugal World Cup lineup photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Portugal national football team players 2026 World Cup",
            "Portugal football team lineup 2026",
            "Portugal soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "QAT": {
          "teamId": "QAT",
          "teamName": "Qatar",
          "teamNameCn": "卡塔尔",
          "assets": [
            {
              "url": "https://qdnewssl-5762.kxcdn.com/images/dev/qatar news/large/od_06-32-2026_02-32.jpg",
              "orientation": "landscape",
              "sourceName": "Qatar Day",
              "sourceUrl": "https://www.qatarday.com/fifa-world-cup",
              "status": "verified",
              "notes": "Qatar 2026 qualification lineup photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Qatar national football team players 2026 World Cup",
            "Qatar football team lineup 2026",
            "Qatar soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "KSA": {
          "teamId": "KSA",
          "teamName": "Saudi Arabia",
          "teamNameCn": "沙特阿拉伯",
          "assets": [
            {
              "url": "https://www.arabnews.pk/sites/default/files/styles/660x371_watermarkpakistan/public/main-image/2022/11/24/3557016-1141525251.jpg?itok=_f6ktrMM",
              "orientation": "landscape",
              "sourceName": "Arab News PK",
              "sourceUrl": "https://www.arabnews.pk/node/2205531/pakistan",
              "status": "verified",
              "notes": "Saudi Arabia World Cup lineup photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Saudi Arabia national football team players 2026 World Cup",
            "Saudi Arabia football team lineup 2026",
            "Saudi Arabia soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "SCO": {
          "teamId": "SCO",
          "teamName": "Scotland",
          "teamNameCn": "苏格兰",
          "assets": [
            {
              "url": "https://teamgroupname.com/wp-content/uploads/2024/06/scotland-national-football-team.jpg",
              "orientation": "landscape",
              "sourceName": "Team Group Name",
              "sourceUrl": "https://teamgroupname.com/scotland-national-football-team/",
              "status": "verified",
              "notes": "Scotland national team lineup photo from article image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Scotland national football team players 2026 World Cup",
            "Scotland football team lineup 2026",
            "Scotland soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "SEN": {
          "teamId": "SEN",
          "teamName": "Senegal",
          "teamNameCn": "塞内加尔",
          "assets": [
            {
              "url": "https://static.gazetaesportiva.com/uploads/imagem/2022/11/29/000_32W294Z.jpg",
              "orientation": "landscape",
              "sourceName": "Gazeta Esportiva",
              "sourceUrl": "https://www.gazetaesportiva.com/times/senegal/senegal-vence-equador-e-vai-as-oitavas-de-final-da-copa-do-mundo/",
              "status": "verified",
              "notes": "Senegal World Cup lineup photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Senegal national football team players 2026 World Cup",
            "Senegal football team lineup 2026",
            "Senegal soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "RSA": {
          "teamId": "RSA",
          "teamName": "South Africa",
          "teamNameCn": "南非",
          "assets": [
            {
              "url": "https://afrique.le360.ma/resizer/v2/2UQEVCTDENDFJDNTUJIG2S24GU.jpg?auth=2d728b4e36efc1518dbb2832d24a7d197d85838c31cf139afb8377e37a5bc80c&smart=true&width=1200&height=630",
              "orientation": "landscape",
              "sourceName": "Le360 Afrique",
              "sourceUrl": "https://afrique.le360.ma/sports/coupe-du-monde-2026-afrique-du-sud-un-probleme-de-visas-retarde-le-depart-des-bafana-bafana-pour-le_UQCIXMBWYZF23FS4MBY4K5ABAM/",
              "status": "verified",
              "notes": "South Africa national team lineup photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "South Africa national football team players 2026 World Cup",
            "South Africa football team lineup 2026",
            "South Africa soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "KOR": {
          "teamId": "KOR",
          "teamName": "South Korea",
          "teamNameCn": "韩国",
          "assets": [
            {
              "url": "https://d1uzk9o9cg136f.cloudfront.net/f/16783519/rc/2022/11/24/f4ff3e71ee55f2f217f094066110834bb33268a9_xlarge.jpg",
              "orientation": "landscape",
              "sourceName": "Soccer Magazine WEB",
              "sourceUrl": "https://soccermagazine.jp/_st/s16780660",
              "status": "verified",
              "notes": "South Korea World Cup lineup photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "South Korea national football team players 2026 World Cup",
            "South Korea football team lineup 2026",
            "South Korea soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "ESP": {
          "teamId": "ESP",
          "teamName": "Spain",
          "teamNameCn": "西班牙",
          "assets": [
            {
              "url": "https://cdn.mos.cms.futurecdn.net/4EEbqKtxUpSs9PZkjqx4Ed.jpg",
              "orientation": "landscape",
              "sourceName": "FourFourTwo / Future CDN",
              "sourceUrl": "https://www.fourfourtwo.com/person/player/i-would-like-to-play-against-my-brother-him-for-ghana-and-me-for-spain-my-parents-would-have-a-heart-attack-because-they-wouldnt-know-who-to-go-with-nico-williams-hoping-to-live-out-his-world-cup-dream-this-summer",
              "status": "verified",
              "notes": "Spain player image used for poster preview."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Has at least one verified image; add one more portrait/landscape asset later.",
          "posterSearchTerms": [
            "Spain national football team players 2026 World Cup",
            "Spain football team lineup 2026",
            "Spain soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "SWE": {
          "teamId": "SWE",
          "teamName": "Sweden",
          "teamNameCn": "瑞典",
          "assets": [
            {
              "url": "https://dohanews.co/wp-content/uploads/2021/09/E-T2FDPVgAA9lCE-scaled.jpeg",
              "orientation": "landscape",
              "sourceName": "Doha News",
              "sourceUrl": "https://dohanews.co/sweden-cancels-annual-football-training-camp-in-qatar/",
              "status": "verified",
              "notes": "Sweden national team lineup photo from article image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Sweden national football team players 2026 World Cup",
            "Sweden football team lineup 2026",
            "Sweden soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "SUI": {
          "teamId": "SUI",
          "teamName": "Switzerland",
          "teamNameCn": "瑞士",
          "assets": [
            {
              "url": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiFQ6jVI5mjV_2NIIN0g5Hvcp1m7Kfg3D1J0QLlTgnCGwy24j9Ix10x_DVu-b9vuc3doEhYLNUP1q3UaYw4AMvap0V8gNIG2LH0Z-ZcCa9MOUraug2GagRnJA39oiD6nn2jEgbMKlsIy6z1/w1200-h630-p-k-no-nu/Suiza+2018+06+27.jpg",
              "orientation": "landscape",
              "sourceName": "Equipos de Futbol",
              "sourceUrl": "https://equiposdefutbol2.blogspot.com/2018/06/seleccion-de-suiza-contra-seleccion-de.html",
              "status": "verified",
              "notes": "Switzerland World Cup lineup photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Switzerland national football team players 2026 World Cup",
            "Switzerland football team lineup 2026",
            "Switzerland soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "TUN": {
          "teamId": "TUN",
          "teamName": "Tunisia",
          "teamNameCn": "突尼斯",
          "assets": [
            {
              "url": "https://s2.elespanol.com/2022/11/29/deportes/futbol/mundial/722189030_229121292_1706x960.jpg",
              "orientation": "landscape",
              "sourceName": "El Espanol",
              "sourceUrl": "https://www.elespanol.com/deportes/futbol/mundial/20221130/tunez-juega-mundial-francia-jugadores-nacidos-territorio/722178191_0.html",
              "status": "verified",
              "notes": "Tunisia World Cup lineup photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Tunisia national football team players 2026 World Cup",
            "Tunisia football team lineup 2026",
            "Tunisia soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "TUR": {
          "teamId": "TUR",
          "teamName": "Turkey",
          "teamNameCn": "土耳其",
          "assets": [
            {
              "url": "https://iaaspr.tmgrup.com.tr/c1fcb2/1200/627/0/25/800/443?u=https://iaspr.tmgrup.com.tr/2022/09/23/turkiyenin-uluslar-liginden-euro-2024e-gitme-ihtimali-ortaya-cikti-iste-o-detay-1663886356521.jpeg",
              "orientation": "landscape",
              "sourceName": "Aspor",
              "sourceUrl": "https://www.aspor.com.tr/milli-takim/2022/09/22/turkiyenin-uluslar-liginden-euro-2024e-gitme-ihtimali-ortaya-cikti-iste-o-detay",
              "status": "verified",
              "notes": "Turkey national team lineup photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Turkey national football team players 2026 World Cup",
            "Turkey football team lineup 2026",
            "Turkey soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "USA": {
          "teamId": "USA",
          "teamName": "United States",
          "teamNameCn": "美国",
          "assets": [
            {
              "url": "https://images.foxtv.com/static.fox5atlanta.com/www.fox5atlanta.com/content/uploads/2022/12/1200/630/GettyImages-1446560106.jpg?ve=1&tl=1",
              "orientation": "landscape",
              "sourceName": "FOX 5 Atlanta",
              "sourceUrl": "https://www.fox5atlanta.com/sports/world-cup-2026-odds-france-opens-as-betting-favorite-lines-for-usmnt",
              "status": "verified",
              "notes": "USMNT World Cup lineup photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "United States national football team players 2026 World Cup",
            "United States football team lineup 2026",
            "United States soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "URU": {
          "teamId": "URU",
          "teamName": "Uruguay",
          "teamNameCn": "乌拉圭",
          "assets": [
            {
              "url": "https://cdn-s-www.ledauphine.com/images/7C8F1595-FDF1-437A-8A59-78F1ACF09830/FB1200/photo-1541967116.jpg",
              "orientation": "landscape",
              "sourceName": "Le Dauphine",
              "sourceUrl": "https://www.ledauphine.com/sport/2018/11/11/l-uruguay-decime-avant-d-affronter-l-equipe-de-france",
              "status": "verified",
              "notes": "Uruguay World Cup lineup photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Uruguay national football team players 2026 World Cup",
            "Uruguay football team lineup 2026",
            "Uruguay soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        },
        "UZB": {
          "teamId": "UZB",
          "teamName": "Uzbekistan",
          "teamNameCn": "乌兹别克斯坦",
          "assets": [
            {
              "url": "https://cdn-uz.kursiv.media/wp-content/uploads/2025/06/09944f79fc20b81bc402.jpg",
              "orientation": "landscape",
              "sourceName": "Kursiv Media",
              "sourceUrl": "https://uz.kursiv.media/en/2025-06-11/uzbekistan-closes-out-2026-world-cup-qualifiers-with-victory-over-qatar/",
              "status": "verified",
              "notes": "Uzbekistan 2026 qualifier lineup photo from article og:image."
            }
          ],
          "curationStatus": "verified_complete",
          "requiredMinimum": 1,
          "notes": "Verified fixed football/team image added by Content Agent curation.",
          "posterSearchTerms": [
            "Uzbekistan national football team players 2026 World Cup",
            "Uzbekistan football team lineup 2026",
            "Uzbekistan soccer players celebration World Cup"
          ],
          "assetRule": "Use direct image URL only. Must show football players/team, not animals, city views, logos, or random stock photos."
        }
      },
      "frontendPosterAssets": {
        "ALG": [
          {
            "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Algerie1982.jpg/500px-Algerie1982.jpg",
            "orientation": "landscape",
            "sourceName": "Wikipedia / Wikimedia Commons",
            "sourceUrl": "https://en.wikipedia.org/wiki/Algeria_national_football_team",
            "status": "verified",
            "notes": "Selected from Algeria national football team media list: File:Algerie1982.jpg"
          }
        ],
        "ARG": [
          {
            "url": "https://cdn.mos.cms.futurecdn.net/bJRenCHYHBJ5bTTYhLf22m.jpg",
            "orientation": "landscape",
            "sourceName": "FourFourTwo / Future CDN",
            "sourceUrl": "https://www.fourfourtwo.com/person/live/live-lionel-messi-vs-switzerland-argentina-world-cup",
            "status": "verified",
            "notes": "Argentina player/team image used for poster preview."
          }
        ],
        "AUS": [
          {
            "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Chile_vs._Australia_en_el_Arena_Pantanal_de_Cuiab%C3%A1.JPG/1280px-Chile_vs._Australia_en_el_Arena_Pantanal_de_Cuiab%C3%A1.JPG",
            "orientation": "landscape",
            "sourceName": "Wikipedia / Wikimedia Commons",
            "sourceUrl": "https://en.wikipedia.org/wiki/Australia_men's_national_soccer_team",
            "status": "verified",
            "notes": "Selected from Australia men's national soccer team media list: File:Chile_vs._Australia_en_el_Arena_Pantanal_de_Cuiabá.JPG"
          }
        ],
        "AUT": [
          {
            "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/FIFA_WC-qualification_2014_-_Austria_vs._Germany_2012-09-11_%2801%29.jpg/1280px-FIFA_WC-qualification_2014_-_Austria_vs._Germany_2012-09-11_%2801%29.jpg",
            "orientation": "landscape",
            "sourceName": "Wikipedia / Wikimedia Commons",
            "sourceUrl": "https://en.wikipedia.org/wiki/Austria_national_football_team",
            "status": "verified",
            "notes": "Selected from Austria national football team media list: File:FIFA_WC-qualification_2014_-_Austria_vs._Germany_2012-09-11_(01).jpg"
          }
        ],
        "BEL": [
          {
            "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Argentina_v_belgica_1986.jpg/500px-Argentina_v_belgica_1986.jpg",
            "orientation": "landscape",
            "sourceName": "Wikipedia / Wikimedia Commons",
            "sourceUrl": "https://en.wikipedia.org/wiki/Belgium_national_football_team",
            "status": "verified",
            "notes": "Selected from Belgium national football team media list: File:Argentina_v_belgica_1986.jpg"
          }
        ],
        "BIH": [
          {
            "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/20150331_2028_AUT_BIH_2186.jpg/1280px-20150331_2028_AUT_BIH_2186.jpg",
            "orientation": "landscape",
            "sourceName": "Wikipedia / Wikimedia Commons",
            "sourceUrl": "https://en.wikipedia.org/wiki/Bosnia_and_Herzegovina_national_football_team",
            "status": "verified",
            "notes": "Selected from Bosnia and Herzegovina national football team media list: File:20150331_2028_AUT_BIH_2186.jpg"
          }
        ],
        "BRA": [
          {
            "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Sele%C3%A7%C3%A3o_Brasileira_na_Copa_do_Mundo_de_1950.tif/lossy-page1-1280px-Sele%C3%A7%C3%A3o_Brasileira_na_Copa_do_Mundo_de_1950.tif.jpg",
            "orientation": "landscape",
            "sourceName": "Wikipedia / Wikimedia Commons",
            "sourceUrl": "https://en.wikipedia.org/wiki/Brazil_national_football_team",
            "status": "verified",
            "notes": "Selected from Brazil national football team media list: File:Seleção_Brasileira_na_Copa_do_Mundo_de_1950.tif"
          }
        ],
        "CAN": [
          {
            "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Canada_national_football_team_WC2022.jpg/500px-Canada_national_football_team_WC2022.jpg",
            "orientation": "landscape",
            "sourceName": "Wikipedia / Wikimedia Commons",
            "sourceUrl": "https://en.wikipedia.org/wiki/Canada_men's_national_soccer_team",
            "status": "verified",
            "notes": "Selected from Canada men's national soccer team media list: File:Canada_national_football_team_WC2022.jpg"
          }
        ],
        "CPV": [
          {
            "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Ryan_Mendes_%28LOSC_Lille%29.JPG/1280px-Ryan_Mendes_%28LOSC_Lille%29.JPG",
            "orientation": "landscape",
            "sourceName": "Wikipedia / Wikimedia Commons",
            "sourceUrl": "https://en.wikipedia.org/wiki/Cape_Verde_national_football_team",
            "status": "verified",
            "notes": "Selected from Cape Verde national football team media list: File:Ryan_Mendes_(LOSC_Lille).JPG"
          }
        ],
        "COL": [
          {
            "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Argentina_-_Colombia_2022_%2857%29.jpg/1280px-Argentina_-_Colombia_2022_%2857%29.jpg",
            "orientation": "landscape",
            "sourceName": "Wikipedia / Wikimedia Commons",
            "sourceUrl": "https://en.wikipedia.org/wiki/Colombia_national_football_team",
            "status": "verified",
            "notes": "Selected from Colombia national football team media list: File:Argentina_-_Colombia_2022_(57).jpg"
          }
        ],
        "CRO": [
          {
            "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/The_1998_Third_Place_Certificate_for_Croatia.jpg/1280px-The_1998_Third_Place_Certificate_for_Croatia.jpg",
            "orientation": "landscape",
            "sourceName": "Wikipedia / Wikimedia Commons",
            "sourceUrl": "https://en.wikipedia.org/wiki/Croatia_national_football_team",
            "status": "verified",
            "notes": "Selected from Croatia national football team media list: File:The_1998_Third_Place_Certificate_for_Croatia.jpg"
          }
        ],
        "CUW": [
          {
            "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Room_Eloy_Columbus_Crew_SC_Meet_the_Team_2019.jpg/1280px-Room_Eloy_Columbus_Crew_SC_Meet_the_Team_2019.jpg",
            "orientation": "landscape",
            "sourceName": "Wikipedia / Wikimedia Commons",
            "sourceUrl": "https://en.wikipedia.org/wiki/Curacao_national_football_team",
            "status": "verified",
            "notes": "Selected from Curacao national football team media list: File:Room_Eloy_Columbus_Crew_SC_Meet_the_Team_2019.jpg"
          }
        ],
        "CZE": [
          {
            "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Closeup_Czech_Republic_versus_Ghana_at_2006_World_Cup.jpg/1280px-Closeup_Czech_Republic_versus_Ghana_at_2006_World_Cup.jpg",
            "orientation": "landscape",
            "sourceName": "Wikipedia / Wikimedia Commons",
            "sourceUrl": "https://en.wikipedia.org/wiki/Czech_Republic_national_football_team",
            "status": "verified",
            "notes": "Selected from Czech Republic national football team media list: File:Closeup_Czech_Republic_versus_Ghana_at_2006_World_Cup.jpg"
          }
        ],
        "COD": [
          {
            "url": "https://7sur7.cd/sites/default/files/styles/article_2022/public/2023-10/590b1788-dcd6-4f03-93e9-918af44e18b2.jpeg?itok=gWXEm6Qa",
            "orientation": "landscape",
            "sourceName": "7sur7",
            "sourceUrl": "https://7sur7.cd/index.php/2023/10/12/can-2023-la-rdc-dans-le-groupe-f-avec-le-maroc-la-zambie-et-la-tanzanie",
            "status": "verified",
            "notes": "DR Congo national team lineup photo from article image."
          }
        ],
        "ECU": [
          {
            "url": "https://www.soccerblog.com.br/wp-content/uploads/2022/12/wall-e1669912915388.jpg",
            "orientation": "landscape",
            "sourceName": "SoccerBlog",
            "sourceUrl": "https://www.soccerblog.com.br/2022/12/01/equador-retorna-fortalecido-do-catar-e-ja-pensa-em-2026/",
            "status": "verified",
            "notes": "Ecuador Qatar World Cup lineup photo from article og:image."
          }
        ],
        "EGY": [
          {
            "url": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjMa1uVfL7UVQ1noQem9YKd__oIpGaJQLWNbmdmUNODbvOYBteOIW_HjPaxm2LLO5yERlylmZV_361sTNFOqIlR4zsmD5JqpOeKqxOmBjHF6Ifa95Lj_5BZ5-knL9MkQwhV41f6VuFadqmx/w1200-h630-p-k-no-nu/Arabia+Saudi+2018+06+25.jpg",
            "orientation": "landscape",
            "sourceName": "Equipos de Futbol",
            "sourceUrl": "https://equiposdefutbol2.blogspot.com/2018/06/seleccion-de-arabia-saudi-contra.html",
            "status": "verified",
            "notes": "Egypt World Cup lineup photo from article og:image."
          }
        ],
        "ENG": [
          {
            "url": "https://cdn.mos.cms.futurecdn.net/LKjt99uCoSxRWajxru2vYG.jpg",
            "orientation": "landscape",
            "sourceName": "FourFourTwo / Future CDN",
            "sourceUrl": "https://www.fourfourtwo.com/team/early-england-team-news-vs-norway-as-thomas-tuchel-makes-controversial-change",
            "status": "verified",
            "notes": "England player image used for poster preview."
          }
        ],
        "FRA": [
          {
            "url": "https://cdn.mos.cms.futurecdn.net/VRGps7WKTqckvv2SJYPm4B.jpg",
            "orientation": "landscape",
            "sourceName": "FourFourTwo / Future CDN",
            "sourceUrl": "https://www.fourfourtwo.com/competition/roy-keane-explains-how-teams-can-beat-france-at-the-2026-world-cup-after-didier-deschamps-men-decimate-morocco",
            "status": "verified",
            "notes": "France player image used for poster preview."
          }
        ],
        "GER": [
          {
            "url": "https://a.espncdn.com/combiner/i?img=%2Fphoto%2F2022%2F1116%2Fr1092094_1296x729_16%2D9.jpg",
            "orientation": "landscape",
            "sourceName": "ESPN Brasil",
            "sourceUrl": "https://www.espn.com.br/futebol/copa-do-mundo/artigo/_/id/11238175/guia-da-copa-do-mundo-alemanha-chega-em-reconstrucao-e-um-degrau-abaixo-de-outras-favoritas-ao-titulo",
            "status": "verified",
            "notes": "Germany World Cup squad/team photo from article og:image."
          }
        ],
        "GHA": [
          {
            "url": "https://sportsworldghana.com/site/wp-content/uploads/2022/11/20221124_230028.jpg",
            "orientation": "landscape",
            "sourceName": "SportsWorldGhana",
            "sourceUrl": "https://sportsworldghana.com/2022-fifa-world-cup-black-stars-coach-otto-addo-names-ghana-xi-for-south-korea-cliffhanger/",
            "status": "verified",
            "notes": "Ghana World Cup lineup photo from article og:image."
          }
        ],
        "HAI": [
          {
            "url": "https://media.lenouvelliste.com/articles/2022-12-22/FHFSELECTIONNATIONALEMASCULINE-1024x683_7874.jpg",
            "orientation": "landscape",
            "sourceName": "Le Nouvelliste",
            "sourceUrl": "https://lenouvelliste.com/article/239673/football-haiti-termine-lannee-2022-en-87e-position-au-classement-de-la-fifa",
            "status": "verified",
            "notes": "Haiti national team lineup photo from article og:image."
          }
        ],
        "IRN": [
          {
            "url": "https://assets.sbs.com.au/dims4/default/b067eee/2147483647/strip/true/crop/1920x1080+0+0/resize/1280x720!/quality/90/?url=https%3A%2F%2Fsbs-au-brightspot.s3.ap-southeast-2.amazonaws.com%2Fac%2F8a%2Fe45665284fc190f0479fd09697d5%2Funtitled-design-4.jpg",
            "orientation": "landscape",
            "sourceName": "SBS News",
            "sourceUrl": "https://www.sbs.com.au/news/article/why-the-iran-vs-usa-world-cup-clash-was-anything-but-a-football-game/b1wigdpfh",
            "status": "verified",
            "notes": "Iran World Cup lineup photo from article og:image."
          }
        ],
        "IRQ": [
          {
            "url": "https://22ale3lami.net/assets/2025-10-10/images/12_news_1760100742.webp",
            "orientation": "landscape",
            "sourceName": "22 Al E3lami",
            "sourceUrl": "https://nabd.com/s/162162386-acad0d/22-%D8%A7%D9%84%D8%A5%D8%B9%D9%84%D8%A7%D9%85%D9%8A-%D8%AA%D8%B5%D9%81%D9%8A%D8%A7%D8%AA-%D9%85%D9%88%D9%86%D8%AF%D9%8A%D8%A7%D9%84-2026..-%D8%A7%D9%84%D9%85%D9%86%D8%AA%D8%AE%D8%A8-%D8%A7%D9%84%D8%B9%D8%B1%D8%A7%D9%82%D9%8A-%D9%8A%D9%88%D8%A7%D8%AC%D9%87-%D8%BA%D8%AF%D8%A7-%D9%86%D8%B8%D9%8A%D8%B1%D9%87-%D8%A7%D9%84%D8%A5%D9%86%D8%AF%D9%88%D9%86%D9%8A%D8%B3%D9%8A",
            "status": "verified",
            "notes": "Iraq 2026 qualifier lineup photo from article og:image."
          }
        ],
        "CIV": [
          {
            "url": "https://imagenes.montevideo.com.uy/imgnoticias/202403/_W1200/875710.jpeg",
            "orientation": "landscape",
            "sourceName": "Montevideo Portal",
            "sourceUrl": "https://www.montevideo.com.uy/Deportes/Costa-de-Marfil-proximo-rival-de-Uruguay-en-la-fecha-FIFA-empato-2-2-con-Benin-uc883410",
            "status": "verified",
            "notes": "Ivory Coast lineup photo from article og:image."
          }
        ],
        "JPN": [
          {
            "url": "https://img.jfa.jp/samuraiblue/worldcup_history/assets/images/twitter-card_worldcup_history.jpg",
            "orientation": "landscape",
            "sourceName": "Japan Football Association",
            "sourceUrl": "https://www.jfa.jp/samuraiblue/worldcup_history/",
            "status": "verified",
            "notes": "Japan World Cup history/team visual from JFA official page og:image."
          }
        ],
        "JOR": [
          {
            "url": "https://petra.gov.jo/storage/old-live-images/Upload2/upload/1707993238249.jpg",
            "orientation": "landscape",
            "sourceName": "Petra News Agency",
            "sourceUrl": "https://petra.gov.jo/Include/InnerPage.jsp?ID=271475&lang=ar&name=news",
            "status": "verified",
            "notes": "Jordan national team lineup photo from article og:image."
          }
        ],
        "MEX": [
          {
            "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Mexico_1930_vs_france.jpg/500px-Mexico_1930_vs_france.jpg",
            "orientation": "landscape",
            "sourceName": "Wikipedia / Wikimedia Commons",
            "sourceUrl": "https://en.wikipedia.org/wiki/Mexico_national_football_team",
            "status": "verified",
            "notes": "Selected from Mexico national football team media list: File:Mexico_1930_vs_france.jpg"
          }
        ],
        "MAR": [
          {
            "url": "https://livesport-ott-images.ssl.cdn.cra.cz/r1200xfq60/60e807a1-26ea-401b-9ed1-9aad09e94cc1.jpeg",
            "orientation": "landscape",
            "sourceName": "Flashscore",
            "sourceUrl": "https://www.flashscore.com.br/noticias/conheca-os-destaques-do-marrocos-que-fazem-historia-na-copa/4IvqU7v2/",
            "status": "verified",
            "notes": "Morocco World Cup lineup photo from article og:image."
          }
        ],
        "NED": [
          {
            "url": "https://d1uzk9o9cg136f.cloudfront.net/f/16783519/rc/2022/11/21/7a776f2cbe663ac66d4c7991a136905ea62d3752_xlarge.jpg",
            "orientation": "landscape",
            "sourceName": "Soccer Magazine WEB",
            "sourceUrl": "https://soccermagazine.jp/_ct/17586712/album/16812170/image/17022788",
            "status": "verified",
            "notes": "Netherlands World Cup lineup photo from article og:image."
          }
        ],
        "NZL": [
          {
            "url": "https://www.prensa.com/resizer/v2/HZI3KVM5BFGHRMIFNBATXRAOBU.jpeg?auth=96173a1f02725918930f123bb4664082c641d39fb0706e43844ad13b0d30a74e&width=1200",
            "orientation": "landscape",
            "sourceName": "La Prensa Panama",
            "sourceUrl": "https://www.prensa.com/deportes/nueva-zelanda-golea-a-nueva-caledonia-y-accede-al-mundial-2026/",
            "status": "verified",
            "notes": "New Zealand 2026 qualifier lineup photo from article og:image."
          }
        ],
        "NOR": [
          {
            "url": "https://images-tools.cadena3.com/tools/r/f89fde07-5975-49e8-b412-3ca75c20688e.jpg?width=1200&height=800",
            "orientation": "landscape",
            "sourceName": "La Popu",
            "sourceUrl": "https://www.lapopu.com.ar/noticia/noticias/paises-del-bombo-3-del-mundial-2026-que-aporta-cada-seleccion-en-el-sorteo_493158",
            "status": "verified",
            "notes": "Norway lineup photo from article og:image."
          }
        ],
        "PAN": [
          {
            "url": "https://static.bongda24h.vn/medias/standard/2026/06/10/panamateam-1006185549.jpg",
            "orientation": "landscape",
            "sourceName": "Bongda24h",
            "sourceUrl": "https://bongda24h.vn/world-cup/nhan-dinh-dt-panama-bang-l-world-cup-2026-chuyen-di-dang-nho-498-452249.html",
            "status": "verified",
            "notes": "Panama 2026 World Cup lineup photo from article image."
          }
        ],
        "PAR": [
          {
            "url": "https://imgmedia.libero.pe/1200x660/libero/migration/imagen/2018/08/17/noticia-seleccion-paraguaya.jpg",
            "orientation": "landscape",
            "sourceName": "Libero",
            "sourceUrl": "https://libero.pe/futbol-internacional/1299812-insolito-seleccion-paraguay-subio-posiciones-ranking-fifa-jugar-mundial",
            "status": "verified",
            "notes": "Paraguay national team lineup photo from article og:image."
          }
        ],
        "POR": [
          {
            "url": "https://i.wpimg.pl/1280x/sf-administracja.wpcdn.pl/storage2/featured_original/637f9ba857d672_89086670.jpg",
            "orientation": "landscape",
            "sourceName": "WP SportoweFakty",
            "sourceUrl": "https://sportowefakty.wp.pl/pilka-nozna/1034523/znamy-sklady-na-mecz-portugalia-szwajcaria-wielka-sensacja",
            "status": "verified",
            "notes": "Portugal World Cup lineup photo from article og:image."
          }
        ],
        "QAT": [
          {
            "url": "https://qdnewssl-5762.kxcdn.com/images/dev/qatar news/large/od_06-32-2026_02-32.jpg",
            "orientation": "landscape",
            "sourceName": "Qatar Day",
            "sourceUrl": "https://www.qatarday.com/fifa-world-cup",
            "status": "verified",
            "notes": "Qatar 2026 qualification lineup photo from article og:image."
          }
        ],
        "KSA": [
          {
            "url": "https://www.arabnews.pk/sites/default/files/styles/660x371_watermarkpakistan/public/main-image/2022/11/24/3557016-1141525251.jpg?itok=_f6ktrMM",
            "orientation": "landscape",
            "sourceName": "Arab News PK",
            "sourceUrl": "https://www.arabnews.pk/node/2205531/pakistan",
            "status": "verified",
            "notes": "Saudi Arabia World Cup lineup photo from article og:image."
          }
        ],
        "SCO": [
          {
            "url": "https://teamgroupname.com/wp-content/uploads/2024/06/scotland-national-football-team.jpg",
            "orientation": "landscape",
            "sourceName": "Team Group Name",
            "sourceUrl": "https://teamgroupname.com/scotland-national-football-team/",
            "status": "verified",
            "notes": "Scotland national team lineup photo from article image."
          }
        ],
        "SEN": [
          {
            "url": "https://static.gazetaesportiva.com/uploads/imagem/2022/11/29/000_32W294Z.jpg",
            "orientation": "landscape",
            "sourceName": "Gazeta Esportiva",
            "sourceUrl": "https://www.gazetaesportiva.com/times/senegal/senegal-vence-equador-e-vai-as-oitavas-de-final-da-copa-do-mundo/",
            "status": "verified",
            "notes": "Senegal World Cup lineup photo from article og:image."
          }
        ],
        "RSA": [
          {
            "url": "https://afrique.le360.ma/resizer/v2/2UQEVCTDENDFJDNTUJIG2S24GU.jpg?auth=2d728b4e36efc1518dbb2832d24a7d197d85838c31cf139afb8377e37a5bc80c&smart=true&width=1200&height=630",
            "orientation": "landscape",
            "sourceName": "Le360 Afrique",
            "sourceUrl": "https://afrique.le360.ma/sports/coupe-du-monde-2026-afrique-du-sud-un-probleme-de-visas-retarde-le-depart-des-bafana-bafana-pour-le_UQCIXMBWYZF23FS4MBY4K5ABAM/",
            "status": "verified",
            "notes": "South Africa national team lineup photo from article og:image."
          }
        ],
        "KOR": [
          {
            "url": "https://d1uzk9o9cg136f.cloudfront.net/f/16783519/rc/2022/11/24/f4ff3e71ee55f2f217f094066110834bb33268a9_xlarge.jpg",
            "orientation": "landscape",
            "sourceName": "Soccer Magazine WEB",
            "sourceUrl": "https://soccermagazine.jp/_st/s16780660",
            "status": "verified",
            "notes": "South Korea World Cup lineup photo from article og:image."
          }
        ],
        "ESP": [
          {
            "url": "https://cdn.mos.cms.futurecdn.net/4EEbqKtxUpSs9PZkjqx4Ed.jpg",
            "orientation": "landscape",
            "sourceName": "FourFourTwo / Future CDN",
            "sourceUrl": "https://www.fourfourtwo.com/person/player/i-would-like-to-play-against-my-brother-him-for-ghana-and-me-for-spain-my-parents-would-have-a-heart-attack-because-they-wouldnt-know-who-to-go-with-nico-williams-hoping-to-live-out-his-world-cup-dream-this-summer",
            "status": "verified",
            "notes": "Spain player image used for poster preview."
          }
        ],
        "SWE": [
          {
            "url": "https://dohanews.co/wp-content/uploads/2021/09/E-T2FDPVgAA9lCE-scaled.jpeg",
            "orientation": "landscape",
            "sourceName": "Doha News",
            "sourceUrl": "https://dohanews.co/sweden-cancels-annual-football-training-camp-in-qatar/",
            "status": "verified",
            "notes": "Sweden national team lineup photo from article image."
          }
        ],
        "SUI": [
          {
            "url": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiFQ6jVI5mjV_2NIIN0g5Hvcp1m7Kfg3D1J0QLlTgnCGwy24j9Ix10x_DVu-b9vuc3doEhYLNUP1q3UaYw4AMvap0V8gNIG2LH0Z-ZcCa9MOUraug2GagRnJA39oiD6nn2jEgbMKlsIy6z1/w1200-h630-p-k-no-nu/Suiza+2018+06+27.jpg",
            "orientation": "landscape",
            "sourceName": "Equipos de Futbol",
            "sourceUrl": "https://equiposdefutbol2.blogspot.com/2018/06/seleccion-de-suiza-contra-seleccion-de.html",
            "status": "verified",
            "notes": "Switzerland World Cup lineup photo from article og:image."
          }
        ],
        "TUN": [
          {
            "url": "https://s2.elespanol.com/2022/11/29/deportes/futbol/mundial/722189030_229121292_1706x960.jpg",
            "orientation": "landscape",
            "sourceName": "El Espanol",
            "sourceUrl": "https://www.elespanol.com/deportes/futbol/mundial/20221130/tunez-juega-mundial-francia-jugadores-nacidos-territorio/722178191_0.html",
            "status": "verified",
            "notes": "Tunisia World Cup lineup photo from article og:image."
          }
        ],
        "TUR": [
          {
            "url": "https://iaaspr.tmgrup.com.tr/c1fcb2/1200/627/0/25/800/443?u=https://iaspr.tmgrup.com.tr/2022/09/23/turkiyenin-uluslar-liginden-euro-2024e-gitme-ihtimali-ortaya-cikti-iste-o-detay-1663886356521.jpeg",
            "orientation": "landscape",
            "sourceName": "Aspor",
            "sourceUrl": "https://www.aspor.com.tr/milli-takim/2022/09/22/turkiyenin-uluslar-liginden-euro-2024e-gitme-ihtimali-ortaya-cikti-iste-o-detay",
            "status": "verified",
            "notes": "Turkey national team lineup photo from article og:image."
          }
        ],
        "USA": [
          {
            "url": "https://images.foxtv.com/static.fox5atlanta.com/www.fox5atlanta.com/content/uploads/2022/12/1200/630/GettyImages-1446560106.jpg?ve=1&tl=1",
            "orientation": "landscape",
            "sourceName": "FOX 5 Atlanta",
            "sourceUrl": "https://www.fox5atlanta.com/sports/world-cup-2026-odds-france-opens-as-betting-favorite-lines-for-usmnt",
            "status": "verified",
            "notes": "USMNT World Cup lineup photo from article og:image."
          }
        ],
        "URU": [
          {
            "url": "https://cdn-s-www.ledauphine.com/images/7C8F1595-FDF1-437A-8A59-78F1ACF09830/FB1200/photo-1541967116.jpg",
            "orientation": "landscape",
            "sourceName": "Le Dauphine",
            "sourceUrl": "https://www.ledauphine.com/sport/2018/11/11/l-uruguay-decime-avant-d-affronter-l-equipe-de-france",
            "status": "verified",
            "notes": "Uruguay World Cup lineup photo from article og:image."
          }
        ],
        "UZB": [
          {
            "url": "https://cdn-uz.kursiv.media/wp-content/uploads/2025/06/09944f79fc20b81bc402.jpg",
            "orientation": "landscape",
            "sourceName": "Kursiv Media",
            "sourceUrl": "https://uz.kursiv.media/en/2025-06-11/uzbekistan-closes-out-2026-world-cup-qualifiers-with-victory-over-qatar/",
            "status": "verified",
            "notes": "Uzbekistan 2026 qualifier lineup photo from article og:image."
          }
        ]
      },
      "qualityReport": {
        "teamsTotal": 48,
        "teamsWithVerifiedAssets": 48,
        "teamsComplete": 48,
        "teamsNeedingCuration": [],
        "rejectedAssets": 0,
        "randomSourcesBlocked": true,
        "warnings": []
      }
    }
  }
};
