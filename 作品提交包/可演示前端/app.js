const DATA = window.__WORLD_CUP_AGENT_DATA__ || {};
const { prediction = {}, fullPrediction = {}, insight = {}, dataset = {}, teamAnalysis = [], content = {} } = DATA;

const $ = (id) => document.getElementById(id);
const pct = (v, digits = 1) => `${(Number(v || 0) * 100).toFixed(digits)}%`;
const num = (v, digits = 1) => Number(v || 0).toFixed(digits);
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[ch]));

const stageLabels = {
  roundOf32: '32 强',
  roundOf16: '16 强',
  quarterFinal: '1/4 决赛',
  semiFinal: '半决赛',
  final: '决赛',
};

const currentTop = prediction.championPrediction || {};
const fullChampion = fullPrediction.championPrediction || fullPrediction.topContenders?.[0] || {};
const championProb = (row) => row?.championProbability ?? row?.probability ?? row?.champion ?? 0;
const teamsById = new Map((dataset.teams || []).map((team) => [team.teamId || team.fifaCode || team.id, team]));
const uiStageLabels = {
  group: '小组赛',
  roundOf32: '32 强',
  roundOf16: '16 强',
  quarterFinal: '1/4 决赛',
  semiFinal: '半决赛',
  semifinal: '半决赛',
  final: '决赛',
  completed: '已完成',
};
const uiText = (value, fallback = '待定') => uiStageLabels[value] || value || fallback;
const teamPhotos = {
  ARG: 'https://cdn.mos.cms.futurecdn.net/bJRenCHYHBJ5bTTYhLf22m.jpg',
  FRA: 'https://cdn.mos.cms.futurecdn.net/VRGps7WKTqckvv2SJYPm4B.jpg',
  ESP: 'https://cdn.mos.cms.futurecdn.net/4EEbqKtxUpSs9PZkjqx4Ed.jpg',
  ENG: 'https://cdn.mos.cms.futurecdn.net/LKjt99uCoSxRWajxru2vYG.jpg',
};

const teamFlagCodes = {
  ALG: 'dz', ARG: 'ar', AUS: 'au', AUT: 'at', BEL: 'be', BIH: 'ba', BRA: 'br', CAN: 'ca',
  CPV: 'cv', COL: 'co', CRO: 'hr', CUW: 'cw', CZE: 'cz', COD: 'cd', ECU: 'ec', EGY: 'eg',
  ENG: 'gb-eng', FRA: 'fr', GER: 'de', GHA: 'gh', HAI: 'ht', IRN: 'ir', IRQ: 'iq', CIV: 'ci',
  JPN: 'jp', JOR: 'jo', MEX: 'mx', MAR: 'ma', NED: 'nl', NZL: 'nz', NOR: 'no', PAN: 'pa',
  PAR: 'py', POR: 'pt', QAT: 'qa', KSA: 'sa', SCO: 'gb-sct', SEN: 'sn', RSA: 'za', KOR: 'kr',
  ESP: 'es', SWE: 'se', SUI: 'ch', TUN: 'tn', TUR: 'tr', USA: 'us', URU: 'uy', UZB: 'uz',
};

function teamFlagUrl(teamId) {
  const code = teamFlagCodes[teamId];
  return code ? `https://flagcdn.com/w80/${code}.png` : '';
}

function teamNameOnly(teamId) {
  const team = teamsById.get(teamId);
  return team ? (team.nameCn || team.nameZh || team.name || teamId) : teamId;
}

function teamFlagImg(teamId) {
  const url = teamFlagUrl(teamId);
  const name = teamNameOnly(teamId);
  return url
    ? `<img class="team-flag-img" src="${esc(url)}" alt="${esc(name)}队旗" loading="lazy" />`
    : '<span class="team-flag-fallback">🏳️</span>';
}

function teamLabel(teamId) {
  const team = teamsById.get(teamId);
  return team ? `${team.nameCn || team.nameZh || team.name || teamId} (${teamId})` : teamId;
}

function card(title, body, tone = '') {
  return `<article class="card ${tone}"><h3>${title}</h3>${body}</article>`;
}

function barRows(items, valueKey = 'champion', limit = 8) {
  const rows = (items || []).slice(0, limit);
  const max = Math.max(...rows.map((row) => Number(row[valueKey] || 0)), 0.01);
  return rows.map((row) => `
    <div class="bar-row">
      <span class="team-code">${esc(row.teamId)}</span>
      <div class="bar-track"><div class="bar-fill" style="width:${Math.max(3, Number(row[valueKey] || 0) / max * 100)}%"></div></div>
      <span class="bar-value">${pct(row[valueKey])}</span>
    </div>
  `).join('');
}

function matchCard(match, compact = false) {
  const home = match.homeTeamId || match.home || '待定';
  const away = match.awayTeamId || match.away || '待定';
  const homeAdv = match.probabilities?.homeAdvance ?? match.homeAdvance ?? match.homeWinProbability ?? 0;
  const awayAdv = match.probabilities?.awayAdvance ?? match.awayAdvance ?? match.awayWinProbability ?? 0;
  const rawScore = match.mostLikelyScore
    ? `${match.mostLikelyScore.home}-${match.mostLikelyScore.away}`
    : `${match.expectedGoals?.home ?? '?'}-${match.expectedGoals?.away ?? '?'}`;
  const scoreProb = match.mostLikelyScore?.probability ?? 0;
  const isKnockout = ['roundOf32', 'roundOf16', 'quarterFinal', 'semiFinal', 'final'].includes(match.stage);
  const isDrawScore = Boolean(match.mostLikelyScore && match.mostLikelyScore.home === match.mostLikelyScore.away);
  const winner = match.predictedWinnerTeamId || '待定';

  let scoreDisplay, scoreNoteText;
  if (isKnockout && isDrawScore) {
    scoreDisplay = `${esc(winner)} 晋级`;
    const eg = `${match.expectedGoals?.home ?? '?'} - ${match.expectedGoals?.away ?? '?'}`;
    scoreNoteText = `90 分钟最可能比分：${rawScore}（单一比分概率 ${pct(scoreProb)}）\n期望进球：${eg}\n晋级概率：${esc(home)} ${pct(homeAdv)} / ${esc(away)} ${pct(awayAdv)}`;
  } else if (isKnockout) {
    scoreDisplay = rawScore;
    const eg = `${match.expectedGoals?.home ?? '?'} - ${match.expectedGoals?.away ?? '?'}`;
    scoreNoteText = `期望进球：${eg}\n晋级概率：${esc(home)} ${pct(homeAdv)} / ${esc(away)} ${pct(awayAdv)}`;
  } else {
    scoreDisplay = rawScore;
    scoreNoteText = `最可能比分：${rawScore}`;
  }

  const reasons = (match.reasoningFactors || []).slice(0, compact ? 2 : 4);
  return `
    <article class="match-card round-match">
      <span class="node-label">${esc(stageLabels[match.stage] || match.stage || '比赛')}</span>
      <div class="match-row"><strong>${esc(home)}</strong><span class="vs">对阵</span><strong>${esc(away)}</strong></div>
      <div class="scoreline">${scoreDisplay}</div>
      <p class="score-note">${esc(scoreNoteText).replace(/\n/g, '<br>')}</p>
      ${isKnockout && isDrawScore ? '' : `<p>预测晋级者：<strong>${esc(winner)}</strong> · 置信度 ${pct(match.confidence || Math.max(homeAdv, awayAdv))}</p>`}
      <div class="advance-line">
        <div class="advance-pill"><span>${esc(home)}</span><strong>${pct(homeAdv)}</strong></div>
        <div class="advance-pill"><span>${esc(away)}</span><strong>${pct(awayAdv)}</strong></div>
      </div>
      ${reasons.length ? `<ul class="reason-list">${reasons.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>` : ''}
    </article>
  `;
}
function renderHome() {
  const championId = currentTop.championTeamId || fullChampion.teamId || '待定';
  const championAnalysis = (teamAnalysis || []).find((row) => row.teamId === championId) || {};
  const recent = championAnalysis.recentStats || {};
  const current = championAnalysis.currentTournamentStats || {};
  const history = championAnalysis.worldCupStats || {};
  const reach = (prediction.roundReachProbabilities || []).find((row) => row.teamId === championId) || {};
  const rivals = (prediction.roundReachProbabilities || [])
    .filter((row) => row.teamId !== championId)
    .slice(0, 3);
  const historyMatches = history.worldCupMatches || 0;
  const historyGoalsFor = history.worldCupGoalsFor || 0;
  const historyGoalsAgainst = history.worldCupGoalsAgainst || 0;
  const historyGoalDiff = historyGoalsFor - historyGoalsAgainst;
  const historyGoalsPerMatch = historyMatches ? historyGoalsFor / historyMatches : 0;
  const historyAgainstPerMatch = historyMatches ? historyGoalsAgainst / historyMatches : 0;
  const reasonCards = [
    { label: '历史胜率', value: pct(history.worldCupWinRate || 0), desc: `${history.worldCupWins || 0} 胜 / ${historyMatches} 场世界杯相关比赛` },
    { label: '历史火力', value: historyGoalsFor, desc: `总进球数，场均 ${num(historyGoalsPerMatch)} 球` },
    { label: '攻防净差', value: `+${historyGoalDiff}`, desc: `历史进球 ${historyGoalsFor}，失球 ${historyGoalsAgainst}` },
    { label: '样本厚度', value: historyMatches, desc: `长期世界杯样本支撑，偶然性更低` },
  ];
  $('view-home').innerHTML = `
    <section class="hero-card">
      <div class="hero-grid">
        <div>
          <div class="hero-title-row"><div class="trophy-mark">WC</div><div><h1>世界杯冠军预测看台</h1><p>${esc(insight.headline?.subtitle || '世界杯冠军预测球迷俱乐部')}</p></div></div>
          <div class="champion-stage">
            <div class="flag-disc">${esc(championId)}</div>
            <div>
              <div class="eyebrow">当前冠军预测</div>
              <h2>${esc(teamLabel(championId))}</h2>
              <p class="subtle">阿根廷以 ${pct(currentTop.championProbability || championProb(fullChampion))} 的夺冠概率领跑，优势来自本届全胜势头、稳定进攻输出和历史大赛底蕴。</p>
            </div>
          </div>
        </div>
        <div class="probability-panel">
          <span class="eyebrow">夺冠概率</span>
          <div class="hero-probability">${pct(currentTop.championProbability || championProb(fullChampion))}</div>
          <div class="metric-row">
            <div class="metric"><span>近况胜率</span><strong>${pct(recent.winRate || 0)}</strong></div>
            <div class="metric"><span>场均进球</span><strong>${num(recent.avgGoalsFor || 0)}</strong></div>
            <div class="metric"><span>场均失球</span><strong>${num(recent.avgGoalsAgainst || 0)}</strong></div>
            <div class="metric"><span>进决赛概率</span><strong>${pct(reach.final || 0)}</strong></div>
          </div>
        </div>
      </div>
      <div class="why-box history-why-box history-feature-box">
        <h3>为什么看好 ${esc(championId)}？</h3>
        ${reasonCards.map((item) => `
          <div class="history-feature-card">
            <span>${esc(item.label)}</span>
            <strong>${esc(item.value)}</strong>
            <p>${esc(item.desc)}</p>
          </div>
        `).join('')}
      </div>
    </section>
    <section class="panel">
      <div class="section-head"><div><h2>阿根廷之后的主要追赶者</h2><p>如果冠军不是阿根廷，除了阿根廷，最值得球迷盯紧的是这几支队。</p></div></div>
      <div class="contender-row">
        ${rivals.map((team, index) => `
          <article class="contender-card">
            <span class="eyebrow">第 ${index + 2} 冠军候选</span>
            <h3>${esc(teamLabel(team.teamId))}</h3>
            <div class="contender-prob">${pct(team.champion)}</div>
            <div class="heat"><span style="width:${Math.min(100, Number(team.champion || 0) / Math.max(Number(currentTop.championProbability || 0.01), 0.01) * 100)}%"></span></div>
            <p>进决赛概率 ${pct(team.final || 0)} · 综合实力 ${num(team.powerScore || 0, 1)}</p>
          </article>
        `).join('')}
      </div>
    </section>
  `;
}
function getTeamRecentMatches(teamId, limit = 3) {
  return (dataset.completedMatches || [])
    .filter((match) => match.homeTeamId === teamId || match.awayTeamId === teamId)
    .slice()
    .sort((a, b) => String(b.date).localeCompare(String(a.date)))
    .slice(0, limit);
}

function matchResultText(match, teamId) {
  const isHome = match.homeTeamId === teamId;
  const gf = isHome ? match.homeGoals : match.awayGoals;
  const ga = isHome ? match.awayGoals : match.homeGoals;
  const opponent = isHome ? match.awayTeamId : match.homeTeamId;
  const result = gf > ga ? '取胜' : gf === ga ? '战平' : '告负';
  return `${gf}-${ga} ${result} ${opponent}`;
}

function buildTeamNews(teamId) {
  const analysis = (teamAnalysis || []).find((row) => row.teamId === teamId) || {};
  const recentMatches = getTeamRecentMatches(teamId, 3);
  const latest = recentMatches[0];
  const probability = (prediction.roundReachProbabilities || []).find((row) => row.teamId === teamId) || {};
  const stats = analysis.currentTournamentStats || analysis.recentStats || {};
  const headline = latest
    ? `${teamId} ${matchResultText(latest, teamId)}，争冠概率 ${pct(probability.champion || 0)}`
    : `${teamId} 保持争冠关注度，争冠概率 ${pct(probability.champion || 0)}`;
  const summary = `${teamLabel(teamId)} 当前综合实力 ${num(analysis.powerScore || probability.powerScore || 0, 1)}，本届已进 ${stats.tournamentGoalsFor ?? stats.goalsFor ?? '-'} 球，模型给出 ${pct(probability.final || 0)} 的进决赛概率。`;
  return { teamId, analysis, recentMatches, probability, headline, summary };
}

function newsCard(news) {
  const tags = news.analysis.styleTags || news.analysis.strengths || [];
  const photo = teamPhotos[news.teamId] || '';
  return `
    <article class="news-card" data-team-news="${esc(news.teamId)}">
      <div class="news-photo" style="background-image: linear-gradient(180deg, rgba(7,11,24,0.02), rgba(7,11,24,0.78)), url('${esc(photo)}');">
        <span>${esc(news.teamId)}</span>
        <strong>${pct(news.probability.champion || 0)}</strong>
      </div>
      <div class="news-body">
        <div class="news-meta">${esc(teamLabel(news.teamId))} · 世界杯赛况摘要</div>
        <h3>${esc(news.headline)}</h3>
        <p>${esc(news.summary)}</p>
        <div class="news-tags">${tags.slice(0, 3).map((tag) => `<span>${esc(tag)}</span>`).join('')}</div>
        <div class="news-matches">
          ${news.recentMatches.map((match) => `<span>${esc(match.date)} · ${esc(matchResultText(match, news.teamId))}</span>`).join('')}
        </div>
      </div>
    </article>
  `;
}

function renderReport() {
  const hotTeams = (prediction.roundReachProbabilities || []).slice(0, 4).map((row) => row.teamId);
  const news = hotTeams.map(buildTeamNews);
  $('view-report').innerHTML = `
    <section class="panel news-page">
      <div class="section-head">
        <div>
          <h2>世界杯球队热闻</h2>
          <p>围绕热门争冠球队，按热门球队整理最近世界杯瞬间、赛况摘要和球迷看点。</p>
        </div>
      </div>
      <div class="team-news-tabs">
        ${news.map((item, index) => `<button class="team-news-tab ${index === 0 ? 'active' : ''}" data-news-team="${esc(item.teamId)}">${esc(item.teamId)}</button>`).join('')}
      </div>
      <div class="news-grid-2x2">
        ${news.map((item) => newsCard(item)).join('')}
      </div>
    </section>
  `;
  bindNewsTabs(news);
}

function bindNewsTabs(news) {
  const byTeam = new Map(news.map((item) => [item.teamId, item]));
  document.querySelectorAll('.team-news-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.team-news-tab').forEach((node) => node.classList.remove('active'));
      tab.classList.add('active');
      const selected = byTeam.get(tab.dataset.newsTeam);
      document.querySelectorAll('.news-card').forEach((card) => {
        card.classList.toggle('selected', card.dataset.teamNews === selected?.teamId);
      });
    });
  });
}
function argentinaMatchStage(index) {
  return ['小组赛 第1轮', '小组赛 第2轮', '小组赛 第3轮', '32 强', '16 强', '1/4 决赛'][index] || '淘汰赛';
}

function getTeamWorldCupMatches(teamId) {
  return (dataset.worldcupMatches || dataset.matches || [])
    .filter((match) => match.matchStatus === 'completed' && (match.homeTeamId === teamId || match.awayTeamId === teamId))
    .sort((a, b) => String(a.date).localeCompare(String(b.date)))
    .map((match, index) => {
      const isHome = match.homeTeamId === teamId;
      const goalsFor = Number(isHome ? match.homeGoals : match.awayGoals);
      const goalsAgainst = Number(isHome ? match.awayGoals : match.homeGoals);
      const opponent = isHome ? match.awayTeamId : match.homeTeamId;
      const result = goalsFor > goalsAgainst ? '胜' : goalsFor === goalsAgainst ? '平' : '负';
      return {
        ...match,
        stageLabel: argentinaMatchStage(index),
        opponent,
        goalsFor,
        goalsAgainst,
        goalDifference: goalsFor - goalsAgainst,
        result,
        scoreText: `${goalsFor}-${goalsAgainst}`,
      };
    });
}

function sumArgentinaStats(matches) {
  const played = matches.length;
  const wins = matches.filter((match) => match.result === '胜').length;
  const draws = matches.filter((match) => match.result === '平').length;
  const losses = matches.filter((match) => match.result === '负').length;
  const goalsFor = matches.reduce((sum, match) => sum + match.goalsFor, 0);
  const goalsAgainst = matches.reduce((sum, match) => sum + match.goalsAgainst, 0);
  const cleanSheets = matches.filter((match) => match.goalsAgainst === 0).length;
  return { played, wins, draws, losses, goalsFor, goalsAgainst, goalDifference: goalsFor - goalsAgainst, cleanSheets };
}

function argentinaSparkline(matches) {
  if (!matches.length) return '';
  const maxGoal = Math.max(...matches.map((match) => Math.max(match.goalsFor, match.goalsAgainst)), 1);
  const point = (value, index) => {
    const x = matches.length === 1 ? 8 : 8 + (index / (matches.length - 1)) * 184;
    const y = 72 - (value / maxGoal) * 56;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  };
  const gf = matches.map((match, index) => point(match.goalsFor, index)).join(' ');
  const ga = matches.map((match, index) => point(match.goalsAgainst, index)).join(' ');
  return `
    <svg class="arg-spark" viewBox="0 0 200 84" role="img" aria-label="阿根廷进失球走势">
      <path d="M8 72 H192" />
      <polyline class="for" points="${gf}" />
      <polyline class="against" points="${ga}" />
      ${matches.map((match, index) => `<circle class="for-dot" cx="${point(match.goalsFor, index).split(',')[0]}" cy="${point(match.goalsFor, index).split(',')[1]}" r="3.5" />`).join('')}
    </svg>
  `;
}

function argMatchCard(match, index) {
  const control = Math.max(8, Math.min(100, 50 + match.goalDifference * 16 + match.goalsFor * 7));
  const pressure = Math.max(8, Math.min(100, 35 + match.goalsAgainst * 18 + (index > 2 ? 14 : 0)));
  const tag = match.goalsAgainst === 0 ? '零封' : match.goalsFor >= 3 ? '火力释放' : index > 2 ? '淘汰赛抗压' : '节奏控制';
  return `
    <article class="arg-match-card ${index > 2 ? 'knockout' : 'group'}">
      <div class="arg-match-top"><span>${esc(match.stageLabel)}</span><strong>${esc(match.date)}</strong></div>
      <div class="arg-score-line"><b>ARG</b><span>${esc(match.scoreText)}</span><b>${esc(match.opponent)}</b></div>
      <div class="arg-opponent">对手：${esc(teamLabel(match.opponent))}</div>
      <div class="arg-mini-bars">
        <label>比赛掌控 <span>${control.toFixed(0)}</span></label><i><em style="width:${control}%"></em></i>
        <label>压力指数 <span>${pressure.toFixed(0)}</span></label><i><em class="danger" style="width:${pressure}%"></em></i>
      </div>
      <div class="arg-tags"><span>${tag}</span><span>${match.result === '胜' ? '三分兑现' : '风险样本'}</span></div>
    </article>
  `;
}

function argPredictionPath() {
  const remaining = prediction.remainingKnownMatches || [];
  const argSemi = remaining.find((match) => match.homeTeamId === 'ARG' || match.awayTeamId === 'ARG');
  const finals = prediction.likelyFinals || prediction.finalPairProbabilities || [];
  const argFinals = finals.filter((item) => String(item.pair || item.matchup || '').includes('ARG')).slice(0, 2);
  return `
    <div class="arg-projection-grid">
      ${argSemi ? `
        <article class="arg-projection-card primary">
          <span>下一站</span>
          <h3>${esc(matchTitle(argSemi))}</h3>
          <p>赛前推演 ${esc(argSemi.predictedWinnerTeamId || '待定')} 晋级，ARG 晋级概率 ${pct(argSemi.homeTeamId === 'ARG' ? argSemi.probabilities?.homeAdvance : argSemi.probabilities?.awayAdvance)}</p>
        </article>
      ` : ''}
      ${argFinals.map((item) => `
        <article class="arg-projection-card">
          <span>潜在决赛路径</span>
          <h3>${finalPairLabel(item)}</h3>
          <p>路径概率 ${pct(item.probability || item.value || 0)}</p>
        </article>
      `).join('')}
    </div>
  `;
}

function renderRoad() {
  const matches = getTeamWorldCupMatches('ARG');
  const stats = sumArgentinaStats(matches);
  const analysis = (teamAnalysis || []).find((team) => team.teamId === 'ARG') || {};
  const maxGoals = Math.max(...matches.map((match) => match.goalsFor), 1);
  $('view-road').innerHTML = `
    <section class="panel arg-road-hero">
      <div class="arg-road-title">
        <div>
          <span class="eyebrow">Argentina 2026 route intelligence</span>
          <h2>阿根廷冠军之路：每场比赛表现雷达</h2>
          <p>围绕阿根廷在 2026 世界杯的真实赛果，展示进攻输出、防守压力、淘汰赛抗压和后续争冠路径。</p>
        </div>
        <div class="arg-road-badge"><strong>${pct(currentTop.championProbability || championProb(fullChampion))}</strong><span>当前夺冠概率</span></div>
      </div>
      <div class="arg-hero-grid">
        <div class="arg-emblem">ARG</div>
        <div class="arg-stat-wall">
          <div><span>战绩</span><strong>${stats.wins}-${stats.draws}-${stats.losses}</strong></div>
          <div><span>进球</span><strong>${stats.goalsFor}</strong></div>
          <div><span>失球</span><strong>${stats.goalsAgainst}</strong></div>
          <div><span>净胜</span><strong>${stats.goalDifference > 0 ? '+' : ''}${stats.goalDifference}</strong></div>
          <div><span>零封</span><strong>${stats.cleanSheets}</strong></div>
          <div><span>PowerScore</span><strong>${num(analysis.powerScore || 0, 1)}</strong></div>
        </div>
        <div class="arg-trend-card">
          <div class="arg-trend-head"><span>进失球走势</span><b>黄线进球 / 蓝线失球</b></div>
          ${argentinaSparkline(matches)}
        </div>
      </div>
    </section>

    <section class="panel arg-road-section">
      <div class="section-head"><div><h2>逐场表现档案</h2><p>每张卡片对应阿根廷一场真实比赛，展示比分、对手、掌控度和压力指数。</p></div></div>
      <div class="arg-match-grid">${matches.map((match, index) => argMatchCard(match, index)).join('')}</div>
    </section>

    <section class="panel arg-road-section">
      <div class="section-head"><div><h2>攻防节奏可视化</h2><p>用条形图快速看出阿根廷每场进攻输出和防线承压变化。</p></div></div>
      <div class="arg-rhythm">
        ${matches.map((match) => `
          <div class="arg-rhythm-row">
            <span>${esc(match.stageLabel)}</span>
            <strong>${esc(match.opponent)}</strong>
            <div class="arg-rhythm-bar"><i style="width:${Math.max(8, match.goalsFor / maxGoals * 100)}%"></i></div>
            <em>${match.goalsFor} 进 / ${match.goalsAgainst} 失</em>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="panel arg-road-section">
      <div class="section-head"><div><h2>球风标签与冠军续航</h2><p>把球队表现拆成球迷能看懂的标签，并接上半决赛与潜在决赛路径。</p></div></div>
      <div class="arg-tech-grid">
        <article class="arg-tech-card"><span>连胜势头</span><strong>${num(analysis.formIndex || analysis.formScore || 0, 1)}</strong><p>连续取胜样本支撑，淘汰赛仍保持高输出。</p></article>
        <article class="arg-tech-card"><span>Attack Layer</span><strong>${num(analysis.attackIndex || analysis.attackScore || 0, 1)}</strong><p>6 场打入 ${stats.goalsFor} 球，三场淘汰赛均至少 3 球。</p></article>
        <article class="arg-tech-card"><span>Defense Buffer</span><strong>${num(analysis.defenseIndex || analysis.defenseScore || 0, 1)}</strong><p>小组前两战零封，后续失球上升但胜负控制仍稳定。</p></article>
        <article class="arg-tech-card"><span>Knockout Nerve</span><strong>${pct(prediction.roundReachProbabilities?.find((team) => team.teamId === 'ARG')?.final || 0)}</strong><p>当前路径下进入决赛概率领先，是争冠主轴。</p></article>
      </div>
      ${argPredictionPath()}
    </section>
  `;
}

function renderRound(index) {
  const round = (fullPrediction.representativeBracket || [])[index];
  if (!$('round-view') || !round) return;
  const stage = round.stage || round.round || round.matches?.[0]?.stage;
  $('round-view').innerHTML = `
    <h3>${esc(stageLabels[stage] || stage || '预测轮次')}</h3>
    <div class="round-grid">${(round.matches || []).map((match) => matchCard(match, true)).join('')}</div>
  `;
}
function finalPairLabel(pair) {
  return esc(String(pair.pair || '').replace(/_/g, ' 对阵 '));
}

function getBracketRounds() {
  return fullPrediction.representativeBracket || [];
}

function getBracketMatches() {
  return getBracketRounds().flatMap((round) => round.matches || []);
}

function matchTitle(match) {
  return `${match.homeTeamId || '待定'} 对阵 ${match.awayTeamId || '待定'}`;
}

function knockoutMatchNode(match) {
  const home = match.homeTeamId || match.home || '待定';
  const away = match.awayTeamId || match.away || '待定';
  const winner = match.predictedWinnerTeamId || '待定';
  const homeScore = match.mostLikelyScore?.home ?? '';
  const awayScore = match.mostLikelyScore?.away ?? '';
  const scoreProb = match.mostLikelyScore?.probability ?? 0;
  return `
    <button class="tree-match" type="button" data-match-id="${esc(match.matchId)}" title="点击查看 ${esc(matchTitle(match))} 的 赛前判断">
      <div class="tree-team ${winner === home ? 'winner' : ''}"><span>${esc(home)}</span><strong>${esc(homeScore)}</strong></div>
      <div class="tree-team ${winner === away ? 'winner' : ''}"><span>${esc(away)}</span><strong>${esc(awayScore)}</strong></div>
      <small>晋级 ${esc(winner)} · 比分概率 ${pct(scoreProb)}</small>
    </button>
  `;
}

function renderKnockoutTree() {
  const rounds = getBracketRounds();
  if (!rounds.length) return '<p class="subtle">暂无完整淘汰赛对阵数据。</p>';
  return `
    <div class="knockout-tree-scroll" aria-label="淘汰赛完整对阵图">
      <div class="knockout-tree-grid">
        ${rounds.map((round) => {
          const stage = round.stage || round.round || round.matches?.[0]?.stage;
          return `
            <section class="tree-round tree-round-${esc(stage || '')}">
              <h3>${esc(stageLabels[stage] || stage || '预测轮次')} <span>${round.matches?.length || 0} 场</span></h3>
              <div class="tree-round-matches">${(round.matches || []).map(knockoutMatchNode).join('')}</div>
            </section>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderMatchDetail(match) {
  if (!match) return '<p class="subtle">请选择一场比赛查看 赛前判断。</p>';
  const home = match.homeTeamId || '待定';
  const away = match.awayTeamId || '待定';
  const homeAdv = match.probabilities?.homeAdvance ?? match.homeAdvance ?? 0;
  const awayAdv = match.probabilities?.awayAdvance ?? match.awayAdvance ?? 0;
  const score = match.mostLikelyScore ? `${match.mostLikelyScore.home}-${match.mostLikelyScore.away}` : '待定';
  const eg = match.expectedGoals ? `${num(match.expectedGoals.home, 2)} - ${num(match.expectedGoals.away, 2)}` : '待定';
  return `
    <article class="selected-match-card">
      <span class="eyebrow">${esc(stageLabels[match.stage] || match.stage || '淘汰赛')}</span>
      <h3>${esc(home)} 对阵 ${esc(away)}</h3>
      <div class="selected-score">${esc(match.predictedWinnerTeamId || '待定')} 晋级</div>
      <div class="selected-metrics">
        <div><span>90 分钟最可能比分</span><strong>${esc(score)}</strong></div>
        <div><span>期望进球</span><strong>${esc(eg)}</strong></div>
        <div><span>${esc(home)} 晋级</span><strong>${pct(homeAdv)}</strong></div>
        <div><span>${esc(away)} 晋级</span><strong>${pct(awayAdv)}</strong></div>
      </div>
      <h4>赛前判断依据</h4>
      <ul class="reason-list">${(match.reasoningFactors || ['模型综合球队实力、攻防表现、近期状态与赛程路径进行判断。']).map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
    </article>
  `;
}

function renderKnockoutReport() {
  const top = prediction.roundReachProbabilities || [];
  return `
    <div class="knockout-report-grid">
      ${top.slice(0, 4).map((team, index) => `
        <article class="contender-card">
          <span class="eyebrow">冠军候选 ${index + 1}</span>
          <h3>${esc(teamLabel(team.teamId))}</h3>
          <div class="contender-prob">${pct(team.champion)}</div>
          <p>进决赛概率 ${pct(team.final || 0)} · 综合实力 ${num(team.powerScore || 0, 1)}</p>
        </article>
      `).join('')}
    </div>
  `;
}

function renderKnockout() {
  const matches = getBracketMatches();
  const firstMatch = matches[0];
  $('view-knockout').innerHTML = `
    <section class="panel knockout-hub">
      <div class="knockout-tabs" role="tablist" aria-label="淘汰赛视图切换">
        <button class="knockout-tab" data-knockout-tab="groups">小组赛积分榜</button>
        <button class="knockout-tab active" data-knockout-tab="tree">淘汰赛对阵图</button>
        <button class="knockout-tab" data-knockout-tab="detail">比赛详情</button>
        <button class="knockout-tab" data-knockout-tab="report">冠军预测报告</button>
      </div>
      <div class="knockout-title-row">
        <div>
          <h2>淘汰赛对阵图</h2>
          <p>将鼠标停在比赛节点上查看比分，点击节点或在下方下拉菜单选择一场比赛查看 赛前判断。</p>
        </div>
        <select id="knockout-match-select" class="match-select" aria-label="选择淘汰赛比赛">
          ${matches.map((match) => `<option value="${esc(match.matchId)}">${esc(stageLabels[match.stage] || match.stage)} · ${esc(matchTitle(match))}</option>`).join('')}
        </select>
      </div>

      <div class="knockout-panel active" data-knockout-panel="tree">
        ${renderKnockoutTree()}
      </div>
      <div class="knockout-panel" data-knockout-panel="detail">
        <div id="knockout-detail">${renderMatchDetail(firstMatch)}</div>
      </div>
      <div class="knockout-panel" data-knockout-panel="report">
        ${renderKnockoutReport()}
      </div>
      <div class="knockout-panel" data-knockout-panel="groups">
        <p class="subtle">小组赛积分榜请在左侧进入“小组赛”页面查看。这里保留入口，方便比赛流程浏览。</p>
      </div>
    </section>
  `;
  bindKnockoutInteractions();
}

function bindKnockoutInteractions() {
  const matches = getBracketMatches();
  const byId = new Map(matches.map((match) => [match.matchId, match]));
  const detail = $('knockout-detail');
  const select = $('knockout-match-select');
  const setSelected = (matchId) => {
    const match = byId.get(matchId);
    if (!match || !detail) return;
    document.querySelectorAll('.tree-match').forEach((node) => node.classList.toggle('selected', node.dataset.matchId === matchId));
    if (select) select.value = matchId;
    detail.innerHTML = renderMatchDetail(match);
  };

  document.querySelectorAll('.tree-match').forEach((node) => {
    node.addEventListener('mouseenter', () => setSelected(node.dataset.matchId));
    node.addEventListener('click', () => {
      setSelected(node.dataset.matchId);
      document.querySelector('[data-knockout-tab="detail"]')?.click();
    });
  });
  select?.addEventListener('change', () => {
    setSelected(select.value);
    document.querySelector('[data-knockout-tab="detail"]')?.click();
  });
  document.querySelectorAll('.knockout-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.knockout-tab').forEach((node) => node.classList.remove('active'));
      document.querySelectorAll('.knockout-panel').forEach((node) => node.classList.remove('active'));
      tab.classList.add('active');
      document.querySelector(`[data-knockout-panel="${tab.dataset.knockoutTab}"]`)?.classList.add('active');
    });
  });
  if (matches[0]) setSelected(matches[0].matchId);
}
function getGroupLetter(group) {
  return String(group.groupName || group.name || group.groupId || group.id || '').replace('Group ', '').replace('G_', '');
}

function groupLabel(group) {
  return `${getGroupLetter(group)}组`;
}

function realGroupStats(groupId) {
  const sourceGroup = (dataset.groups || []).find((group) => group.id === groupId || group.groupId === groupId);
  const ids = new Set(sourceGroup?.teamIds || []);
  const stats = new Map([...ids].map((teamId) => [teamId, {
    teamId,
    played: 0,
    wins: 0,
    draws: 0,
    losses: 0,
    goalsFor: 0,
    goalsAgainst: 0,
    points: 0,
    form: [],
    matches: [],
  }]));
  const matches = (dataset.worldcupMatches || dataset.matches || []).filter((match) => (
    match.matchStatus === 'completed' && ids.has(match.homeTeamId) && ids.has(match.awayTeamId)
  ));

  matches.forEach((match) => {
    const home = stats.get(match.homeTeamId);
    const away = stats.get(match.awayTeamId);
    if (!home || !away) return;
    const hg = Number(match.homeGoals || 0);
    const ag = Number(match.awayGoals || 0);
    home.played += 1;
    away.played += 1;
    home.goalsFor += hg;
    home.goalsAgainst += ag;
    away.goalsFor += ag;
    away.goalsAgainst += hg;
    if (hg > ag) {
      home.wins += 1; home.points += 3; home.form.push('胜');
      away.losses += 1; away.form.push('负');
    } else if (hg < ag) {
      away.wins += 1; away.points += 3; away.form.push('胜');
      home.losses += 1; home.form.push('负');
    } else {
      home.draws += 1; away.draws += 1;
      home.points += 1; away.points += 1;
      home.form.push('平'); away.form.push('平');
    }
    home.matches.push(`${match.date} ${match.homeTeamId} ${hg}-${ag} ${match.awayTeamId}`);
    away.matches.push(`${match.date} ${match.homeTeamId} ${hg}-${ag} ${match.awayTeamId}`);
  });

  const table = [...stats.values()].map((row) => ({
    ...row,
    goalDifference: row.goalsFor - row.goalsAgainst,
  })).sort((a, b) => (
    b.points - a.points || b.goalDifference - a.goalDifference || b.goalsFor - a.goalsFor || a.teamId.localeCompare(b.teamId)
  ));
  return { table, completed: matches.length };
}

function realStatsTooltip(stats) {
  if (!stats || !stats.played) return '真实小组赛：暂无同组完赛记录';
  const gd = stats.goalDifference > 0 ? `+${stats.goalDifference}` : String(stats.goalDifference);
  return `真实小组赛：${stats.played}赛 ${stats.wins}胜${stats.draws}平${stats.losses}负，进/失 ${stats.goalsFor}/${stats.goalsAgainst}，净胜 ${gd}，积分 ${stats.points}。赛果：${stats.matches.join('；')}`;
}

function renderGroupPredictionTable(group) {
  const real = realGroupStats(group.groupId);
  const actualByTeam = new Map(real.table.map((row) => [row.teamId, row]));
  const rows = (group.teams || []).slice().sort((a, b) => Number(b.expectedPoints || 0) - Number(a.expectedPoints || 0));
  return `
    <article class="group-standings-card">
      <div class="group-card-head">
        <h3>${esc(groupLabel(group))}</h3>
        <span>${real.completed}/6 场真实赛果可悬浮查看</span>
      </div>
      <div class="group-standings-table">
        <div class="group-standings-header">
          <span>排名</span><span>球队</span><span>预期分</span><span>预期进/失</span><span>预期净胜</span><span>前二</span>
        </div>
        ${rows.map((team, index) => {
          const realStats = actualByTeam.get(team.teamId);
          const gd = Number(team.expectedGoalDifference || 0);
          const gdText = gd > 0 ? `+${num(gd)}` : num(gd);
          const rankClass = index < 2 ? 'safe' : index === 2 ? 'bubble' : 'out';
          const realText = realStatsTooltip(realStats);
          return `
            <div class="group-standings-row" title="${esc(realText)}" data-real="${esc(realText)}">
              <span class="rank-pill ${rankClass}">${index + 1}</span>
              <strong class="group-team-name">${teamFlagImg(team.teamId)}<span>${esc(teamNameOnly(team.teamId))}</span></strong>
              <span>${num(team.expectedPoints)}</span>
              <span>${num(team.expectedGoalsFor)}/${num(team.expectedGoalsAgainst)}</span>
              <span>${gdText}</span>
              <span class="prob-pill">${pct(team.topTwoProbability || 0)}</span>
            </div>
          `;
        }).join('')}
      </div>
    </article>
  `;
}

function renderGroups() {
  const groups = fullPrediction.groupPredictions || [];
  $('view-groups').innerHTML = `
    <section class="panel group-stage-page">
      <div class="section-head group-stage-head"><div><h2>小组赛预测积分、净胜球与近况</h2><p>表格展示模型预测结果；鼠标悬浮到球队行，可查看 赛况样本里的真实小组赛赛果。</p></div><button class="ghost-pill">同分规则：积分 / 净胜球 / 进球数</button></div>
      <div class="group-standings-grid">${groups.map((group) => renderGroupPredictionTable(group)).join('')}</div>
    </section>
  `;
}
const posterPalette = [
  ['#74b2ff', '#ffffff', '#f6c744'],
  ['#1f7a4d', '#f4f7ff', '#e23b3b'],
  ['#0f2a62', '#ffd456', '#f8f8f8'],
  ['#7a1434', '#f5e6b8', '#111827'],
  ['#d9272e', '#ffffff', '#1f8f4f'],
  ['#121829', '#2cf0a0', '#ffd456'],
];

const posterPhotoAssets = content.posterAssets || {};


function posterTeams() {
  return (dataset.teams || []).slice().sort((a, b) => String(a.nameCn || a.name || a.id).localeCompare(String(b.nameCn || b.name || b.id), 'zh-CN'));
}

function getPosterTeam(teamId) {
  return teamsById.get(teamId) || posterTeams()[0] || { id: 'ARG', fifaCode: 'ARG', name: 'Argentina', nameCn: '阿根廷' };
}

function posterDefaultText(teamId) {
  const name = teamLabel(teamId).replace(` (${teamId})`, '');
  return `为${name}呐喊到最后一秒`;
}

function posterTemplateLabel(template) {
  return ({ cinematic: '冠军大片', magazine: '小红书封面', minimal: '朋友圈简洁版' })[template] || '冠军大片';
}

function setPosterStatus(text) {
  const node = document.getElementById('poster-status');
  if (node) node.textContent = text;
}
function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 4) {
  const chars = String(text || '').split('');
  const lines = [];
  let line = '';
  chars.forEach((char) => {
    const testLine = line + char;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lines.push(line);
      line = char;
    } else {
      line = testLine;
    }
  });
  if (line) lines.push(line);
  lines.slice(0, maxLines).forEach((item, index) => ctx.fillText(item, x, y + index * lineHeight));
}

function posterPhotoCandidates(teamCode) {
  return (posterPhotoAssets[teamCode] || []).map((asset) => typeof asset === 'string' ? asset : asset.url).filter(Boolean);
}

function loadOnePosterPhoto(src) {
  return new Promise((resolve) => {
    const corsImage = new Image();
    corsImage.crossOrigin = 'anonymous';
    corsImage.onload = () => resolve(corsImage);
    corsImage.onerror = () => {
      const previewImage = new Image();
      previewImage.onload = () => resolve(previewImage);
      previewImage.onerror = () => resolve(null);
      previewImage.src = src;
    };
    corsImage.src = src;
  });
}

async function loadPosterPhoto(teamCode) {
  const candidates = posterPhotoCandidates(teamCode);
  for (const src of candidates) {
    const image = await loadOnePosterPhoto(src);
    if (image) return image;
  }
  return null;
}
function drawCoverImage(ctx, image, x, y, w, h) {
  const scale = Math.max(w / image.naturalWidth, h / image.naturalHeight);
  const sw = w / scale;
  const sh = h / scale;
  const sx = (image.naturalWidth - sw) / 2;
  const sy = (image.naturalHeight - sh) / 2;
  ctx.drawImage(image, sx, sy, sw, sh, x, y, w, h);
}

function drawPosterBase(ctx, w, h, colors) {
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, colors[0]);
  grad.addColorStop(0.52, '#07101f');
  grad.addColorStop(1, colors[2]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  ctx.globalAlpha = 0.18;
  for (let i = 0; i < 12; i += 1) {
    ctx.beginPath();
    ctx.arc(w * (0.12 + (i % 4) * 0.26), h * (0.12 + Math.floor(i / 4) * 0.31), 120 + i * 9, 0, Math.PI * 2);
    ctx.strokeStyle = i % 2 ? colors[1] : colors[2];
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

async function drawPoster() {
  const canvas = document.getElementById('poster-canvas');
  if (!canvas) return;
  const teamId = document.getElementById('poster-team')?.value || 'ARG';
  const orientation = document.getElementById('poster-orientation')?.value || 'vertical';
  const template = document.getElementById('poster-template')?.value || 'cinematic';
  const slogan = document.getElementById('poster-slogan')?.value || posterDefaultText(teamId);
  const team = getPosterTeam(teamId);
  const teamCode = team.fifaCode || team.id || teamId;
  const seed = posterTeams().findIndex((item) => (item.fifaCode || item.id) === teamCode);
  const colors = posterPalette[Math.max(0, seed) % posterPalette.length];
  const vertical = orientation === 'vertical';
  const w = vertical ? 900 : 1280;
  const h = vertical ? 1200 : 720;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  setPosterStatus(template === 'cinematic' ? '正在加载真人主视觉...' : '图形模板已就绪');
  const photo = template === 'cinematic' ? await loadPosterPhoto(teamCode) : null;
  setPosterStatus(photo ? '真人主视觉已加载' : '该队真人素材待人工确认，已使用球队视觉兜底');

  drawPosterBase(ctx, w, h, colors);
  if (photo) {
    drawCoverImage(ctx, photo, 0, 0, w, h);
    const overlay = ctx.createLinearGradient(0, 0, 0, h);
    overlay.addColorStop(0, 'rgba(3,8,18,0.18)');
    overlay.addColorStop(0.45, 'rgba(3,8,18,0.35)');
    overlay.addColorStop(1, 'rgba(3,8,18,0.92)');
    ctx.fillStyle = overlay;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255,198,41,0.82)';
    ctx.fillRect(w * 0.08, h * 0.08, 10, h * 0.62);
  } else if (template === 'magazine') {
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.fillRect(w * 0.07, h * 0.08, w * 0.86, h * 0.84);
  } else {
    ctx.fillStyle = 'rgba(7,16,31,0.64)';
    ctx.fillRect(w * 0.07, h * 0.08, w * 0.86, h * 0.84);
  }

  const darkText = template === 'magazine' && !photo;
  const left = w * 0.11;
  const top = photo ? h * (vertical ? 0.58 : 0.48) : h * 0.15;
  ctx.textAlign = 'left';
  ctx.fillStyle = darkText ? '#07101f' : '#ffffff';
  ctx.font = `900 ${vertical ? 42 : 34}px Arial, sans-serif`;
  ctx.fillText(photo ? 'MATCHDAY POSTER' : 'WORLD CUP 2026', left, top);
  ctx.fillStyle = photo ? '#ffffff' : colors[2];
  ctx.font = `1000 ${vertical ? 150 : 118}px Arial, sans-serif`;
  ctx.fillText(teamCode, left, top + (vertical ? 150 : 120));
  ctx.fillStyle = darkText ? '#101828' : '#f6f8ff';
  ctx.font = `900 ${vertical ? 54 : 42}px Arial, sans-serif`;
  wrapCanvasText(ctx, team.nameCn || team.name || teamCode, left, top + (vertical ? 220 : 174), w * 0.76, vertical ? 62 : 50, 2);
  ctx.fillStyle = darkText ? '#273244' : '#ffffff';
  ctx.font = `800 ${vertical ? 42 : 32}px Arial, sans-serif`;
  wrapCanvasText(ctx, slogan, left, top + (vertical ? 330 : 250), w * 0.76, vertical ? 58 : 42, 3);
  ctx.fillStyle = colors[2];
  ctx.fillRect(left, h * 0.9, w * 0.28, 10);
  ctx.fillStyle = darkText ? '#344054' : '#dbe6ff';
  ctx.font = `700 ${vertical ? 26 : 20}px Arial, sans-serif`;
  ctx.fillText(`${posterTemplateLabel(template)} · 10,000 次模拟 · World Cup Stand`, left, h * 0.95);
  ctx.textAlign = 'right';
  ctx.fillText(photo ? '真人主视觉' : '为热爱生成', w * 0.89, h * 0.95);
}
function bindPosterControls() {
  const teamSelect = document.getElementById('poster-team');
  const slogan = document.getElementById('poster-slogan');
  const download = document.getElementById('poster-download');
  const syncDefaultSlogan = () => {
    if (!teamSelect || !slogan) return;
    slogan.value = posterDefaultText(teamSelect.value);
    slogan.dataset.auto = 'true';
  };

  teamSelect?.addEventListener('change', () => {
    syncDefaultSlogan();
    drawPoster();
  });
  ['poster-orientation', 'poster-template'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', drawPoster);
    document.getElementById(id)?.addEventListener('change', drawPoster);
  });
  slogan?.addEventListener('input', () => {
    slogan.dataset.auto = 'false';
    drawPoster();
  });
  slogan?.addEventListener('change', drawPoster);
  download?.addEventListener('click', async () => {
    await drawPoster();
    const canvas = document.getElementById('poster-canvas');
    const link = document.createElement('a');
    link.download = `worldcup-${document.getElementById('poster-team')?.value || 'team'}-poster.png`;
    try {
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      setPosterStatus('浏览器阻止了跨域图片保存，请切换图形模板或截图保存。');
    }
  });
  drawPoster();
}

function renderMatches() {
  const teams = posterTeams();
  const currentChampion = currentTop.championTeamId || 'ARG';
  $('view-matches').innerHTML = `
    <section class="panel poster-studio">
      <div class="section-head"><div><h2>一键生成世界杯助威海报</h2><p>选择支持球队，编辑助威文案，生成适合朋友圈、小红书分享的竖版或横版海报。</p></div><button id="poster-download" class="primary-action">保存 PNG</button></div>
      <div class="poster-studio-grid">
        <div class="poster-controls">
          <label>支持球队<select id="poster-team">${teams.map((team) => {
            const id = team.fifaCode || team.id;
            return `<option value="${esc(id)}" ${id === currentChampion ? 'selected' : ''}>${esc(team.nameCn || team.name)} (${esc(id)})</option>`;
          }).join('')}</select></label>
          <label>海报比例<select id="poster-orientation"><option value="vertical">竖版 3:4｜朋友圈 / 小红书</option><option value="horizontal">横版 16:9｜横屏展示</option></select></label>
          <label>视觉模板<select id="poster-template"><option value="cinematic">冠军大片</option><option value="magazine">小红书封面</option><option value="minimal">朋友圈简洁版</option></select></label>
          <label>海报文案<textarea id="poster-slogan" data-auto="true" maxlength="60">${esc(posterDefaultText(currentChampion))}</textarea></label>
          <div class="poster-module-note">
            <strong>模块划分</strong>
            <p>前端：选队、编辑、Canvas 生成、下载保存。</p>
            <p id="poster-status">真人主视觉加载中...</p><p>资产层：只使用人工确认的足球真人图，避免随机图片误匹配；未确认球队显示视觉兜底。</p>
          </div>
        </div>
        <div class="poster-preview-wrap">
          <canvas id="poster-canvas" aria-label="世界杯助威海报预览"></canvas>
        </div>
      </div>
    </section>
  `;
  bindPosterControls();
}
function teamAnalysisById(teamId) {
  return (teamAnalysis || []).find((team) => team.teamId === teamId) || {};
}

function championProbability(teamId) {
  const rows = prediction.roundReachProbabilities || fullPrediction.roundReachProbabilities || [];
  const row = rows.find((item) => item.teamId === teamId);
  return Number(row?.champion || 0);
}

function percentMetric(value) {
  const raw = Number(value || 0);
  return raw > 1 ? raw : raw * 100;
}

function shortControversyTitle(item) {
  if (item.shortTitle) return item.shortTitle;
  const name = item.teamId ? teamNameOnly(item.teamId) : '';
  if (item.badge === '被低估') return `${name}被低估`;
  if (item.badge === '翻车风险') return `${name}翻车风险`;
  if (item.badge === '黑马警报') return `${name}黑马警报`;
  return String(item.title || '').replace(/\s*\([A-Z]{3}\)/g, '');
}

function compactText(value) {
  return String(value || '').replace(/\s*\([A-Z]{3}\)/g, '');
}

function controversyTeamCard(item) {
  const metrics = item.metrics || [];
  return `
    <article class="controversy-card ${esc(item.tone || '')}">
      <div class="controversy-topline"><span>${esc(item.badge)}</span><b>${esc(item.scoreLabel)}</b></div>
      <div class="controversy-title-row"><strong>${esc(shortControversyTitle(item))}</strong><em>#${Math.round(Number(item.score || 0))}</em></div>
      <div class="controversy-metrics">
        ${metrics.map((metric) => `<div><span>${esc(compactText(metric.label))}</span><strong>${esc(compactText(metric.value))}</strong></div>`).join('')}
      </div>
      <p>${esc(compactText(item.reason))}</p>
      <blockquote>${esc(compactText(item.quote))}</blockquote>
      <div class="controversy-proof"><span>怎么算出来的</span><p>${esc(compactText(item.proof))}</p></div>
      <button class="poster-jump" data-team="${esc(item.teamId || currentTop.championTeamId || 'ARG')}" data-slogan="${esc(item.quote)}">生成吐槽海报</button>
    </article>
  `;
}

function pickLine(lines, seed = 0) {
  return lines[Math.abs(seed) % lines.length];
}

function buildControversyLists() {
  const roundRows = (prediction.roundReachProbabilities || fullPrediction.roundReachProbabilities || []).slice();
  const analysisRows = (teamAnalysis || []).slice();
  const championRank = new Map(roundRows.slice().sort((a, b) => Number(b.champion || 0) - Number(a.champion || 0)).map((row, index) => [row.teamId, index + 1]));
  const powerRank = new Map(analysisRows.slice().sort((a, b) => Number(b.powerScore || 0) - Number(a.powerScore || 0)).map((row, index) => [row.teamId, index + 1]));

  const contenderIds = new Set(roundRows.map((row) => row.teamId));
  const underratedPool = analysisRows
    .filter((row) => contenderIds.has(row.teamId))
    .map((row) => {
      const cRank = championRank.get(row.teamId) || roundRows.length + 1;
      const pRank = powerRank.get(row.teamId) || analysisRows.length + 1;
      const gap = cRank - pRank;
      const impliedGap = Math.max(0, Number(row.powerScore || 0) / 100 - championProbability(row.teamId));
      return { row, cRank, pRank, gap, impliedGap };
    })
    .filter((item) => item.gap > 0 || item.impliedGap > 0.18)
    .sort((a, b) => (b.gap - a.gap) || (b.impliedGap - a.impliedGap) || Number(b.row.powerScore || 0) - Number(a.row.powerScore || 0));
  const fallbackUnderrated = analysisRows
    .filter((row) => !contenderIds.has(row.teamId))
    .sort((a, b) => Number(b.powerScore || 0) - Number(a.powerScore || 0))
    .slice(0, 5)
    .map((row) => {
      const pRank = powerRank.get(row.teamId) || analysisRows.length + 1;
      const cRank = championRank.get(row.teamId) || roundRows.length + 1;
      return { row, cRank, pRank, gap: Math.max(1, cRank - pRank), impliedGap: Number(row.powerScore || 0) / 100 };
    });
  const underrated = [...underratedPool, ...fallbackUnderrated]
    .slice(0, 5)
    .map(({ row, gap, cRank, pRank, impliedGap }, index) => {
      const quote = pickLine([
        `${teamLabel(row.teamId)}这不是冷门，这是被低估。`,
        `${teamLabel(row.teamId)}要是杀出来，今天这榜单就封神。`,
        `别只看概率，${teamLabel(row.teamId)}的底子比热度硬。`,
        `${teamLabel(row.teamId)}属于那种赛前没人吵，赛后全来补票的队。`,
      ], index + gap);
      return {
        teamId: row.teamId,
        title: `${teamLabel(row.teamId)}：实力排名跑在概率前面`,
        shortTitle: `${teamNameOnly(row.teamId)}被低估`,
        badge: '被低估',
        tone: 'cool',
        score: Math.min(100, Math.max(gap * 14, impliedGap * 100)),
        scoreLabel: gap > 0 ? `排名差 ${gap} 位` : `潜力差 ${pct(impliedGap)}`,
        metrics: [
          { label: '实力排名', value: `第 ${pRank}` },
          { label: '夺冠排名', value: `第 ${cRank}` },
          { label: '冠军概率', value: pct(championProbability(row.teamId)) },
        ],
        reason: `它的综合实力排名明显高于夺冠概率排名，说明赛程路径或当前热度压低了它。`,
        quote,
        proof: `按 PowerScore 排第 ${pRank}，按冠军概率排第 ${cRank}，两者相差 ${gap} 位；PowerScore=${num(row.powerScore, 1)}。`,
      };
    });

  const flopRisk = roundRows
    .map((row) => {
      const a = teamAnalysisById(row.teamId);
      const finalProb = Number(row.final || 0);
      const championProb = Number(row.champion || 0);
      const drop = Math.max(0, finalProb - championProb);
      return { row, a, finalProb, championProb, drop };
    })
    .filter((item) => item.finalProb > 0.18 || item.championProb > 0.025)
    .sort((a, b) => b.drop - a.drop)
    .slice(0, 5)
    .map(({ row, a, finalProb, championProb, drop }, index) => {
      const quote = pickLine([
        `${teamLabel(row.teamId)}最怕的不是打不过，是一路打到最后一步掉线。`,
        `${teamLabel(row.teamId)}球迷先稳住，这条路上有坑。`,
        `${teamLabel(row.teamId)}看着很强，但冠军那一下没那么轻松。`,
        `${teamLabel(row.teamId)}这签表像连续加班，越往后越费血条。`,
      ], index + Math.round(drop * 100));
      return {
        teamId: row.teamId,
        title: `${teamLabel(row.teamId)}：进决赛容易，夺冠没那么稳`,
        shortTitle: `${teamNameOnly(row.teamId)}翻车风险`,
        badge: '翻车风险',
        tone: 'danger',
        score: Math.min(100, drop * 160),
        scoreLabel: `概率落差 ${pct(drop)}`,
        metrics: [
          { label: '进决赛', value: pct(finalProb) },
          { label: '夺冠', value: pct(championProb) },
          { label: '爆冷风险', value: `${num(percentMetric(a.upsetRisk), 1)}%` },
        ],
        reason: `它能走很远，但从“进决赛”到“真正捧杯”之间有明显概率折损。`,
        quote,
        proof: `final=${pct(finalProb)}，champion=${pct(championProb)}，落差=${pct(drop)}；路径压力来自半决赛/决赛对手强度。`,
      };
    });

  const darkHorses = analysisRows
    .filter((row) => championProbability(row.teamId) < 0.12)
    .sort((a, b) => Number(b.darkHorseIndex || 0) - Number(a.darkHorseIndex || 0))
    .slice(0, 5)
    .map((row, index) => {
      const quote = pickLine([
        `${teamLabel(row.teamId)}这队不一定夺冠，但很适合制造麻烦。`,
        `${teamLabel(row.teamId)}不是热门，所以反而危险。`,
        `${teamLabel(row.teamId)}如果先进一个，剧情可能就变味了。`,
        `${teamLabel(row.teamId)}像那种没人防备、突然上桌吃饭的队。`,
      ], index + Math.round(row.darkHorseIndex || 0));
      return {
        teamId: row.teamId,
        title: `${teamLabel(row.teamId)}：黑马信号很清楚`,
        shortTitle: `${teamNameOnly(row.teamId)}黑马警报`,
        badge: '黑马警报',
        tone: 'green',
        score: Math.min(100, Number(row.darkHorseIndex || 0)),
        scoreLabel: `黑马指数 ${num(row.darkHorseIndex, 1)}`,
        metrics: [
          { label: '黑马指数', value: num(row.darkHorseIndex, 1) },
          { label: '状态动量', value: num(row.momentumIndex, 1) },
          { label: '冠军概率', value: pct(championProbability(row.teamId)) },
        ],
        reason: `冠军概率不算顶流，但状态动量和黑马指数比较突出，适合成为爆点球队。`,
        quote,
        proof: `DarkHorse=${num(row.darkHorseIndex, 1)}，Momentum=${num(row.momentumIndex, 1)}，Form=${num(row.formIndex, 1)}，冠军概率=${pct(championProbability(row.teamId))}。`,
      };
    });

  const matchUpsets = (prediction.remainingKnownMatches || [])
    .slice()
    .sort((a, b) => {
      const aDiff = Math.abs(Number(a.probabilities?.homeAdvance || a.probabilities?.homeWin || 0) - Number(a.probabilities?.awayAdvance || a.probabilities?.awayWin || 0));
      const bDiff = Math.abs(Number(b.probabilities?.homeAdvance || b.probabilities?.homeWin || 0) - Number(b.probabilities?.awayAdvance || b.probabilities?.awayWin || 0));
      return aDiff - bDiff;
    })
    .slice(0, 5)
    .map((match, index) => {
      const home = match.homeTeamId;
      const away = match.awayTeamId;
      const winner = match.predictedWinnerTeamId;
      const loser = winner === home ? away : home;
      const homeAdvance = Number(match.probabilities?.homeAdvance || match.probabilities?.homeWin || 0);
      const awayAdvance = Number(match.probabilities?.awayAdvance || match.probabilities?.awayWin || 0);
      const diff = Math.abs(homeAdvance - awayAdvance);
      const close = 1 - diff;
      const quote = pickLine([
        `${teamLabel(loser)}要是掀桌，这场就是热搜标题。`,
        `这场不适合提前下结论，评论区肯定会吵。`,
        `${teamLabel(home)}和${teamLabel(away)}这组，谁先急谁危险。`,
        `爆冷不一定发生，但这场最有故事感。`,
      ], index + Math.round(close * 100));
      return {
        teamId: loser,
        title: `${teamLabel(home)} vs ${teamLabel(away)}`,
        badge: '爆冷比赛',
        tone: 'gold',
        score: Math.max(8, Math.min(100, close * 100)),
        scoreLabel: `胜率差 ${pct(diff)}`,
        metrics: [
          { label: teamLabel(home), value: pct(homeAdvance) },
          { label: teamLabel(away), value: pct(awayAdvance) },
          { label: '预测比分', value: `${match.mostLikelyScore?.home ?? '-'}-${match.mostLikelyScore?.away ?? '-'}` },
        ],
        reason: `两队晋级概率差距不大，这场没有碾压局信号。`,
        quote,
        proof: `${teamLabel(home)}晋级 ${pct(homeAdvance)}，${teamLabel(away)}晋级 ${pct(awayAdvance)}，胜率差 ${pct(diff)}，判断信心 ${pct(match.confidence)}。`,
      };
    });

  return { underrated, flopRisk, darkHorses, matchUpsets };
}

function renderInsights() {
  const lists = buildControversyLists();
  const tabs = [
    ['underrated', '被低估球队', lists.underrated],
    ['flopRisk', '翻车风险', lists.flopRisk],
    ['darkHorses', '黑马指数', lists.darkHorses],
    ['matchUpsets', '爆冷比赛', lists.matchUpsets],
  ];
  $('view-insights').innerHTML = `
    <section class="panel controversy-page">
      <div class="controversy-hero">
        <div>
          <span class="eyebrow">球迷热议角度</span>
          <h2>冠军争议榜</h2>
          <p>把预测结果翻成球迷更想讨论的内容：谁被低估、谁容易翻车、谁像黑马、哪场最可能出爆款剧情。</p>
        </div>
        <div class="controversy-count"><strong>6</strong><span>看台热议判断</span></div>
      </div>
      <div class="controversy-tabs" role="tablist">
        ${tabs.map(([key, label], index) => `<button class="controversy-tab ${index === 0 ? 'active' : ''}" data-controversy-tab="${key}">${label}</button>`).join('')}
      </div>
      ${tabs.map(([key, label, items], index) => `
        <div class="controversy-panel ${index === 0 ? 'active' : ''}" data-controversy-panel="${key}">
          <div class="controversy-panel-head"><h3>${label}</h3><p>悬浮卡片查看模型证据，点击按钮可直接生成社交海报。</p></div>
          <div class="controversy-grid">${items.map(controversyTeamCard).join('')}</div>
        </div>
      `).join('')}
    </section>
  `;
  bindControversyInteractions();
}

function bindControversyInteractions() {
  document.querySelectorAll('.controversy-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.controversy-tab').forEach((node) => node.classList.remove('active'));
      document.querySelectorAll('.controversy-panel').forEach((node) => node.classList.remove('active'));
      tab.classList.add('active');
      document.querySelector(`[data-controversy-panel="${tab.dataset.controversyTab}"]`)?.classList.add('active');
    });
  });
  document.querySelectorAll('.poster-jump').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelector('[data-view="matches"]')?.click();
      requestAnimationFrame(() => {
        const select = $('poster-team');
        const slogan = $('poster-slogan');
        if (select) select.value = button.dataset.team || select.value;
        if (slogan) {
          slogan.value = button.dataset.slogan || slogan.value;
          slogan.dataset.auto = 'false';
        }
        drawPoster();
      });
    });
  });
}
function fanTeamOptions() {
  const hotIds = (prediction.roundReachProbabilities || []).slice(0, 8).map((row) => row.teamId);
  const all = posterTeams().map((team) => team.teamId || team.fifaCode || team.id).filter(Boolean);
  return [...new Set([...hotIds, ...all])];
}

function fanTemplateText(teamId, mode) {
  const name = teamLabel(teamId).replace(` (${teamId})`, '');
  const templates = {
    rational: `${name}这届真有戏，先看路径再谈冠军。`,
    milk: `我先毒奶一句：${name}稳了，别问，问就是玄学。`,
    champion: `${name}冲到最后一秒，冠军必须有姓名。`,
    trash: `今晚谁拦${name}，谁就准备上热搜。`,
  };
  return templates[mode] || templates.champion;
}

function buildFanSeeds() {
  const ids = ['ARG', 'FRA', 'ESP', 'ENG', 'BRA', 'JPN'];
  return ids.map((teamId, index) => ({
    teamId,
    mode: ['champion', 'rational', 'trash', 'milk', 'champion', 'rational'][index],
    text: fanTemplateText(teamId, ['champion', 'rational', 'trash', 'milk', 'champion', 'rational'][index]),
    likes: [128, 96, 77, 64, 58, 41][index],
  }));
}

const FAN_PLAZA_STORAGE_KEY = 'worldcup-oracle-fan-plaza-v1';

function normalizeFanItem(item) {
  const teamId = String(item?.teamId || 'ARG').toUpperCase();
  return {
    teamId,
    mode: ['champion', 'rational', 'trash', 'milk'].includes(item?.mode) ? item.mode : 'champion',
    text: String(item?.text || fanTemplateText(teamId, 'champion')).slice(0, 70),
    likes: Math.max(0, Number(item?.likes || 0)),
  };
}

function loadFanItems() {
  try {
    const raw = window.localStorage?.getItem(FAN_PLAZA_STORAGE_KEY);
    if (!raw) return buildFanSeeds();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.length) return buildFanSeeds();
    return parsed.map(normalizeFanItem).slice(0, 60);
  } catch (error) {
    return buildFanSeeds();
  }
}

function saveFanItems(items) {
  try {
    window.localStorage?.setItem(FAN_PLAZA_STORAGE_KEY, JSON.stringify(items.map(normalizeFanItem).slice(0, 60)));
  } catch (error) {
    // Local persistence is a convenience layer; the plaza still works without it.
  }
}

function resetFanItems() {
  const seeds = buildFanSeeds();
  saveFanItems(seeds);
  return seeds;
}

function fanModeLabel(mode) {
  return ({ rational: '理性预测', milk: '毒奶一下', champion: '冠军宣言', trash: '赛前狠话' })[mode] || '球迷发言';
}

function fanTeamType(teamId) {
  const prob = championProbability(teamId);
  const analysis = teamAnalysisById(teamId);
  if (prob >= 0.2) return '夺冠热门';
  if (Number(analysis.darkHorseIndex || 0) >= 55) return '黑马阵营';
  if (Number(analysis.upsetRisk || 0) >= 18) return '高波动';
  return '气氛组';
}

function fanCard(item, index) {
  const prob = championProbability(item.teamId);
  return `
    <article class="fan-card" data-fan-index="${index}">
      <div class="fan-card-top"><span>${esc(fanModeLabel(item.mode))}</span><b>${esc(fanTeamType(item.teamId))}</b></div>
      <div class="fan-team-line"><strong>${esc(teamLabel(item.teamId))}</strong><em>${pct(prob)}</em></div>
      <p>${esc(item.text)}</p>
      <div class="fan-card-actions">
        <button class="fan-like" data-fan-like="${index}">点赞 <span>${Number(item.likes || 0)}</span></button>
      </div>
    </article>
  `;
}

function renderFanWall(items) {
  const wall = $('fan-wall');
  if (!wall) return;
  wall.innerHTML = items.map(fanCard).join('');
  bindFanCardActions(items);
}

function bindFanCardActions(items) {
  document.querySelectorAll('.fan-like').forEach((button) => {
    button.addEventListener('click', () => {
      const index = Number(button.dataset.fanLike || 0);
      items[index].likes = Number(items[index].likes || 0) + 1;
      saveFanItems(items);
      renderFanWall(items);
    });
  });

}

function renderFanVoiceChart(items) {
  const counts = new Map();
  items.forEach((item) => counts.set(item.teamId, (counts.get(item.teamId) || 0) + 1));
  const total = Math.max(items.length, 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([teamId, count]) => `
    <div class="fan-voice-row">
      <span>${esc(teamLabel(teamId))}</span>
      <i><em style="width:${(count / total) * 100}%"></em></i>
      <b>${num(count / total * 100, 0)}%</b>
    </div>
  `).join('');
}

function renderData() {
  const fanItems = loadFanItems();
  const teamIds = fanTeamOptions();
  const championId = currentTop.championTeamId || 'ARG';
  $('view-data').innerHTML = `
    <section class="panel fan-plaza-page">
      <div class="fan-plaza-hero">
        <div>
          <span class="eyebrow">球迷看台</span>
          <h2>球迷广场</h2>
          <p>选一支队，写一句狠话、毒奶或冠军宣言，发到广场，看看哪家球迷最会整活。</p>
        </div>
        <div class="fan-noise-card"><strong>${teamIds.length}</strong><span>可选球队</span></div>
      </div>
      <div class="fan-plaza-grid">
        <aside class="fan-composer">
          <label>支持球队<select id="fan-team">${teamIds.map((teamId) => `<option value="${esc(teamId)}" ${teamId === championId ? 'selected' : ''}>${esc(teamLabel(teamId))}</option>`).join('')}</select></label>
          <label>发言风格<select id="fan-mode"><option value="champion">冠军宣言</option><option value="rational">理性预测</option><option value="milk">毒奶一下</option><option value="trash">赛前狠话</option></select></label>
          <label>球迷文案<textarea id="fan-text" maxlength="70">${esc(fanTemplateText(championId, 'champion'))}</textarea></label>
          <div class="fan-composer-actions"><button id="fan-random" class="ghost-pill">随机一句</button><button id="fan-submit" class="primary-action">发到广场</button></div>
          <div class="fan-voice-box"><h3>球迷声量榜</h3>${renderFanVoiceChart(fanItems)}</div>
        </aside>
        <div class="fan-wall-wrap">
          <div class="fan-wall-head"><h3>实时球迷墙</h3><button id="fan-clear" class="ghost-pill">重置广场</button></div>
          <div id="fan-wall" class="fan-wall"></div>
        </div>
      </div>
    </section>
  `;
  const state = { items: fanItems };
  renderFanWall(state.items);
  bindFanPlaza(state);
}

function bindFanPlaza(state) {
  const team = $('fan-team');
  const mode = $('fan-mode');
  const text = $('fan-text');
  const syncText = () => { if (text) text.value = fanTemplateText(team?.value || 'ARG', mode?.value || 'champion'); };
  team?.addEventListener('change', syncText);
  mode?.addEventListener('change', syncText);
  $('fan-random')?.addEventListener('click', () => {
    const modes = ['rational', 'milk', 'champion', 'trash'];
    const nextMode = modes[Math.floor(Math.random() * modes.length)];
    if (mode) mode.value = nextMode;
    syncText();
  });
  $('fan-submit')?.addEventListener('click', () => {
    const item = { teamId: team?.value || 'ARG', mode: mode?.value || 'champion', text: text?.value || fanTemplateText(team?.value || 'ARG', mode?.value || 'champion'), likes: 0 };
    state.items.unshift(item);
    saveFanItems(state.items);
    renderFanWall(state.items);
    const box = document.querySelector('.fan-voice-box');
    if (box) box.innerHTML = `<h3>球迷声量榜</h3>${renderFanVoiceChart(state.items)}`;
  });
  $('fan-clear')?.addEventListener('click', () => {
    state.items = resetFanItems();
    renderFanWall(state.items);
    const box = document.querySelector('.fan-voice-box');
    if (box) box.innerHTML = `<h3>球迷声量榜</h3>${renderFanVoiceChart(state.items)}`;
  });
}
function bindNav() {
  document.querySelectorAll('.nav-item').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.nav-item').forEach((node) => node.classList.remove('active'));
      document.querySelectorAll('.view').forEach((node) => node.classList.remove('active'));
      button.classList.add('active');
      $(`view-${button.dataset.view}`)?.classList.add('active');
    });
  });
}

function init() {
  $('fresh-pill').textContent = prediction.metadata?.dataFreshForPrediction ? '数据已更新' : '需要刷新';
  renderHome();
  renderReport();
  renderRoad();
  renderKnockout();
  renderGroups();
  renderMatches();
  renderInsights();
  renderData();
  bindNav();
}

init();

















































