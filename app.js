(function () {
  const STAGES = window.TOEIC_STAGES || [];
  const LETTERS = ['A', 'B', 'C', 'D'];
  const ROUND_SIZE = 10;
  const PASS_SCORE = 8;
  const STORAGE_KEY = 'toeic_grammar_mobile_v2';

  // Build quick lookup map by question ID
  const QUESTION_MAP = new Map();
  STAGES.forEach((stage, sIdx) => {
    stage.questions.forEach((q) => {
      QUESTION_MAP.set(q.id, { ...q, stageId: stage.id, stageIdx: sIdx, stageName: stage.shortName });
    });
  });

  // Persistent State
  let state = loadState();

  function loadState() {
    const defaults = {
      currentStageIdx: 0,
      clearedStages: [],
      bestScores: {},
      masteredIds: [],
      mistakes: {}, // { [qid]: { id, stageId, wrongCount, lastWrong, updatedAt } }
      autoRemoveMistake: true,
      darkMode: window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return { ...defaults, ...parsed, mistakes: parsed.mistakes || {} };
    } catch (e) {
      return defaults;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota errors in private mode
    }
  }

  // Runtime Session State
  let activeTab = 'practice';
  let isMistakeMode = false;
  let mistakeFilter = 'all';
  let roundQuestions = []; // Each item: { ...q, shuffledOptions: [...], correctShuffledIdx: number }
  let currentQIdx = 0;
  let score = 0;
  let answered = false;
  let confettiFrame = null;
  let toastTimer = null;

  // DOM Elements
  const els = {
    appMain: document.getElementById('app-main'),
    headerTitle: document.getElementById('header-title'),
    themeBtn: document.getElementById('theme-btn'),
    shareBtn: document.getElementById('share-btn'),
    tabPractice: document.getElementById('tab-practice'),
    tabStages: document.getElementById('tab-stages'),
    tabMistakes: document.getElementById('tab-mistakes'),
    quizContainer: document.getElementById('quiz-container'),
    resultContainer: document.getElementById('result-container'),
    modePill: document.getElementById('mode-pill'),
    scoreInline: document.getElementById('score-inline'),
    progressFill: document.getElementById('progress-fill'),
    progressNum: document.getElementById('progress-num'),
    grammarTip: document.getElementById('grammar-tip'),
    questionCard: document.getElementById('question-card'),
    optionsList: document.getElementById('options-list'),
    expCard: document.getElementById('exp-card'),
    expStatus: document.getElementById('exp-status'),
    expNotebookTag: document.getElementById('exp-notebook-tag'),
    expDetail: document.getElementById('exp-detail'),
    expTrans: document.getElementById('exp-trans'),
    nextDock: document.getElementById('next-dock'),
    nextBtn: document.getElementById('next-btn'),
    resultIcon: document.getElementById('result-icon'),
    resultTitle: document.getElementById('result-title'),
    resultDesc: document.getElementById('result-desc'),
    statScore: document.getElementById('stat-score'),
    statTarget: document.getElementById('stat-target'),
    statTargetLbl: document.getElementById('stat-target-lbl'),
    statMastered: document.getElementById('stat-mastered'),
    statMasteredLbl: document.getElementById('stat-mastered-lbl'),
    resultPrimaryBtn: document.getElementById('result-primary-btn'),
    resultSecondaryBtn: document.getElementById('result-secondary-btn'),
    overallSummary: document.getElementById('overall-summary'),
    overallMastered: document.getElementById('overall-mastered'),
    stagesList: document.getElementById('stages-list'),
    mistakeSubtitle: document.getElementById('mistake-subtitle'),
    autoRemoveToggle: document.getElementById('auto-remove-toggle'),
    practiceMistakesBtn: document.getElementById('practice-mistakes-btn'),
    clearMistakesBtn: document.getElementById('clear-mistakes-btn'),
    mistakeFilters: document.getElementById('mistake-filters'),
    mistakesList: document.getElementById('mistakes-list'),
    mistakeBadge: document.getElementById('mistake-badge'),
    confettiCanvas: document.getElementById('confetti-canvas'),
    toast: document.getElementById('toast'),
    navItems: document.querySelectorAll('.nav-item')
  };

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function prepareQuestion(q) {
    const indexedOpts = q.options.map((text, idx) => ({ text, isCorrect: idx === q.answer }));
    const mixed = shuffle(indexedOpts);
    return {
      ...q,
      shuffledOptions: mixed.map((o) => o.text),
      correctShuffledIdx: mixed.findIndex((o) => o.isCorrect)
    };
  }

  function applyTheme() {
    document.documentElement.classList.toggle('dark', !!state.darkMode);
    els.themeBtn.textContent = state.darkMode ? '☀️' : '🌙';
  }

  function showToast(msg) {
    if (toastTimer) clearTimeout(toastTimer);
    els.toast.textContent = msg;
    els.toast.classList.remove('hidden');
    toastTimer = setTimeout(() => {
      els.toast.classList.add('hidden');
    }, 2400);
  }

  function updateMistakeBadge() {
    const count = Object.keys(state.mistakes).length;
    if (count > 0) {
      els.mistakeBadge.textContent = count > 99 ? '99+' : String(count);
      els.mistakeBadge.classList.remove('hidden');
    } else {
      els.mistakeBadge.classList.add('hidden');
    }
  }

  // Switch Bottom Tabs
  function switchTab(tabName) {
    activeTab = tabName;
    stopConfetti();

    els.navItems.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });

    els.tabPractice.classList.toggle('hidden', tabName !== 'practice');
    els.tabStages.classList.toggle('hidden', tabName !== 'stages');
    els.tabMistakes.classList.toggle('hidden', tabName !== 'mistakes');

    if (tabName === 'practice') {
      els.headerTitle.textContent = isMistakeMode
        ? '错题专练模式'
        : `第 ${state.currentStageIdx + 1} 关 · ${STAGES[state.currentStageIdx].shortName}`;
      const onQuiz = !els.quizContainer.classList.contains('hidden');
      els.nextDock.classList.toggle('hidden', !(onQuiz && answered));
    } else {
      els.nextDock.classList.add('hidden');
      if (tabName === 'stages') {
        els.headerTitle.textContent = '10 大托业语法关卡';
        renderStagesTab();
      } else if (tabName === 'mistakes') {
        els.headerTitle.textContent = '智能错题本';
        renderMistakesTab();
      }
    }
    els.appMain.scrollTop = 0;
  }

  // Start a normal 10-question Grammar Stage Round
  function startStageRound(stageIdx) {
    stopConfetti();
    isMistakeMode = false;
    state.currentStageIdx = stageIdx;
    saveState();

    const stage = STAGES[stageIdx];
    const masteredSet = new Set(state.masteredIds);

    // Prioritize unmastered questions so learners cover all 20 questions smoothly
    const unmastered = shuffle(stage.questions.filter((q) => !masteredSet.has(q.id)));
    const mastered = shuffle(stage.questions.filter((q) => masteredSet.has(q.id)));
    const picked = unmastered.concat(mastered).slice(0, ROUND_SIZE);

    roundQuestions = picked.map(prepareQuestion);
    currentQIdx = 0;
    score = 0;
    answered = false;

    els.resultContainer.classList.add('hidden');
    els.quizContainer.classList.remove('hidden');
    switchTab('practice');
    renderQuestion();
  }

  // Start a Mistake Notebook Review Round (up to 10 mistakes)
  function startMistakeRound() {
    const entries = getFilteredMistakeEntries();
    if (entries.length === 0) {
      showToast('当前分类没有错题哦！');
      return;
    }

    stopConfetti();
    isMistakeMode = true;

    // Sort by wrongCount descending, then pick up to 10
    const sorted = entries
      .slice()
      .sort((a, b) => b.wrongCount - a.wrongCount || b.updatedAt - a.updatedAt)
      .slice(0, ROUND_SIZE);

    roundQuestions = sorted
      .map((entry) => QUESTION_MAP.get(entry.id))
      .filter(Boolean)
      .map(prepareQuestion);

    currentQIdx = 0;
    score = 0;
    answered = false;

    els.resultContainer.classList.add('hidden');
    els.quizContainer.classList.remove('hidden');
    switchTab('practice');
    renderQuestion();
  }

  function renderQuestion() {
    answered = false;
    els.nextDock.classList.add('hidden');
    els.expCard.classList.add('hidden');

    const total = roundQuestions.length;
    const item = roundQuestions[currentQIdx];

    if (isMistakeMode) {
      const qMeta = QUESTION_MAP.get(item.id);
      els.modePill.className = 'mode-pill mistake-mode';
      els.modePill.textContent = `⚡ 错题专练 · ${qMeta ? qMeta.stageName : ''}`;
      els.scoreInline.innerHTML = `已攻克 <strong>${score}</strong> / ${total}`;
      const stageObj = qMeta ? STAGES[qMeta.stageIdx] : null;
      els.grammarTip.textContent = stageObj ? `💡 ${stageObj.desc}` : '';
    } else {
      const stage = STAGES[state.currentStageIdx];
      els.modePill.className = 'mode-pill';
      els.modePill.textContent = `关卡 ${stage.num}/10 · ${stage.shortName}`;
      els.scoreInline.innerHTML = `答对 <strong>${score}</strong> · ${PASS_SCORE}题合格`;
      els.grammarTip.textContent = `💡 ${stage.desc}`;
    }

    els.progressNum.textContent = `${currentQIdx + 1} / ${total}`;
    els.progressFill.style.width = `${((currentQIdx + 1) / total) * 100}%`;

    els.questionCard.innerHTML = `${currentQIdx + 1}. ` + item.q.replace(
      '_______',
      '<span class="blank-slot" id="blank-slot">_______</span>'
    );

    els.optionsList.innerHTML = '';
    item.shuffledOptions.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'opt-btn';
      btn.innerHTML = `
        <span class="opt-letter">${LETTERS[idx]}</span>
        <span>${optText}</span>
      `;
      btn.addEventListener('click', () => handleSelectOption(idx));
      els.optionsList.appendChild(btn);
    });

    els.nextBtn.textContent = currentQIdx === total - 1 ? '查看本轮成绩 →' : '下一题 →';
    els.appMain.scrollTop = 0;
  }

  function handleSelectOption(chosenIdx) {
    if (answered) return;
    answered = true;

    const item = roundQuestions[currentQIdx];
    const isCorrect = chosenIdx === item.correctShuffledIdx;
    const correctWord = item.shuffledOptions[item.correctShuffledIdx];
    const chosenWord = item.shuffledOptions[chosenIdx];

    if (isCorrect) {
      score++;
      if (!state.masteredIds.includes(item.id)) {
        state.masteredIds.push(item.id);
      }
      if (isMistakeMode && state.autoRemoveMistake && state.mistakes[item.id]) {
        delete state.mistakes[item.id];
        els.expNotebookTag.textContent = '✓ 已移出错题本';
        els.expNotebookTag.className = 'exp-tag mastered';
        els.expNotebookTag.classList.remove('hidden');
      } else {
        els.expNotebookTag.classList.add('hidden');
      }
    } else {
      const prev = state.mistakes[item.id];
      state.mistakes[item.id] = {
        id: item.id,
        stageId: item.stageId || STAGES[state.currentStageIdx].id,
        wrongCount: prev ? prev.wrongCount + 1 : 1,
        lastWrong: chosenWord,
        updatedAt: Date.now()
      };
      els.expNotebookTag.textContent = '已加入错题本';
      els.expNotebookTag.className = 'exp-tag';
      els.expNotebookTag.classList.remove('hidden');
    }

    saveState();
    updateMistakeBadge();

    // Update top score readout
    if (isMistakeMode) {
      els.scoreInline.innerHTML = `已攻克 <strong>${score}</strong> / ${roundQuestions.length}`;
    } else {
      els.scoreInline.innerHTML = `答对 <strong>${score}</strong> · ${PASS_SCORE}题合格`;
    }

    // Fill blank with right answer
    const blankSlot = document.getElementById('blank-slot');
    if (blankSlot) {
      blankSlot.textContent = correctWord;
      blankSlot.style.borderColor = 'var(--success)';
      blankSlot.style.color = 'var(--success)';
    }

    // Highlight option buttons
    const buttons = els.optionsList.querySelectorAll('.opt-btn');
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === item.correctShuffledIdx) {
        btn.classList.add('correct');
        btn.querySelector('.opt-letter').textContent = '✓';
      } else if (idx === chosenIdx && !isCorrect) {
        btn.classList.add('wrong');
        btn.querySelector('.opt-letter').textContent = '✕';
      } else {
        btn.classList.add('dimmed');
      }
    });

    els.expStatus.textContent = isCorrect
      ? '✓ 回答正确！'
      : `✕ 答错了 · 正确项：(${LETTERS[item.correctShuffledIdx]}) ${correctWord}`;
    els.expStatus.style.color = isCorrect ? 'var(--success)' : 'var(--error)';
    els.expDetail.textContent = `语法解析：${item.exp}`;
    els.expTrans.textContent = `商务译文：${item.trans}`;

    els.expCard.classList.remove('hidden');
    els.nextDock.classList.remove('hidden');

    // Gently scroll explanation into view on compact mobile screens
    setTimeout(() => {
      els.expCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  }

  function handleNextQuestion() {
    if (!answered) return;
    if (currentQIdx < roundQuestions.length - 1) {
      currentQIdx++;
      renderQuestion();
    } else {
      showRoundResult();
    }
  }

  function showRoundResult() {
    els.nextDock.classList.add('hidden');
    els.quizContainer.classList.add('hidden');
    els.resultContainer.classList.remove('hidden');
    els.appMain.scrollTop = 0;

    const total = roundQuestions.length;

    if (isMistakeMode) {
      const remainingMistakes = Object.keys(state.mistakes).length;
      const target = Math.ceil(total * 0.8);
      const passed = score >= target;

      els.statScore.textContent = `${score} / ${total}`;
      els.statScore.style.color = passed ? 'var(--success)' : 'var(--warning)';
      els.statTarget.textContent = `${Math.round((score / total) * 100)}%`;
      els.statTargetLbl.textContent = '专练正确率';
      els.statMastered.textContent = `${remainingMistakes} 题`;
      els.statMasteredLbl.textContent = '错题本剩余';

      if (passed) {
        launchConfetti();
        els.resultIcon.textContent = remainingMistakes === 0 ? '🏆' : '🎉';
        els.resultIcon.className = 'trophy-icon bounce';
        els.resultTitle.textContent = remainingMistakes === 0 ? '错题全部清零！太强了！' : `错题专练大捷！答对 ${score}/${total}`;
        els.resultDesc.textContent = remainingMistakes === 0
          ? '你已消灭所有错题！快回到语法关卡继续冲刺新考点吧。'
          : `错题本还剩 ${remainingMistakes} 道题，乘胜追击彻底拿下它们！`;
      } else {
        els.resultIcon.textContent = '📖';
        els.resultIcon.className = 'trophy-icon';
        els.resultTitle.textContent = `完成错题复习 · 答对 ${score}/${total}`;
        els.resultDesc.textContent = '部分顽固错题还需巩固，建议先看一遍错题本解析再战！';
      }

      if (remainingMistakes > 0) {
        els.resultPrimaryBtn.textContent = `继续消灭剩余错题 (${remainingMistakes}) →`;
        els.resultPrimaryBtn.onclick = () => startMistakeRound();
      } else {
        els.resultPrimaryBtn.textContent = '返回语法闯关练习 →';
        els.resultPrimaryBtn.onclick = () => startStageRound(state.currentStageIdx);
      }

      els.resultSecondaryBtn.textContent = '查看错题本列表';
      els.resultSecondaryBtn.onclick = () => switchTab('mistakes');
      return;
    }

    // Normal Stage Mode (10 Questions, 8 to Pass)
    const stage = STAGES[state.currentStageIdx];
    const passed = score >= PASS_SCORE;

    const prevBest = state.bestScores[stage.id] || 0;
    if (score > prevBest) state.bestScores[stage.id] = score;
    if (passed && !state.clearedStages.includes(stage.id)) {
      state.clearedStages.push(stage.id);
    }
    saveState();

    const masteredSet = new Set(state.masteredIds);
    const stageMasteredCount = stage.questions.filter((q) => masteredSet.has(q.id)).length;
    const unmasteredLeft = stage.questions.length - stageMasteredCount;

    els.statScore.textContent = `${score} / ${total}`;
    els.statScore.style.color = passed ? 'var(--success)' : 'var(--error)';
    els.statTarget.textContent = `${PASS_SCORE} / ${total}`;
    els.statTargetLbl.textContent = '合格线';
    els.statMastered.textContent = `${stageMasteredCount} / ${stage.questions.length}`;
    els.statMasteredLbl.textContent = '本关题库已攻克';

    if (passed) {
      launchConfetti();
      const allCleared = state.clearedStages.length === STAGES.length;
      const hasNextStage = state.currentStageIdx < STAGES.length - 1;

      els.resultIcon.textContent = allCleared ? '👑' : score === 10 ? '🏆' : '🎉';
      els.resultIcon.className = 'trophy-icon bounce';

      if (allCleared && !hasNextStage) {
        els.resultTitle.textContent = `全 10 关大满贯合格！(${score}/10)`;
        els.resultDesc.textContent = '恭喜通关全部 10 大托业核心语法点！你还可以刷满 200 题或清零错题本。';
      } else {
        els.resultTitle.textContent = `恭喜合格！答对 ${score} / 10 题`;
        els.resultDesc.textContent = `你已顺利通过「${stage.shortName}」考核，解锁下一语法点！`;
      }

      const nextIdx = (state.currentStageIdx + 1) % STAGES.length;
      els.resultPrimaryBtn.textContent = hasNextStage
        ? `进入下一个语法点：${STAGES[nextIdx].shortName} →`
        : '回到第 1 关继续刷题 →';
      els.resultPrimaryBtn.onclick = () => startStageRound(nextIdx);

      els.resultSecondaryBtn.textContent = unmasteredLeft > 0
        ? `继续刷本关剩余新题 (还有 ${unmasteredLeft} 题)`
        : '再随机刷一轮本关';
      els.resultSecondaryBtn.onclick = () => startStageRound(state.currentStageIdx);
    } else {
      els.resultIcon.textContent = '💪';
      els.resultIcon.className = 'trophy-icon';
      els.resultTitle.textContent = `答对 ${score} / 10 题 · 差 ${PASS_SCORE - score} 题合格`;
      els.resultDesc.textContent = '本轮错题已自动收入「错题本」，复盘后再抽 10 题挑战吧！';

      els.resultPrimaryBtn.textContent = '换一批题重新挑战本关 ↻';
      els.resultPrimaryBtn.onclick = () => startStageRound(state.currentStageIdx);

      const mistakeCount = Object.keys(state.mistakes).length;
      els.resultSecondaryBtn.textContent = mistakeCount > 0
        ? `打开错题本复盘 (${mistakeCount})`
        : '查看全部语法关卡';
      els.resultSecondaryBtn.onclick = () => switchTab(mistakeCount > 0 ? 'mistakes' : 'stages');
    }
  }

  // Render Tab 2: Stages Roadmap
  function renderStagesTab() {
    const totalQuestions = STAGES.reduce((acc, s) => acc + s.questions.length, 0);
    els.overallSummary.textContent = `已通关 ${state.clearedStages.length} / ${STAGES.length} 关`;
    els.overallMastered.textContent = `${state.masteredIds.length} / ${totalQuestions}`;

    const masteredSet = new Set(state.masteredIds);
    els.stagesList.innerHTML = '';

    STAGES.forEach((stage, idx) => {
      const isPassed = state.clearedStages.includes(stage.id);
      const isCurrent = idx === state.currentStageIdx && !isMistakeMode;
      const masteredCount = stage.questions.filter((q) => masteredSet.has(q.id)).length;
      const best = state.bestScores[stage.id];

      const card = document.createElement('div');
      card.className = 'stage-item' + (isCurrent ? ' current' : '');
      card.innerHTML = `
        <div class="stage-num ${isPassed ? 'passed' : ''}">${isPassed ? '✓' : stage.num}</div>
        <div class="stage-info">
          <div class="stage-name">${stage.num}. ${stage.title}</div>
          <div class="stage-meta">
            题库已攻克 ${masteredCount}/${stage.questions.length} 题
            ${best !== undefined ? ` · 最高 ${best}/10` : ''}
          </div>
        </div>
        <span style="font-size: 12px; font-weight: 700; color: var(--primary); flex-shrink: 0;">开练 →</span>
      `;
      card.addEventListener('click', () => startStageRound(idx));
      els.stagesList.appendChild(card);
    });
  }

  // Mistake Helpers & Render Tab 3
  function getFilteredMistakeEntries() {
    const all = Object.values(state.mistakes);
    if (mistakeFilter === 'all') return all;
    return all.filter((m) => m.stageId === mistakeFilter);
  }

  function renderMistakesTab() {
    els.autoRemoveToggle.checked = !!state.autoRemoveMistake;
    const allEntries = Object.values(state.mistakes);
    els.mistakeSubtitle.textContent = allEntries.length > 0
      ? `共收录 ${allEntries.length} 道错题 · 可按语法点筛选专练`
      : '目前没有待复习错题，保持好状态！';

    // Category Filter Chips
    els.mistakeFilters.innerHTML = '';
    const allChip = document.createElement('button');
    allChip.type = 'button';
    allChip.className = 'chip-btn' + (mistakeFilter === 'all' ? ' active' : '');
    allChip.textContent = `全部 (${allEntries.length})`;
    allChip.onclick = () => {
      mistakeFilter = 'all';
      renderMistakesTab();
    };
    els.mistakeFilters.appendChild(allChip);

    STAGES.forEach((stage) => {
      const count = allEntries.filter((e) => e.stageId === stage.id).length;
      if (count === 0) return;
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chip-btn' + (mistakeFilter === stage.id ? ' active' : '');
      chip.textContent = `${stage.shortName} (${count})`;
      chip.onclick = () => {
        mistakeFilter = stage.id;
        renderMistakesTab();
      };
      els.mistakeFilters.appendChild(chip);
    });

    const filtered = getFilteredMistakeEntries().sort(
      (a, b) => b.wrongCount - a.wrongCount || b.updatedAt - a.updatedAt
    );

    els.practiceMistakesBtn.disabled = filtered.length === 0;
    els.practiceMistakesBtn.style.opacity = filtered.length === 0 ? '0.5' : '1';
    els.practiceMistakesBtn.textContent = filtered.length > 0
      ? `⚡ 错题专练 (${Math.min(filtered.length, ROUND_SIZE)}题)`
      : '⚡ 暂无错题可练';

    els.mistakesList.innerHTML = '';
    if (filtered.length === 0) {
      els.mistakesList.innerHTML = `
        <div class="empty-state">
          <div style="font-size: 40px; margin-bottom: 8px;">🌟</div>
          <div style="font-weight: 700; color: var(--text);">错题本空空如也</div>
          <div>在闯关答题中答错的题目会自动保存在手机本地，随时随地打开复习。</div>
        </div>
      `;
      return;
    }

    filtered.forEach((entry) => {
      const qData = QUESTION_MAP.get(entry.id);
      if (!qData) return;
      const correctWord = qData.options[qData.answer];

      const card = document.createElement('div');
      card.className = 'mistake-card';
      card.innerHTML = `
        <div class="mistake-top">
          <span class="mistake-stage-tag">${qData.stageName}</span>
          <span class="mistake-count">答错 ${entry.wrongCount} 次</span>
        </div>
        <div class="mistake-q">${qData.q.replace('_______', '<span style="color:var(--primary)">_______</span>')}</div>
        <div class="mistake-ans-row">
          <span class="ans-pill bad">上次误选：${entry.lastWrong}</span>
          <span class="ans-pill good">正确答案：${correctWord}</span>
        </div>
        <div class="mistake-exp">
          <div><strong>解析：</strong>${qData.exp}</div>
          <div style="margin-top: 4px;"><strong>译文：</strong>${qData.trans}</div>
        </div>
        <div class="mistake-actions">
          <button type="button" class="remove-btn">✓ 已掌握，移出错题本</button>
        </div>
      `;
      card.querySelector('.remove-btn').addEventListener('click', () => {
        delete state.mistakes[entry.id];
        saveState();
        updateMistakeBadge();
        showToast('已从错题本移出');
        renderMistakesTab();
      });
      els.mistakesList.appendChild(card);
    });
  }

  // Confetti Celebration Canvas
  function launchConfetti() {
    stopConfetti();
    const canvas = els.confettiCanvas;
    const shell = document.getElementById('phone-shell');
    canvas.width = shell.clientWidth || 390;
    canvas.height = shell.clientHeight || 720;
    canvas.classList.remove('hidden');
    const ctx = canvas.getContext('2d');
    const colors = ['#2563eb', '#16a34a', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4'];

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: -10 - Math.random() * 160,
      w: 7 + Math.random() * 5,
      h: 4 + Math.random() * 4,
      vx: (Math.random() - 0.5) * 3.2,
      vy: 2.5 + Math.random() * 3.8,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.22,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let ticks = 0;
    function draw() {
      ticks++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let active = 0;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        if (p.y < canvas.height + 20) active++;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      if (active > 0 && ticks < 230) {
        confettiFrame = requestAnimationFrame(draw);
      } else {
        stopConfetti();
      }
    }
    confettiFrame = requestAnimationFrame(draw);
  }

  function stopConfetti() {
    if (confettiFrame) {
      cancelAnimationFrame(confettiFrame);
      confettiFrame = null;
    }
    els.confettiCanvas.classList.add('hidden');
  }

  // Event Listeners
  els.nextBtn.addEventListener('click', handleNextQuestion);

  els.navItems.forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  els.themeBtn.addEventListener('click', () => {
    state.darkMode = !state.darkMode;
    saveState();
    applyTheme();
  });

  els.shareBtn.addEventListener('click', async () => {
    const shareUrl = window.location.href;
    const isLocalFile = shareUrl.startsWith('file:');
    if (navigator.share && !isLocalFile) {
      try {
        await navigator.share({
          title: 'TOEIC 语法闯关 · 200题移动版',
          text: '一起来刷托业 Part 5 核心语法！每次 10 题，8 题合格通关，还带智能错题本！',
          url: shareUrl
        });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    if (isLocalFile) {
      showToast('部署到 GitHub Pages 后即可一键分享在线网址！');
      return;
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('已复制网页链接，快发给好友一起刷题吧！');
    } catch (e) {
      showToast('请复制浏览器地址栏链接分享');
    }
  });

  els.autoRemoveToggle.addEventListener('change', (e) => {
    state.autoRemoveMistake = e.target.checked;
    saveState();
  });

  els.practiceMistakesBtn.addEventListener('click', startMistakeRound);

  els.clearMistakesBtn.addEventListener('click', () => {
    if (Object.keys(state.mistakes).length === 0) {
      showToast('错题本已经是空的啦');
      return;
    }
    if (window.confirm('确定要清空当前所有错题记录吗？')) {
      state.mistakes = {};
      mistakeFilter = 'all';
      saveState();
      updateMistakeBadge();
      renderMistakesTab();
      showToast('已清空错题本');
    }
  });

  // Keyboard shortcuts for desktop testing
  window.addEventListener('keydown', (e) => {
    if (activeTab !== 'practice' || els.quizContainer.classList.contains('hidden')) return;
    const key = e.key.toUpperCase();
    if (!answered) {
      const lIdx = LETTERS.indexOf(key);
      const nIdx = ['1', '2', '3', '4'].indexOf(key);
      if (lIdx !== -1) handleSelectOption(lIdx);
      else if (nIdx !== -1) handleSelectOption(nIdx);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleNextQuestion();
    }
  });

  // Boot
  applyTheme();
  updateMistakeBadge();
  startStageRound(state.currentStageIdx || 0);
})();
