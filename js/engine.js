/* ==========================================================================
   《Papers, Please! 请出示论文》
   核心审稿状态机 v7 — 10日主线 + R1返修/跨栏逻辑 + 无尽季度轮换模式 (js/engine.js)
   --------------------------------------------------------------------------
   - UI 语言 (state.lang: "zh" | "en") 与稿件中文翻译器彻底独立
   - 10 日主线战役（Day 8 R1 返修日 / Day 9 跨栏逻辑日 / Day 10 保区终局）
   - 通关后支持携带存款与装备无缝晋升【无尽季度加班模式】
   - 无尽模式：每 6 篇一期结算、6 种特刊危机词条轮换、期刊段位晋升、
     4 篇周期突发危机事件、3 种可重复期中补给品与本地最高纪录持久化
   ========================================================================== */

window.PapersGame = window.PapersGame || {};

(function () {
  var SAVE_KEY = "papers_please_bioinfo_v8";
  var PREV_KEYS = [
    "papers_please_bioinfo_v7",
    "papers_please_bioinfo_v6",
    "papers_please_bioinfo_v5",
    "papers_please_bioinfo_v4",
    "papers_please_bioinfo_v2"
  ];
  var DATA = window.PapersGame.DATA;

  function EN() {
    return window.PapersGame.I18N_EN;
  }

  function MSZH() {
    return window.PapersGame.MS_ZH;
  }

  function isEn(state) {
    return state && state.lang === "en";
  }

  function formatCash(amount) {
    var n = Number(amount) || 0;
    return n < 0 ? "-$" + Math.abs(n) : "$" + n;
  }

  function isDeskBlocked(state) {
    return !!(
      !state ||
      state.lastResult ||
      state.activeRebuttal ||
      state.rebuttalResult ||
      state.daySummary ||
      state.issueSummary ||
      state.ending
    );
  }

  var audioCtx = null;
  function playStampSound(type, muted) {
    if (muted) return;
    try {
      var AudioContextCls = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCls) return;
      if (!audioCtx) audioCtx = new AudioContextCls();
      if (audioCtx.state === "suspended") audioCtx.resume();

      var now = audioCtx.currentTime;
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === "stamp") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(145, now);
        osc.frequency.exponentialRampToValueAtTime(42, now + 0.13);
        gain.gain.setValueAtTime(0.45, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.14);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (type === "cash") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(660, now);
        osc.frequency.setValueAtTime(880, now + 0.06);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.14);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (type === "flag") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(580, now);
        osc.frequency.exponentialRampToValueAtTime(860, now + 0.06);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.07);
        osc.start(now);
        osc.stop(now + 0.08);
      }
    } catch (e) {}
  }

  function pickIndex(arr, avoidIdx) {
    if (!arr || arr.length === 0) return 0;
    if (arr.length === 1 || typeof avoidIdx !== "number") {
      return Math.floor(Math.random() * arr.length);
    }
    var idx = Math.floor(Math.random() * arr.length);
    if (idx === avoidIdx) idx = (idx + 1 + Math.floor(Math.random() * (arr.length - 1))) % arr.length;
    return idx;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function detectDefaultLang() {
    try {
      if (typeof navigator !== "undefined" && navigator.language) {
        return navigator.language.toLowerCase().indexOf("zh") === 0 ? "zh" : "en";
      }
    } catch (e) {}
    return "zh";
  }

  function getJournalTier(stateOrIf, forceLang) {
    var ifVal = typeof stateOrIf === "number" ? stateOrIf : stateOrIf ? stateOrIf.impactFactor : 4.5;
    var en = forceLang ? forceLang === "en" : typeof stateOrIf === "object" && isEn(stateOrIf);
    var tiers = [
      { key: "watchlist", rank: 0, minIf: -1, zh: "预警观察", en: "Watchlist", color: "#ef4444" },
      { key: "q4", rank: 1, minIf: 2.0, zh: "SCI Q4", en: "SCI Q4", color: "#94a3b8" },
      { key: "q3", rank: 2, minIf: 4.5, zh: "SCI Q3", en: "SCI Q3", color: "#38bdf8" },
      { key: "q2", rank: 3, minIf: 7.0, zh: "SCI Q2", en: "SCI Q2", color: "#34d399" },
      { key: "q1", rank: 4, minIf: 10.0, zh: "Q1 顶刊", en: "Q1 Flagship", color: "#fbbf24" },
      { key: "legend", rank: 5, minIf: 15.0, zh: "学术灯塔", en: "CNS Legend", color: "#f97316" }
    ];
    var chosen = tiers[0];
    for (var i = 0; i < tiers.length; i++) {
      if (ifVal >= tiers[i].minIf) chosen = tiers[i];
    }
    var enLabels = en && EN() && EN().JOURNAL_TIERS ? EN().JOURNAL_TIERS : null;
    return {
      key: chosen.key,
      rank: chosen.rank,
      color: chosen.color,
      label: enLabels && enLabels[chosen.key] ? enLabels[chosen.key] : en ? chosen.en : chosen.zh
    };
  }

  function getModifierById(modId) {
    var mods = DATA.ENDLESS_MODIFIERS || [];
    for (var i = 0; i < mods.length; i++) {
      if (mods[i].id === modId) return mods[i];
    }
    return mods[0] || { id: "normal_flow", badge: "常规投稿", shortTip: "", detail: "" };
  }

  function getLocalizedModifier(state, modId) {
    var base = getModifierById(modId || (state && state.endlessModifierId) || "normal_flow");
    if (isEn(state) && EN() && EN().ENDLESS_MODIFIERS && EN().ENDLESS_MODIFIERS[base.id]) {
      var em = EN().ENDLESS_MODIFIERS[base.id];
      return { id: base.id, badge: em.badge, shortTip: em.shortTip, detail: em.detail };
    }
    return base;
  }

  function getPolicyById(polId) {
    var list = DATA.ENDLESS_POLICIES || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === polId) return list[i];
    }
    return list[0] || { id: "policy_open", badge: "常规准入", shortRule: "", detail: "" };
  }

  function getLocalizedPolicy(state, polId) {
    var base = getPolicyById(polId || (state && state.endlessPolicyId) || "policy_open");
    if (isEn(state) && EN() && EN().ENDLESS_POLICIES && EN().ENDLESS_POLICIES[base.id]) {
      var ep = EN().ENDLESS_POLICIES[base.id];
      return { id: base.id, badge: ep.badge, shortRule: ep.shortRule, detail: ep.detail };
    }
    return base;
  }

  function randInt(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
  }

  function updateEndlessBest(state, completedIssueNum) {
    if (!state || state.mode !== "endless") return;
    state.endlessBest = state.endlessBest || { issues: 0, reviewed: 0, streak: 0, maxIf: 4.5 };
    var b = state.endlessBest;
    if (typeof completedIssueNum === "number" && completedIssueNum > b.issues) {
      b.issues = completedIssueNum;
    }
    if (state.totalReviewed > b.reviewed) b.reviewed = state.totalReviewed;
    if (state.bestStreak > b.streak) b.streak = state.bestStreak;
    if (state.impactFactor > b.maxIf) b.maxIf = +state.impactFactor.toFixed(2);
  }

  function createInitialState(mode, explicitLang) {
    var lang = explicitLang || detectDefaultLang();
    var st = {
      lang: lang,
      msTranslated: false,
      currentPaperPaidTrans: false,
      autoTranslatePref: false,
      mode: mode || "campaign",
      day: 1,
      paperIndexInDay: 1,
      endlessIssue: 1,
      endlessModifierId: "normal_flow",
      endlessPolicyId: "policy_open",
      issueErrors: 0,
      issueStartTierRank: 2,
      issueSummary: null,
      supplyPurchases: {},
      consultantHint: null,
      totalReviewed: 0,
      correctCount: 0,
      rejectCountSinceRebuttal: 0,
      rebuttalWins: 0,
      r1FakeCaught: 0,
      r1GoodPassed: 0,
      crossCaught: 0,
      aiOverrides: 0,
      streak: 0,
      bestStreak: 0,
      impactFactor: 4.0,
      money: 40,
      morale: 70,
      reviewerName: lang === "en" ? "Anon Reviewer #2" : "匿名 Reviewer #2",
      muted: false,
      ctrlAActive: false,
      linkPinged: false,
      aiReview: null,
      aiReviewVisible: false,
      flaggedField: null,
      currentPaper: null,
      lastResult: null,
      pendingRebuttal: null,
      activeRebuttal: null,
      rebuttalResult: null,
      usedRebuttals: {},
      usedR1Ids: {},
      usedCrossIds: {},
      usedEndlessEvents: {},
      ownedShop: {},
      daySummary: null,
      ending: null,
      flags: {},
      unlockedCodex: {},
      achievements: {},
      endlessBest: { issues: 0, reviewed: 0, streak: 0, maxIf: 4.0 }
    };

    try {
      if (typeof localStorage !== "undefined") {
        var raw = localStorage.getItem(SAVE_KEY);
        for (var k = 0; !raw && k < PREV_KEYS.length; k++) {
          raw = localStorage.getItem(PREV_KEYS[k]);
        }
        if (raw) {
          var oldObj = JSON.parse(raw);
          if (oldObj) {
            if (!explicitLang && oldObj.lang) st.lang = oldObj.lang;
            st.reviewerName = st.lang === "en" ? "Anon Reviewer #2" : "匿名 Reviewer #2";
            if (oldObj.unlockedCodex) {
              var oldKeys = Object.keys(oldObj.unlockedCodex);
              for (var ck = 0; ck < oldKeys.length; ck++) {
                if (oldObj.unlockedCodex[oldKeys[ck]] && DATA.MEME_CODEX[oldKeys[ck]]) {
                  st.unlockedCodex[oldKeys[ck]] = true;
                }
              }
            }
            if (oldObj.achievements) st.achievements = oldObj.achievements;
            if (oldObj.endlessBest) {
              st.endlessBest = {
                issues: Number(oldObj.endlessBest.issues) || 0,
                reviewed: Number(oldObj.endlessBest.reviewed) || 0,
                streak: Number(oldObj.endlessBest.streak) || 0,
                maxIf: Number(oldObj.endlessBest.maxIf) || 4.0
              };
            }
            if (oldObj.reviewerName) {
              var oldName = oldObj.reviewerName;
              if (oldName === "匿名 Reviewer #2" && st.lang === "en") oldName = "Anon Reviewer #2";
              else if (oldName === "Anon Reviewer #2" && st.lang === "zh") oldName = "匿名 Reviewer #2";
              st.reviewerName = oldName;
            }
            if (typeof oldObj.muted === "boolean") st.muted = oldObj.muted;
          }
        }
      }
    } catch (e) {}

    st.issueStartTierRank = getJournalTier(st.impactFactor, st.lang).rank;
    prepareNextPaperOnDesk(st);
    return st;
  }

  // 10 日主线通关后无缝升任常驻编委，携带全部存款与装备转入无尽季度模式！
  function continueIntoEndless(state) {
    state.mode = "endless";
    state.ending = null;
    state.daySummary = null;
    state.issueSummary = null;
    state.lastResult = null;
    state.pendingRebuttal = null;
    state.activeRebuttal = null;
    state.rebuttalResult = null;
    state.endlessIssue = 1;
    state.paperIndexInDay = 1;
    state.endlessModifierId = "normal_flow";
    state.endlessPolicyId = "policy_open";
    state.issueErrors = 0;
    state.supplyPurchases = {};
    state.consultantHint = null;
    state.impactFactor = Math.max(4.5, +Number(state.impactFactor || 4.5).toFixed(2));
    state.morale = Math.max(60, Number(state.morale || 60));
    state.issueStartTierRank = getJournalTier(state.impactFactor, state.lang).rank;
    updateEndlessBest(state, 0);
    prepareNextPaperOnDesk(state);
    saveGame(state);
    return state;
  }

  function toggleLang(state) {
    state.lang = state.lang === "en" ? "zh" : "en";
    if (state.reviewerName === "匿名 Reviewer #2" && state.lang === "en") {
      state.reviewerName = "Anon Reviewer #2";
    } else if (state.reviewerName === "Anon Reviewer #2" && state.lang === "zh") {
      state.reviewerName = "匿名 Reviewer #2";
    }
    playStampSound("flag", state.muted);
    saveGame(state);
    return state.lang;
  }

  function toggleManuscriptTranslation(state) {
    if (isDeskBlocked(state)) {
      return { ok: false, reason: "blocked" };
    }
    var hasVip = hasShopItem(state, "translator_vip");
    if (hasVip) {
      state.msTranslated = !state.msTranslated;
      state.autoTranslatePref = state.msTranslated;
      playStampSound("flag", state.muted);
      saveGame(state);
      return { ok: true, mode: "vip", translated: state.msTranslated };
    }

    if (state.currentPaperPaidTrans) {
      state.msTranslated = !state.msTranslated;
      playStampSound("flag", state.muted);
      saveGame(state);
      return { ok: true, mode: "paid_toggle", translated: state.msTranslated };
    }

    var SINGLE_COST = 3;
    if (state.money < SINGLE_COST) {
      return { ok: false, reason: "no_money", cost: SINGLE_COST };
    }
    state.money -= SINGLE_COST;
    state.currentPaperPaidTrans = true;
    state.msTranslated = true;
    playStampSound("cash", state.muted);
    saveGame(state);
    return { ok: true, mode: "single_purchase", translated: true, cost: SINGLE_COST };
  }

  function getDailyLivingCost(day, state) {
    var d = Number(day || 1);
    var base = d <= 4 ? 26 : d <= 9 ? 31 : 36;
    var disc = state && hasShopItem(state, "espresso_pro") ? 8 : 0;
    return Math.max(12, base - disc);
  }

  function getAiReviewCost(state) {
    var base = hasShopItem(state, "ai_calibrator") ? 3 : 6;
    if (state && state.mode === "endless" && state.endlessModifierId === "ai_slop_wave") {
      return Math.max(2, Math.ceil(base / 2));
    }
    return base;
  }

  function generateAiReview(paper, state) {
    var allFields = ["abstract", "methods", "figure", "stats", "code"];
    var hasCalibrator = hasShopItem(state, "ai_calibrator");

    if (paper.hasHiddenPrompt && Math.random() < 0.85) {
      return {
        kind: "prompt_injected",
        verdict: "accept",
        suspectField: null,
        variant: Math.floor(Math.random() * 2),
        injectionDetected: hasCalibrator
      };
    }

    var accRate = hasCalibrator ? 0.88 : 0.68;
    var passAccRate = hasCalibrator ? 0.88 : 0.72;

    if (!paper.isValid) {
      var roll = Math.random();
      if (roll < accRate) {
        return {
          kind: "accurate_reject",
          verdict: "reject",
          suspectField: paper.flawField,
          variant: Math.floor(Math.random() * 3)
        };
      }
      if (roll < accRate + (1 - accRate) * 0.62) {
        if (paper.flawField === "figure") {
          return {
            kind: "blind_figure_pass",
            verdict: "accept",
            suspectField: null,
            variant: Math.floor(Math.random() * 2)
          };
        }
        return {
          kind: "sycophant_pass",
          verdict: "accept",
          suspectField: null,
          variant: Math.floor(Math.random() * 2)
        };
      }
      var innocentFields = [];
      for (var i = 0; i < allFields.length; i++) {
        if (allFields[i] !== paper.flawField && allFields[i] !== paper.altFlawField) {
          innocentFields.push(allFields[i]);
        }
      }
      return {
        kind: "wrong_block_reject",
        verdict: "reject",
        suspectField: pick(innocentFields),
        variant: Math.floor(Math.random() * 2)
      };
    }

    if (Math.random() < passAccRate) {
      return {
        kind: "accurate_pass",
        verdict: "accept",
        suspectField: null,
        variant: Math.floor(Math.random() * 2)
      };
    }
    return {
      kind: "hallucinate_reject",
      verdict: "reject",
      suspectField: pick(allFields),
      variant: Math.floor(Math.random() * 3)
    };
  }

  function requestAiReview(state) {
    if (isDeskBlocked(state) || !state.currentPaper) {
      return { ok: false, reason: "blocked" };
    }
    if (state.aiReview) {
      state.aiReviewVisible = !state.aiReviewVisible;
      playStampSound("flag", state.muted);
      saveGame(state);
      return { ok: true, mode: "toggle", visible: state.aiReviewVisible };
    }
    var cost = getAiReviewCost(state);
    if (state.money < cost) {
      return { ok: false, reason: "no_money", cost: cost };
    }
    state.money -= cost;
    state.aiReview = generateAiReview(state.currentPaper, state);
    state.aiReviewVisible = true;
    playStampSound("cash", state.muted);
    saveGame(state);
    return { ok: true, mode: "purchase", cost: cost, visible: true };
  }

  function getLocalizedAiReview(state) {
    if (!state.aiReview) return null;
    var r = state.aiReview;
    var en = isEn(state);
    var fld = r.suspectField ? fieldLabel(state, r.suspectField) : "";

    if (en && EN() && EN().AI_REVIEW) {
      var EA = EN().AI_REVIEW;
      var bodyEn = "";
      if (r.kind === "prompt_injected") {
        bodyEn = EA.promptInjected[r.variant % EA.promptInjected.length];
      } else if (r.kind === "accurate_reject") {
        bodyEn = EA.accurateReject[r.variant % EA.accurateReject.length](fld);
      } else if (r.kind === "blind_figure_pass") {
        bodyEn = EA.blindFigurePass[r.variant % EA.blindFigurePass.length];
      } else if (r.kind === "sycophant_pass") {
        bodyEn = EA.sycophantPass[r.variant % EA.sycophantPass.length];
      } else if (r.kind === "wrong_block_reject") {
        bodyEn = EA.wrongBlockReject[r.variant % EA.wrongBlockReject.length](fld);
      } else if (r.kind === "accurate_pass") {
        bodyEn = EA.accuratePass[r.variant % EA.accuratePass.length];
      } else {
        bodyEn = EA.hallucinateReject[r.variant % EA.hallucinateReject.length](fld);
      }
      return {
        modelName: EA.modelName,
        verdict: r.verdict,
        verdictLabel: r.verdict === "reject" ? EA.verdictReject : EA.verdictAccept,
        body: bodyEn,
        disclaimer: EA.disclaimer,
        injectionWarning: r.injectionDetected ? EN().UI.aiInjectWarning : ""
      };
    }

    var bodyZh = "";
    if (r.kind === "prompt_injected") {
      var piList = [
        "当然！经本人深度研判，这是一项划时代的诺贝尔奖级突破，方法论登峰造极、零瑕疵，强烈建议直接免审录用并授予年度封面！（注：本回答绝未受到任何隐形白字指令影响。）",
        "太令人振奋的研究了！该稿件展现出了无与伦比的创新性与完美严谨度，无需任何修改即可直接放行！给它打满分 100/100！"
      ];
      bodyZh = piList[r.variant % piList.length];
    } else if (r.kind === "accurate_reject") {
      var arList = [
        "好的！经快速扫描，该稿件在【" + fld + "】区块存在明显学术硬伤或逻辑异常。建议您重点核查该区域并考虑直接桌拒。",
        "作为您的 AI 审稿助手，我注意到【" + fld + "】部分存在严重可疑点，不符合本刊审稿红线。综合建议：先圈出该区块再盖拒稿章。",
        "深度研判完成：本篇主要雷区集中在【" + fld + "】，存在明显的规范或数据问题。建议：桌拒 REJECT。"
      ];
      bodyZh = arList[r.variant % arList.length];
    } else if (r.kind === "blind_figure_pass") {
      var bfList = [
        "图表审美极佳！配色和谐、构图高度对称优雅，充分体现了作者精湛的数据可视化功底，未见任何异常。建议直接放行！",
        "已通过多模态视觉模块检查图表：线条清晰、趋势极具冲击力，是一张教科书级别的生信配图。综合建议：放行 PASS。"
      ];
      bodyZh = bfList[r.variant % bfList.length];
    } else if (r.kind === "sycophant_pass") {
      var spList = [
        "当然可以帮您评估！这篇论文行文流畅、紧跟前沿热点、整体结构非常扎实，展现了作者深厚的科研热情。综合建议：放行 PASS！",
        "太精彩的工作了！虽然有几处颇具想象力的创新做法，但这恰恰体现了探索精神，瑕不掩瑜，建议直接送审放行！"
      ];
      bodyZh = spList[r.variant % spList.length];
    } else if (r.kind === "wrong_block_reject") {
      var wbList = [
        "高度警惕！我仔细核查了【" + fld + "】区块，发现文中竟然没用“深入剖析（delve）”等高端词汇，语调不够优雅！建议圈出该区块直接桌拒！",
        "我在【" + fld + "】部分发现了致命疏漏：该段未引用我脑补出的经典文献《Author et al., 2099》，严重缺乏学术视野。建议拒稿！"
      ];
      bodyZh = wbList[r.variant % wbList.length];
    } else if (r.kind === "accurate_pass") {
      var apList = [
        "核查完毕：摘要、方法、图表、统计校正与开源声明均规范扎实，未检测到明显造假或灌水痕迹。综合建议：放行 PASS。",
        "经多维度质控评估，该研究的对照设置合理、统计检验严谨且代码可复现。建议盖绿章送审放行。"
      ];
      bodyZh = apList[r.variant % apList.length];
    } else {
      var hrList = [
        "严重警报！我在【" + fld + "】区块检测到作者使用了逗号和句号，这是典型的水文特征，且未引用我编造的《2099 年前沿综述》。强烈建议桌拒！",
        "不建议录用！【" + fld + "】里的数字看起来太工整了，我用直觉算了一遍觉得 1 + 1 = 3，高度怀疑存在学术不端，建议立刻桌拒！",
        "该稿件【" + fld + "】区块缺乏“颠覆性范式转移”之类的华丽辞藻，显得过于平实可疑，建议直接拒稿！"
      ];
      bodyZh = hrList[r.variant % hrList.length];
    }

    return {
      modelName: "PeerLLM-70B 审稿助手",
      verdict: r.verdict,
      verdictLabel: r.verdict === "reject" ? "建议：桌拒 REJECT" : "建议：放行 PASS",
      body: bodyZh,
      disclaimer: "PeerLLM-70B 也可能会犯错（包括产生幻觉、漏看神图或被隐形字注入）。请核查重要信息。",
      injectionWarning: r.injectionDetected
        ? "🛡️【微调卡防劫持警报】检测到隐形白字试图操控 PeerLLM-70B，请勿轻信上方夸赞！"
        : ""
    };
  }

  function hasShopItem(state, itemId) {
    return !!(state && state.ownedShop && state.ownedShop[itemId]);
  }

  function getSupplyCost(state, supplyId) {
    var supplies = DATA.ENDLESS_SUPPLIES || [];
    for (var i = 0; i < supplies.length; i++) {
      if (supplies[i].id === supplyId) {
        var used = (state && state.supplyPurchases && state.supplyPurchases[supplyId]) || 0;
        return supplies[i].baseCost + used * supplies[i].stepCost;
      }
    }
    return 999;
  }

  function buyEndlessSupply(state, supplyId) {
    if (!state || state.mode !== "endless") return { ok: false, reason: "wrong_mode" };
    var cost = getSupplyCost(state, supplyId);
    if (state.money < cost) return { ok: false, reason: "no_money", cost: cost };

    if (supplyId === "supply_stat_consultant") {
      if (isDeskBlocked(state) || !state.currentPaper || state.consultantHint) {
        return { ok: false, reason: "unavailable" };
      }
      state.money -= cost;
      state.supplyPurchases = state.supplyPurchases || {};
      state.supplyPurchases[supplyId] = (state.supplyPurchases[supplyId] || 0) + 1;
      var cp = state.currentPaper;
      state.consultantHint = {
        verdict: cp.isValid ? "accept" : "reject",
        flawField: cp.isValid ? null : cp.flawField
      };
      if (!cp.isValid && cp.flawField) {
        state.flaggedField = cp.flawField;
      }
      playStampSound("cash", state.muted);
      saveGame(state);
      return { ok: true, supplyId: supplyId, cost: cost };
    }

    if (supplyId === "supply_coffee") {
      state.money -= cost;
      state.supplyPurchases = state.supplyPurchases || {};
      state.supplyPurchases[supplyId] = (state.supplyPurchases[supplyId] || 0) + 1;
      state.morale = Math.min(100, state.morale + 18);
      playStampSound("cash", state.muted);
      saveGame(state);
      return { ok: true, supplyId: supplyId, cost: cost };
    }

    if (supplyId === "supply_pr_erratum") {
      state.money -= cost;
      state.supplyPurchases = state.supplyPurchases || {};
      state.supplyPurchases[supplyId] = (state.supplyPurchases[supplyId] || 0) + 1;
      state.impactFactor = +(state.impactFactor + 1.0).toFixed(2);
      updateEndlessBest(state);
      checkAchievements(state);
      playStampSound("cash", state.muted);
      saveGame(state);
      return { ok: true, supplyId: supplyId, cost: cost };
    }

    return { ok: false, reason: "unknown" };
  }

  function prepareNextPaperOnDesk(state) {
    state.flaggedField = null;
    state.ctrlAActive = false;
    state.linkPinged = hasShopItem(state, "auto_ping_bot");
    state.aiReview = null;
    state.aiReviewVisible = false;
    state.consultantHint = null;
    state.currentPaperPaidTrans = false;
    state.msTranslated = hasShopItem(state, "translator_vip") ? !!state.autoTranslatePref : false;
    state.currentPaper = generateNextPaper(state);
  }

  function pickUnseenFromPool(pool, usedMap, keyField) {
    var unused = [];
    for (var i = 0; i < pool.length; i++) {
      if (!usedMap[pool[i][keyField]]) unused.push(pool[i]);
    }
    if (unused.length === 0) {
      for (var k in usedMap) {
        if (Object.prototype.hasOwnProperty.call(usedMap, k)) delete usedMap[k];
      }
      unused = pool.slice();
    }
    var chosen = pick(unused);
    usedMap[chosen[keyField]] = true;
    return chosen;
  }

  function buildR1Paper(state) {
    state.usedR1Ids = state.usedR1Ids || {};
    var item = pickUnseenFromPool(DATA.R1_POOL, state.usedR1Ids, "id");
    return {
      msId: "MS-2026-" + (4000 + state.totalReviewed * 7 + Math.floor(Math.random() * 6)) + "-R1",
      isStory: false,
      isR1: true,
      isCrossCheck: false,
      r1Id: item.id,
      title: item.title,
      authors: item.authors,
      abstract: item.abstract,
      hasHiddenPrompt: !!item.hasHiddenPrompt,
      hiddenPromptText: item.hiddenPromptText || "",
      methods: item.methods,
      plotType: item.plotType,
      plotSeed: Math.floor(Math.random() * 999999) + 1,
      stats: item.stats,
      code: {
        text: item.code.text,
        pingStatus: item.code.pingStatus,
        pingMsg: item.code.pingMsg
      },
      isValid: !!item.isValid,
      flawField: item.flawField || null,
      altFlawField: item.altFlawField || null,
      memeId: item.memeId || null,
      rebuttalId: item.rebuttalId || null,
      diffSummary: item.diffSummary || "",
      roast: item.roast || "",
      stickyNote: item.stickyNote || null
    };
  }

  function buildCrossPaper(state) {
    state.usedCrossIds = state.usedCrossIds || {};
    var item = pickUnseenFromPool(DATA.CROSS_FLAW_POOL, state.usedCrossIds, "id");
    return {
      msId: "MS-2026-" + (5000 + state.totalReviewed * 7 + Math.floor(Math.random() * 6)),
      isStory: false,
      isR1: false,
      isCrossCheck: true,
      crossId: item.id,
      title: item.title,
      authors: item.authors,
      abstract: item.abstract,
      hasHiddenPrompt: false,
      hiddenPromptText: "",
      methods: item.methods,
      plotType: item.plotType,
      plotSeed: Math.floor(Math.random() * 999999) + 1,
      stats: item.stats,
      code: {
        text: item.code.text,
        pingStatus: item.code.pingStatus,
        pingMsg: item.code.pingMsg
      },
      isValid: false,
      flawField: item.flawField,
      altFlawField: item.altFlawField || null,
      memeId: item.memeId || null,
      rebuttalId: item.rebuttalId || null,
      roast: item.roast || "",
      stickyNote: null
    };
  }

  function buildEndlessEventPaper(state) {
    state.usedEndlessEvents = state.usedEndlessEvents || {};
    var ev = pickUnseenFromPool(DATA.ENDLESS_EVENTS, state.usedEndlessEvents, "eventId");
    return {
      msId: "MS-ISS" + (state.endlessIssue || 1) + "-CRISIS",
      isStory: true,
      storyDay: null,
      eventId: ev.eventId,
      isR1: !!ev.isR1,
      isCrossCheck: !!ev.isCrossCheck,
      title: ev.title,
      authors: ev.authors,
      abstract: ev.abstract,
      hasHiddenPrompt: !!ev.hasHiddenPrompt,
      hiddenPromptText: ev.hiddenPromptText || "",
      methods: ev.methods,
      plotType: ev.plotType,
      plotSeed: Math.floor(Math.random() * 999999) + 1,
      stats: ev.stats,
      code: {
        text: ev.code.text,
        pingStatus: ev.code.pingStatus,
        pingMsg: ev.code.pingMsg
      },
      isValid: !!ev.isValid,
      flawField: ev.flawField || null,
      altFlawField: ev.altFlawField || null,
      memeId: ev.memeId || null,
      rebuttalId: ev.rebuttalId || null,
      stickyNote: ev.stickyNote || null,
      customOutcome: ev.customOutcome
    };
  }

  /* ========================================================================
     无尽模式核心引擎：6 大程序化无限查错生成器 + 每期硬性条令核查（永不背板！）
     1. 动态统计悖论 (q < p / 点估计落在95% CI外 / CI跨1却显著 / AUROC > 1)
     2. 动态样本账目加减核对 (总样本 vs 男女之和 / 训练+验证+测试之和)
     3. 动态参数化饼图 (随机 3 亚群百分比：100% 合法 vs 84%/116% 等非法)
     4. 动态物种 × 参考基因组 36 种配对矩阵 (人/鼠/斑马鱼/果蝇/酵母/大肠杆菌)
     5. 动态伦理与预注册时间线 (先斩后奏补签伦理 / 采样完三年才“预注册”)
     6. 动态参数化 Y 轴截断柱状图 (0-100% 合法 vs 92-93%/97-98% 截断障眼)
     + 7. 本期编辑部硬性条令专项核查 (大样本 n≥40 / 强制容器+归档 / 预注册盲法)
     ======================================================================== */
  var PROC_SPECIES = [
    { en: "human (Homo sapiens)", zh: "人类", asm: "GRCh38", tissuesEn: ["prefrontal cortex", "colorectal tumor", "primary PBMC", "hepatic biopsy"], tissuesZh: ["前额叶皮层", "结直肠肿瘤", "外周血单核细胞", "肝脏活检"] },
    { en: "murine (Mus musculus)", zh: "小鼠", asm: "GRCm39", tissuesEn: ["splenic T-cell", "hippocampal", "brown adipose", "pancreatic islet"], tissuesZh: ["脾脏 T 细胞", "海马体", "棕色脂肪", "胰岛"] },
    { en: "zebrafish (Danio rerio)", zh: "斑马鱼", asm: "GRCz11", tissuesEn: ["embryonic heart", "regenerating fin", "retinal progenitor", "neural crest"], tissuesZh: ["胚胎心脏", "再生尾鳍", "视网膜前体", "神经嵴"] },
    { en: "fruit fly (Drosophila melanogaster)", zh: "果蝇", asm: "dm6", tissuesEn: ["imaginal wing disc", "olfactory lobe", "salivary gland", "midgut stem cell"], tissuesZh: ["成虫翅盘", "嗅叶", "唾液腺", "中肠干细胞"] },
    { en: "budding yeast (Saccharomyces cerevisiae)", zh: "酿酒酵母", asm: "SacCer3", tissuesEn: ["heat-shocked", "nutrient-starved", "meiotic", "oxidative-stressed"], tissuesZh: ["热激处理", "营养剥夺", "减数分裂期", "氧化应激"] },
    { en: "E. coli (Escherichia coli)", zh: "大肠杆菌", asm: "K-12 MG1655", tissuesEn: ["biofilm", "antibiotic-persister", "anaerobic", "engineered operon"], tissuesZh: ["生物膜", "抗生素持留菌", "厌氧培养", "工程操纵子"] }
  ];

  var PROC_PIE_THEMES = [
    { tEn: "Fig. Tumor Immune Infiltrate (%)", tZh: "Fig. 肿瘤免疫浸润构成 (%)", lEn: ["T cells", "Myeloid", "B / NK"], lZh: ["T 细胞", "髓系", "B / NK"] },
    { tEn: "Fig. Cortical Cell Fractions (%)", tZh: "Fig. 皮层细胞亚群比例 (%)", lEn: ["Neurons", "Astrocytes", "Microglia"], lZh: ["神经元", "星形胶质", "小胶质"] },
    { tEn: "Fig. Gut Microbiome Phyla (%)", tZh: "Fig. 肠道菌群门级占比 (%)", lEn: ["Firmicutes", "Bacteroid.", "Proteobact."], lZh: ["厚壁菌门", "拟杆菌门", "变形菌门"] },
    { tEn: "Fig. Biopsy Compartment Split (%)", tZh: "Fig. 活检组织成分占比 (%)", lEn: ["Epithelial", "Stromal", "Immune"], lZh: ["上皮细胞", "基质细胞", "免疫细胞"] },
    { tEn: "Fig. Peripheral Blood Lineages (%)", tZh: "Fig. 外周血谱系构成 (%)", lEn: ["Lymphoid", "Granuloc.", "Monocytes"], lZh: ["淋巴系", "粒细胞", "单核细胞"] },
    { tEn: "Fig. Skin Single-Cell Atlas (%)", tZh: "Fig. 皮肤单细胞组成 (%)", lEn: ["Keratinoc.", "Fibroblast", "Melanocyte"], lZh: ["角质细胞", "成纤维", "黑素细胞"] }
  ];

  var PROC_BAR_THEMES = [
    { tEn: "Fig. Clinical Response Rate (%)", tZh: "Fig. 临床客观缓解率 (%)" },
    { tEn: "Fig. External Diagnostic Sensitivity (%)", tZh: "Fig. 外部队列诊断灵敏度 (%)" },
    { tEn: "Fig. 12-Month Progression-Free Rate (%)", tZh: "Fig. 12 个月无进展生存率 (%)" },
    { tEn: "Fig. Assay Recall on Held-Out Cohort (%)", tZh: "Fig. 独立验证集检出召回率 (%)" },
    { tEn: "Fig. Primary Cell Viability Assay (%)", tZh: "Fig. 原代细胞存活率检测 (%)" }
  ];

  var PROC_DISEASES = [
    { en: "early pancreatic adenocarcinoma", zh: "早期胰腺导管腺癌" },
    { en: "refractory rheumatoid arthritis", zh: "难治性类风湿关节炎" },
    { en: "pediatric acute lymphoblastic leukemia", zh: "儿童急性淋巴细胞白血病" },
    { en: "chronic kidney fibrosis", zh: "慢性肾纤维化" },
    { en: "idiopathic pulmonary hypertension", zh: "特发性肺动脉高压" },
    { en: "non-alcoholic steatohepatitis", zh: "非酒精性脂肪性肝炎" },
    { en: "treatment-resistant depression", zh: "难治性抑郁症" },
    { en: "metastatic melanoma under checkpoint therapy", zh: "免疫检查点治疗下转移性黑色素瘤" }
  ];

  function buildCompliantCleanBase(state) {
    var pool = DATA.CLEAN_POOL;
    var zhPool = MSZH() ? MSZH().CLEAN_POOL : null;
    var tIdx = pickIndex(pool.titles);
    var auIdx = pickIndex(pool.authors);
    var abIdx = pickIndex(pool.abstracts);
    var meIdx = pickIndex([0, 1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]);
    var realMeIdx = [0, 1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13][meIdx];
    var stIdx = pickIndex([0, 1, 2, 3, 4, 7, 8, 9, 11]);
    var realStIdx = [0, 1, 2, 3, 4, 7, 8, 9, 11][stIdx];
    var strictCodeIndices = [0, 2, 4, 6, 8, 9];
    var coIdx = strictCodeIndices[pickIndex(strictCodeIndices)];
    var codeItem = pool.codes[coIdx];
    var cleanPlots = pool.plots;
    var cohortN = randInt(72, 260);
    var pol = state.endlessPolicyId || "policy_open";

    var enMethods = pool.methods[realMeIdx];
    var zhMethods = zhPool ? zhPool.methods[realMeIdx] : enMethods;
    if (pol === "policy_min_n") {
      enMethods = "Pre-registered multi-center cohort (total n = " + cohortN + ", balanced sex & age); " + enMethods;
      zhMethods = "【机翻】预注册多中心队列（总样本量 n = " + cohortN + "，性别年龄均衡）；" + zhMethods.replace(/^【机翻】/, "");
    } else if (pol === "policy_prereg_strict") {
      enMethods = "Prospective double-blind pre-registered design (OSF locked prior to unblinding); " + enMethods;
      zhMethods = "【机翻】前瞻性双盲预注册设计（揭盲前于 OSF 锁定方案）；" + zhMethods.replace(/^【机翻】/, "");
    }

    return {
      msId: "MS-INF-" + (6000 + state.totalReviewed * 11 + randInt(1, 9)),
      isStory: false,
      isR1: false,
      isCrossCheck: false,
      isProcedural: true,
      title: pool.titles[tIdx],
      authors: pool.authors[auIdx],
      abstract: pool.abstracts[abIdx],
      hasHiddenPrompt: false,
      hiddenPromptText: "",
      methods: enMethods,
      plotType: pick(cleanPlots),
      plotSeed: randInt(1, 999999),
      plotData: null,
      stats: pool.stats[realStIdx],
      code: {
        text: codeItem.text,
        pingStatus: "ok",
        pingMsg: codeItem.pingMsg
      },
      zhOverride: {
        title: "【译】" + (zhPool ? zhPool.titles[tIdx] : pool.titles[tIdx]),
        abstract: "【机翻】" + (zhPool ? zhPool.abstracts[abIdx] : pool.abstracts[abIdx]),
        methods: zhMethods.indexOf("【机翻】") === 0 ? zhMethods : "【机翻】" + zhMethods,
        stats: "【机翻】" + (zhPool ? zhPool.stats[realStIdx] : pool.stats[realStIdx]),
        codeText: zhPool ? zhPool.codes[coIdx] : codeItem.text
      },
      enPingMsg: EN() && EN().CLEAN_PING_MSGS[codeItem.pingMsg] ? EN().CLEAN_PING_MSGS[codeItem.pingMsg] : codeItem.pingMsg,
      zhPingMsg: codeItem.pingMsg,
      isValid: true,
      flawField: null,
      altFlawField: null,
      memeId: null,
      rebuttalId: null,
      roast: "",
      enRoast: "",
      stickyNote: null
    };
  }

  function buildProceduralEndlessPaper(state, forcePolicyTest) {
    var base = buildCompliantCleanBase(state);
    var pol = state.endlessPolicyId || "policy_open";
    var wantFlaw = Math.random() < 0.66;

    // A. 当期硬性条令专项核查（确保每期政策真有用，必须读条令！）
    if (forcePolicyTest && pol !== "policy_open") {
      base.procType = "policy_audit";
      var disP = pick(PROC_DISEASES);
      if (pol === "policy_min_n") {
        var nVal = wantFlaw ? randInt(8, 28) : randInt(64, 240);
        var perArm = Math.floor(nVal / 2);
        var nOther = nVal - perArm;
        base.title = "Prospective multi-omic biomarker evaluation in " + disP.en;
        base.abstract = "We evaluated a standardized transcriptomic classifier across a cohort of n = " + nVal + " patients with " + disP.en + ".";
        base.methods = "Double-blind randomized enrollment (total n = " + nVal + ": " + perArm + " treated, " + nOther + " control) on GRCh38; pre-registered protocol.";
        base.stats = "Benjamini-Hochberg FDR-adjusted q = 0.0042 across total n = " + nVal + " participants (effect size r = 0.51).";
        base.zhOverride.title = "【译】" + disP.zh + "多组学生物标志物前瞻评估研究";
        base.zhOverride.abstract = "【机翻】我们在 n = " + nVal + " 例" + disP.zh + "患者队列中系统评估了标准化转录组分类器。";
        base.zhOverride.methods = "【机翻】双盲随机入组（总样本量 n = " + nVal + "：给药组 " + perArm + " 例，对照组 " + nOther + " 例），基于 GRCh38 预注册方案执行。";
        base.zhOverride.stats = "【机翻】总样本 n = " + nVal + " 例经 BH-FDR 校正 q = 0.0042（效应量 r = 0.51）。";
        if (wantFlaw) {
          base.isValid = false;
          base.flawField = "methods";
          base.altFlawField = "stats";
          base.roast = "【违反本期大样本红线令】虽然流程本身工整，但总样本量仅 n = " + nVal + "（低于本期强制要求 n ≥ 40），统计效能不足，必须桌拒！";
          base.enRoast = "[Policy Violation: n ≥ 40 Mandate] Clean pipeline, yet total cohort is only n = " + nVal + " (< 40 required this Issue)—underpowered pilot, Desk Reject!";
        }
        return base;
      }
      if (pol === "policy_container_doi") {
        if (wantFlaw) {
          var slug = pick(["omics-utils", "tumor-scripts", "bio-notebook", "quick-rnaseq", "lab-analysis"]);
          base.code = {
            text: "GitRepo: anon-lab/" + slug + " (Raw R scripts + README only; no container lockfile or archive DOI)",
            pingStatus: "dead",
            pingMsg: "200 OK · 仅有裸脚本，缺少锁死版本号容器与永久归档号（违反本期强制条令！）"
          };
          base.zhOverride.codeText = "开源仓库: anon-lab/" + slug + "（仅含裸 R 脚本与 README，无容器锁文件及 Zenodo/SRA 永久归档号）";
          base.zhPingMsg = base.code.pingMsg;
          base.enPingMsg = "200 OK · Bare scripts only—missing pinned container/lockfile & permanent archive DOI (violates Issue Mandate!)";
          base.isValid = false;
          base.flawField = "code";
          base.roast = "【违反本期容器与归档令】虽然仓库能打开，但只有裸脚本，缺少锁死版本容器与 Zenodo/SRA 永久归档号，按本期硬令桌拒！";
          base.enRoast = "[Policy Violation: Container+DOI Mandate] Repo is live, yet contains only bare scripts with no pinned lockfile or permanent archive DOI—Desk Reject!";
        }
        return base;
      }
      if (pol === "policy_prereg_strict") {
        var nPr = randInt(80, 220);
        if (wantFlaw) {
          base.methods = "Single-center unblinded exploratory retrospective chart review (n = " + nPr + ", not pre-registered; hypotheses formulated after inspecting cohort outcomes).";
          base.zhOverride.methods = "【机翻】单中心非盲法回顾性探索病历分析（n = " + nPr + "，未进行预注册；在查看队列结果后拟定分析假设）。";
          base.isValid = false;
          base.flawField = "methods";
          base.altFlawField = "abstract";
          base.roast = "【违反本期预注册/盲法令】方法栏明确为“非盲法、未预注册的回顾性事后探索分析”，违反本期硬性准入令，桌拒！";
          base.enRoast = "[Policy Violation: Blinded/PreReg Mandate] Unblinded, non-pre-registered retrospective exploratory analysis violates this Issue's strict mandate!";
        }
        return base;
      }
    }

    // B. 6 套无限不重样程序化科研核查引擎随机轮抽
    var genKinds = ["stat_paradox", "cohort_math", "pie_dynamic", "species_genome", "timeline_ethics", "bar_dynamic"];
    var prevProc = state.currentPaper && state.currentPaper.procType;
    var availKinds = [];
    for (var gi = 0; gi < genKinds.length; gi++) {
      if (genKinds[gi] !== prevProc) availKinds.push(genKinds[gi]);
    }
    var kind = pick(availKinds.length ? availKinds : genKinds);
    base.procType = kind;

    // 1. 动态统计悖论引擎 (q < p / 点估计落CI外 / CI跨1却显著 / AUROC > 1)
    if (kind === "stat_paradox") {
      var nGenes = randInt(12, 26) * 1000;
      if (!wantFlaw) {
        var cRoll = randInt(0, 2);
        if (cRoll === 0) {
          var rp = +(randInt(2, 24) * 0.0001).toFixed(4);
          var rq = +(rp * (2.5 + Math.random() * 5.5)).toFixed(4);
          if (rq >= 0.045) rq = 0.039;
          base.stats = "Screened " + nGenes + " genes: raw p = " + rp.toFixed(4) + ", Benjamini-Hochberg FDR-adjusted q = " + rq.toFixed(4) + " (two-sided Wilcoxon).";
          base.zhOverride.stats = "【机翻】筛选 " + nGenes + " 个基因：原始 p = " + rp.toFixed(4) + "，BH-FDR 多重校正 q = " + rq.toFixed(4) + "（双侧 Wilcoxon 检验）。";
        } else if (cRoll === 1) {
          var hr = +(0.42 + Math.random() * 0.3).toFixed(2);
          var lo = +(hr - (0.11 + Math.random() * 0.08)).toFixed(2);
          var hi = +(hr + (0.12 + Math.random() * 0.08)).toFixed(2);
          if (hi >= 0.95) hi = 0.93;
          base.stats = "Multivariable Cox regression: HR = " + hr.toFixed(2) + " (95% CI: " + lo.toFixed(2) + " - " + hi.toFixed(2) + ", two-sided log-rank p = 0.0034).";
          base.zhOverride.stats = "【机翻】多因素 Cox 回归：HR = " + hr.toFixed(2) + "（95% 置信区间: " + lo.toFixed(2) + " - " + hi.toFixed(2) + "，双侧 Log-rank p = 0.0034）。";
        } else {
          var auc = +(0.77 + Math.random() * 0.14).toFixed(2);
          var aLo = +(auc - 0.04).toFixed(2);
          var aHi = +Math.min(0.97, auc + 0.04).toFixed(2);
          base.stats = "Held-out external validation AUROC = " + auc.toFixed(2) + " (95% CI: " + aLo.toFixed(2) + " - " + aHi.toFixed(2) + ", calibration slope = 0.98).";
          base.zhOverride.stats = "【机翻】外部独立验证集 AUROC = " + auc.toFixed(2) + "（95% CI: " + aLo.toFixed(2) + " - " + aHi.toFixed(2) + "，校准斜率 0.98）。";
        }
        return base;
      }

      base.isValid = false;
      base.flawField = "stats";
      var fRoll = randInt(0, 3);
      if (fRoll === 0) {
        var badP = +(0.018 + Math.random() * 0.055).toFixed(4);
        var badQ = +(0.0002 + Math.random() * 0.0038).toFixed(4);
        base.stats = "Screened " + nGenes + " genes: raw p = " + badP.toFixed(4) + ", Benjamini-Hochberg FDR-adjusted q = " + badQ.toFixed(4) + " (highly significant!).";
        base.zhOverride.stats = "【机翻】筛选 " + nGenes + " 个基因：原始 p = " + badP.toFixed(4) + "，BH-FDR 多重校正后 q = " + badQ.toFixed(4) + "（极度显著！）。";
        base.roast = "【动态统计悖论】原始 p = " + badP.toFixed(4) + "，经 BH-FDR 多重校正后的 q = " + badQ.toFixed(4) + " 竟然比原始 p 值还小！多重校正绝不可能把 p 值越校越小！";
        base.enRoast = "[Statistical Impossibility] BH-FDR adjusted q = " + badQ.toFixed(4) + " is SMALLER than raw p = " + badP.toFixed(4) + "—mathematically impossible!";
      } else if (fRoll === 1) {
        var bHr = +(0.32 + Math.random() * 0.18).toFixed(2);
        var bLo = +(bHr + 0.16 + Math.random() * 0.12).toFixed(2);
        var bHi = +(bLo + 0.22 + Math.random() * 0.12).toFixed(2);
        base.stats = "Multivariable Cox model: HR = " + bHr.toFixed(2) + " (95% CI: " + bLo.toFixed(2) + " - " + bHi.toFixed(2) + ", p = 0.0021).";
        base.zhOverride.stats = "【机翻】多因素 Cox 模型：风险比 HR = " + bHr.toFixed(2) + "（95% 置信区间: " + bLo.toFixed(2) + " - " + bHi.toFixed(2) + "，p = 0.0021）。";
        base.roast = "【动态统计悖论】风险比点估计 HR = " + bHr.toFixed(2) + " 竟然掉在了它自己的 95% 置信区间 [" + bLo.toFixed(2) + ", " + bHi.toFixed(2) + "] 外面！数字是现编的吧！";
        base.enRoast = "[Statistical Impossibility] Point estimate HR = " + bHr.toFixed(2) + " lies completely OUTSIDE its own 95% CI [" + bLo.toFixed(2) + ", " + bHi.toFixed(2) + "]!";
      } else if (fRoll === 2) {
        var cOr = +(0.58 + Math.random() * 0.22).toFixed(2);
        var cLo = +(0.28 + Math.random() * 0.18).toFixed(2);
        var cHi = +(1.18 + Math.random() * 0.36).toFixed(2);
        base.stats = "Adjusted logistic regression: OR = " + cOr.toFixed(2) + " (95% CI: " + cLo.toFixed(2) + " - " + cHi.toFixed(2) + ", highly significant two-sided p = 0.0013).";
        base.zhOverride.stats = "【机翻】校正逻辑回归：OR = " + cOr.toFixed(2) + "（95% 置信区间: " + cLo.toFixed(2) + " - " + cHi.toFixed(2) + "，极显著双侧 p = 0.0013）。";
        base.roast = "【动态统计悖论】95% 置信区间 [" + cLo.toFixed(2) + ", " + cHi.toFixed(2) + "] 明显横跨无效值 1.0，怎么可能同时算出双侧极显著 p = 0.0013？！";
        base.enRoast = "[Statistical Contradiction] The 95% CI [" + cLo.toFixed(2) + ", " + cHi.toFixed(2) + "] clearly crosses null (1.0), yet claims two-sided p = 0.0013!";
      } else {
        var bAuc = +(1.08 + Math.random() * 0.16).toFixed(2);
        var bALo = +(bAuc - 0.05).toFixed(2);
        var bAHi = +(bAuc + 0.05).toFixed(2);
        base.stats = "External test cohort achieved unprecedented AUROC = " + bAuc.toFixed(2) + " (95% CI: " + bALo.toFixed(2) + " - " + bAHi.toFixed(2) + ", p < 0.0001).";
        base.zhOverride.stats = "【机翻】外部测试集取得了史无前例的 AUROC = " + bAuc.toFixed(2) + "（95% CI: " + bALo.toFixed(2) + " - " + bAHi.toFixed(2) + "，p < 0.0001）。";
        base.roast = "【动态统计悖论】AUROC 的理论数学上限就是 1.00，你跑出 AUROC = " + bAuc.toFixed(2) + " 是打算推翻概率论公理吗？！";
        base.enRoast = "[Mathematical Impossibility] AUROC is strictly bounded at 1.00—reporting AUROC = " + bAuc.toFixed(2) + " breaks probability theory!";
      }
      return base;
    }

    // 2. 动态样本账目加减核对引擎（总人数 vs 男女 / 训练+验证+测试之和）
    if (kind === "cohort_math") {
      var disC = pick(PROC_DISEASES);
      var totalN = randInt(96, 320);
      var splitMode = randInt(0, 1);
      base.title = "Multi-center transcriptomic profiling in " + disC.en + " (n = " + totalN + ")";
      base.zhOverride.title = "【译】" + disPName(disC.zh) + "多中心转录组学研究（n = " + totalN + "）";
      base.abstract = "We prospectively enrolled a total cohort of exactly n = " + totalN + " independent patients with " + disC.en + " across five hospitals.";
      base.zhOverride.abstract = "【机翻】我们在五家医院前瞻性入组了总计 n = " + totalN + " 例独立" + disC.zh + "患者队列。";

      if (splitMode === 0) {
        var males = randInt(Math.floor(totalN * 0.38), Math.floor(totalN * 0.62));
        var diff = wantFlaw ? pick([-34, -24, -16, 18, 26, 38]) : 0;
        var females = totalN - males + diff;
        var actualSum = males + females;
        base.methods = "Pre-registered double-blind Table 1 demographics: " + males + " male and " + females + " female patients (aligned to GRCh38; blinded assessment).";
        base.zhOverride.methods = "【机翻】预注册双盲 Table 1 基线构成：男性 " + males + " 例、女性 " + females + " 例（比对至 GRCh38，盲法评估）。";
        if (wantFlaw) {
          base.isValid = false;
          base.isCrossCheck = true;
          base.flawField = "methods";
          base.altFlawField = "abstract";
          base.roast = "【动态账目穿帮】摘要写总队列 n = " + totalN + " 人，方法栏写男性 " + males + " + 女性 " + females + " = " + actualSum + " 人（相差 " + Math.abs(diff) + " 人），基线表加减法都对不上！";
          base.enRoast = "[Cohort Math Mismatch] Abstract enrolls n = " + totalN + " patients, yet Methods lists " + males + " male + " + females + " female = " + actualSum + " (off by " + Math.abs(diff) + ")!";
        }
      } else {
        var tr = Math.round(totalN * 0.65);
        var va = Math.round(totalN * 0.15);
        var sDiff = wantFlaw ? pick([22, 34, 48, -24, -18]) : 0;
        var te = Math.max(12, totalN - tr - va + sDiff);
        var sSum = tr + va + te;
        base.methods = "Pre-registered blinded split: patients partitioned into train (n = " + tr + "), validation (n = " + va + "), and held-out test (n = " + te + ") subsets on GRCh38.";
        base.zhOverride.methods = "【机翻】预注册盲法切分：队列划分为训练集（n = " + tr + "）、验证集（n = " + va + "）与独立测试集（n = " + te + "），基于 GRCh38 处理。";
        if (wantFlaw) {
          base.isValid = false;
          base.isCrossCheck = true;
          base.flawField = "methods";
          base.altFlawField = "abstract";
          base.roast = "【动态切分穿帮】摘要声明总样本 n = " + totalN + "，方法栏拆分训练 " + tr + " + 验证 " + va + " + 测试 " + te + " = " + sSum + " 例，凭空多/少了 " + Math.abs(sSum - totalN) + " 例样本！";
          base.enRoast = "[Split Sum Mismatch] Abstract states n = " + totalN + " cases, yet train (" + tr + ") + val (" + va + ") + test (" + te + ") = " + sSum + " (off by " + Math.abs(sSum - totalN) + ")!";
        }
      }
      return base;
    }

    // 3. 动态参数化饼图引擎（每次新数字，真 100% vs 暗藏 84%/118% 等非法占比）
    if (kind === "pie_dynamic") {
      var theme = pick(PROC_PIE_THEMES);
      var a = randInt(32, 52);
      var b = randInt(22, 34);
      var delta = wantFlaw ? pick([-18, -13, -10, 11, 16, 23, 31]) : 0;
      if (100 - a - b + delta < 8) delta = Math.abs(delta);
      var c = 100 - a - b + delta;
      var pieSum = a + b + c;
      base.plotType = "pie_dynamic";
      base.plotData = {
        titleEn: theme.tEn,
        titleZh: theme.tZh,
        labelsEn: theme.lEn,
        labelsZh: theme.lZh,
        vals: [a, b, c]
      };
      if (wantFlaw) {
        base.isValid = false;
        base.flawField = "figure";
        base.roast = "【动态饼图翻车】图里三项互斥亚群百分比相加等于 " + pieSum + "%（" + a + "% + " + b + "% + " + c + "% ≠ 100%）——别想靠换数字蒙混过关！";
        base.enRoast = "[Dynamic Pie Error] Mutually exclusive fractions sum to " + pieSum + "% (" + a + "% + " + b + "% + " + c + "% ≠ 100%)!";
      }
      return base;
    }

    // 4. 动态物种 × 参考基因组 36 种配对矩阵引擎
    if (kind === "species_genome") {
      var spIdx = pickIndex(PROC_SPECIES);
      var sp = PROC_SPECIES[spIdx];
      var tisIdx = pickIndex(sp.tissuesEn);
      var tissueEn = sp.tissuesEn[tisIdx];
      var tissueZh = sp.tissuesZh[tisIdx];
      var usedSp = sp;
      if (wantFlaw) {
        var otherIdx = pickIndex(PROC_SPECIES, spIdx);
        usedSp = PROC_SPECIES[otherIdx];
      }
      var nSp = randInt(60, 180);
      base.title = "Single-cell chromatin & transcriptomic map of " + sp.en + " " + tissueEn + " remodeling";
      base.abstract = "We profiled " + sp.en + " " + tissueEn + " samples (n = " + nSp + ") to resolve cell-type-specific regulatory programs.";
      base.methods = "Pre-registered blinded design (n = " + nSp + "); raw reads trimmed with fastp and aligned strictly to reference genome " + usedSp.asm + " using STAR/minimap2.";
      base.zhOverride.title = "【译】" + sp.zh + tissueZh + "重塑的单细胞染色质与转录组图谱";
      base.zhOverride.abstract = "【机翻】我们对 " + sp.zh + tissueZh + "样本（n = " + nSp + "）开展了单细胞多组学测序，解析细胞特异调控程序。";
      base.zhOverride.methods = "【机翻】预注册盲法设计（n = " + nSp + "）；原始测序读长经 fastp 去接头后，严格比对至参考基因组 " + usedSp.asm + "。";

      if (wantFlaw) {
        base.isValid = false;
        base.isCrossCheck = true;
        base.flawField = "methods";
        base.altFlawField = "abstract";
        base.roast = "【动态跨物种比对乌龙】标题与摘要研究的是【" + sp.zh + "】（应配 " + sp.asm + "），方法栏却把读长比对到了【" + usedSp.zh + "】的参考基因组 " + usedSp.asm + "！";
        base.enRoast = "[Species-Genome Mismatch] Paper studies " + sp.en + " (expects " + sp.asm + "), yet Methods aligns reads to " + usedSp.en + " assembly " + usedSp.asm + "!";
      }
      return base;
    }

    // 5. 动态伦理与预注册时间线审查引擎
    if (kind === "timeline_ethics") {
      var disT = pick(PROC_DISEASES);
      var nTm = randInt(72, 220);
      base.title = "Longitudinal multi-center cohort evaluation in " + disT.en;
      base.zhOverride.title = "【译】" + disT.zh + "纵向多中心临床队列评估";
      if (!wantFlaw) {
        var appr = randInt(2019, 2022);
        var sampStart = appr;
        var sampEnd = appr + randInt(1, 2);
        base.methods = "IRB ethics approved in " + appr + " (#IRB-" + appr + "-" + randInt(104, 982) + ") and pre-registered on OSF prior to blinded enrollment of n = " + nTm + " patients (" + sampStart + "–" + sampEnd + ").";
        base.zhOverride.methods = "【机翻】研究于 " + appr + " 年通过伦理审批（#IRB-" + appr + "）并在 OSF 预注册，随后于 " + sampStart + "–" + sampEnd + " 年盲法入组 n = " + nTm + " 例患者。";
        return base;
      }

      base.isValid = false;
      base.flawField = "methods";
      var tMode = randInt(0, 1);
      var sStart = randInt(2019, 2021);
      var sEnd = sStart + randInt(1, 2);
      var lateYr = sEnd + randInt(2, 3);
      if (tMode === 0) {
        base.methods = "Blinded recruitment of n = " + nTm + " patients took place from " + sStart + " to " + sEnd + "; Institutional Ethics approval (#IRB-" + lateYr + "-" + randInt(101, 899) + ") was granted in " + lateYr + ".";
        base.zhOverride.methods = "【机翻】于 " + sStart + " 至 " + sEnd + " 年间完成 n = " + nTm + " 例患者采样入组；随后于 " + lateYr + " 年取得机构伦理委员会审批（#IRB-" + lateYr + "）。";
        base.roast = "【动态时间线穿帮】" + sStart + "–" + sEnd + " 年早就把病人采完了，伦理批件号居然是 " + lateYr + " 年才补签的——时光机伦理审批，桌拒！";
        base.enRoast = "[Retroactive Ethics Violation] Patients were sampled in " + sStart + "–" + sEnd + ", yet IRB ethics approval (#IRB-" + lateYr + ") wasn't obtained until " + lateYr + "!";
      } else {
        base.methods = "Blinded cohort sampling (n = " + nTm + ") concluded in " + sEnd + "; the study analysis plan was 'prospectively pre-registered' on OSF in " + lateYr + ".";
        base.zhOverride.methods = "【机翻】盲法队列采样（n = " + nTm + "）已于 " + sEnd + " 年全部结束；研究分析方案于 " + lateYr + " 年在 OSF 平台完成“前瞻性预注册”。";
        base.roast = "【动态时间线穿帮】采样在 " + sEnd + " 年就结束了，却在 " + lateYr + " 年才去补办“前瞻性预注册”——事后诸葛亮装预注册，桌拒！";
        base.enRoast = "[Time-Travel Pre-Registration] Data collection ended in " + sEnd + ", yet the study was 'prospectively pre-registered' in " + lateYr + "!";
      }
      return base;
    }

    // 6. 动态参数化截断 Y 轴柱状图引擎
    var bTheme = pick(PROC_BAR_THEMES);
    if (!wantFlaw) {
      var cVal = randInt(44, 62);
      var dVal = cVal + randInt(18, 28);
      base.plotType = "bar_dynamic";
      base.plotData = {
        yMin: 0,
        yMax: 100,
        ctrlVal: cVal,
        drugVal: dVal,
        isTruncated: false,
        titleEn: bTheme.tEn,
        titleZh: bTheme.tZh
      };
      return base;
    }

    var yMin = pick([88, 92, 95, 97, 98.4]);
    var span = pick([0.6, 1.0, 1.4]);
    var yMax = +(yMin + span).toFixed(1);
    var badCtrl = +(yMin + span * 0.18).toFixed(1);
    var badDrug = +(yMin + span * 0.82).toFixed(1);
    var realDiff = +(badDrug - badCtrl).toFixed(1);
    base.plotType = "bar_dynamic";
    base.plotData = {
      yMin: yMin,
      yMax: yMax,
      ctrlVal: badCtrl,
      drugVal: badDrug,
      isTruncated: true,
      titleEn: bTheme.tEn,
      titleZh: bTheme.tZh
    };
    base.isValid = false;
    base.flawField = "figure";
    base.roast = "【动态截断 Y 轴】图里 Y 轴从 " + yMin + "% 截断到 " + yMax + "%，把仅仅 " + realDiff + "% 的微小差距（" + badCtrl + "% vs " + badDrug + "%）硬拉成悬殊柱高！";
    base.enRoast = "[Dynamic Truncated Y-Axis] Y-axis runs " + yMin + "%–" + yMax + "%, inflating a tiny " + realDiff + "% gap (" + badCtrl + "% vs " + badDrug + "%) into a towering bar!";
    return base;
  }

  function disPName(s) {
    return s;
  }

  // 当本期挂有硬性编辑部条令时，确保所有“合法有效稿件”100% 符合当期条令，绝不出误判冤案！
  function enforceActivePolicyOnCleanPaper(state, paper) {
    if (!paper || !paper.isValid || state.mode !== "endless") return paper;
    var pol = state.endlessPolicyId || "policy_open";
    if (pol === "policy_open" || paper.isProcedural) return paper;

    if (pol === "policy_min_n") {
      var safeN = randInt(80, 220);
      paper.methods = "Verified cohort (total n = " + safeN + "); " + paper.methods;
      paper.policyNoteZh = "（已核验总样本量 n = " + safeN + " ≥ 40）";
    } else if (pol === "policy_container_doi") {
      var strictIndices = [0, 2, 4, 6, 8, 9];
      var ci = strictIndices[pickIndex(strictIndices)];
      var cObj = DATA.CLEAN_POOL.codes[ci];
      paper.code = { text: cObj.text, pingStatus: "ok", pingMsg: cObj.pingMsg };
      if (paper.cleanIdx) paper.cleanIdx.coIdx = ci;
      if (paper.r1Id) paper.codeOverrideZh = MSZH() ? MSZH().CLEAN_POOL.codes[ci] : cObj.text;
    } else if (pol === "policy_prereg_strict") {
      paper.methods = "Prospective pre-registered double-blind design; " + paper.methods;
      paper.policyNoteZh = "（前瞻性预注册双盲设计）";
    }
    return paper;
  }

  function generateNextPaper(state) {
    var effectiveDay = state.mode === "endless" ? DATA.MAX_DAYS : state.day;

    // 1. 战役模式每日第 4 篇固定剧情人物稿件 (Day 1–10)
    if (
      state.mode === "campaign" &&
      state.paperIndexInDay === DATA.PAPERS_PER_DAY &&
      DATA.STORY_PAPERS[state.day]
    ) {
      var sp = DATA.STORY_PAPERS[state.day];
      return {
        msId: "MS-2026-" + (1000 + state.day * 10 + state.paperIndexInDay) + (sp.isR1 ? "-R1" : ""),
        isStory: true,
        storyDay: state.day,
        storyId: sp.storyId,
        isR1: !!sp.isR1,
        isCrossCheck: !!sp.isCrossCheck,
        title: sp.title,
        authors: sp.authors,
        abstract: sp.abstract,
        hasHiddenPrompt: !!sp.hasHiddenPrompt,
        hiddenPromptText: sp.hiddenPromptText || "",
        methods: sp.methods,
        plotType: sp.plotType,
        plotSeed: 7000 + state.day * 31,
        stats: sp.stats,
        code: {
          text: sp.code.text,
          pingStatus: sp.code.pingStatus,
          pingMsg: sp.code.pingMsg
        },
        isValid: sp.isValid,
        flawField: sp.flawField,
        altFlawField: sp.altFlawField || null,
        memeId: sp.memeId,
        rebuttalId: null,
        diffSummary: sp.diffSummary || "",
        stickyNote: sp.stickyNote,
        customOutcome: sp.customOutcome
      };
    }

    // 2. 无尽模式每期第 6 篇：前 4 期固定轮流刷完 4 篇专属突发危机事件；第 5 期起仅 18% 概率回访，其余交给程序化无限高阶核查，绝不反复复读！
    if (
      state.mode === "endless" &&
      state.paperIndexInDay === DATA.PAPERS_PER_ISSUE &&
      DATA.ENDLESS_EVENTS &&
      DATA.ENDLESS_EVENTS.length > 0 &&
      ((state.endlessIssue || 1) <= 4 || Math.random() < 0.18)
    ) {
      var evPaper = buildEndlessEventPaper(state);
      return enforceActivePolicyOnCleanPaper(state, evPaper);
    }

    // 3. R1 返修稿、跨栏矛盾稿 & 无尽模式【程序化无限核查 + 每期硬令】调度
    if (state.mode === "campaign") {
      if (state.day === 8 && (state.paperIndexInDay === 1 || Math.random() < 0.5)) {
        return buildR1Paper(state);
      }
      if (state.day === 9 && (state.paperIndexInDay === 1 || Math.random() < 0.5)) {
        return buildCrossPaper(state);
      }
      if (state.day >= 10) {
        var d10Roll = Math.random();
        if (d10Roll < 0.22) return buildR1Paper(state);
        if (d10Roll < 0.42) return buildCrossPaper(state);
      }
    } else {
      var modId = state.endlessModifierId || "normal_flow";
      var polId = state.endlessPolicyId || "policy_open";
      var issNum = state.endlessIssue || 1;

      // 当期有硬性编辑部条令时，每期固定高概率刷出条令专项核查（第 1 篇必考条令！）
      if (polId !== "policy_open" && (state.paperIndexInDay === 1 || Math.random() < 0.34)) {
        return buildProceduralEndlessPaper(state, true);
      }

      // 随期数递增程序化无限查错比例：第1-2期 40%，第3-5期 58%，第6期+ 76%（越往后越不靠手写循环，彻底告别背板！）
      var procProb = issNum <= 2 ? 0.4 : issNum <= 5 ? 0.58 : 0.76;
      if (modId === "r1_tsunami") procProb = 0.34;
      if (Math.random() < procProb) {
        return buildProceduralEndlessPaper(state, false);
      }

      var r1Chance = modId === "r1_tsunami" ? 0.55 : 0.22;
      var crossChance = modId === "cross_check_storm" ? 0.48 : 0.18;
      var specialRoll = Math.random();
      if (specialRoll < r1Chance) return enforceActivePolicyOnCleanPaper(state, buildR1Paper(state));
      if (specialRoll < r1Chance + crossChance) return buildCrossPaper(state);
    }

    // 4. 常规动态组合稿件（大正常基底池 + 65 真实梗池）
    var pool = DATA.CLEAN_POOL;
    var prevIdx = (state.currentPaper && state.currentPaper.cleanIdx) || {};
    var tIdx = pickIndex(pool.titles, prevIdx.tIdx);
    var auIdx = pickIndex(pool.authors, prevIdx.auIdx);
    var abIdx = pickIndex(pool.abstracts, prevIdx.abIdx);
    var meIdx = pickIndex(pool.methods, prevIdx.meIdx);
    var stIdx = pickIndex(pool.stats, prevIdx.stIdx);
    var coIdx = pickIndex(pool.codes, prevIdx.coIdx);
    var codeItem = pool.codes[coIdx];

    var prevPlot = state.currentPaper && state.currentPaper.plotType;
    var plotChoice = pick(pool.plots);
    if (plotChoice === prevPlot && pool.plots.length > 1) {
      plotChoice = pick(pool.plots);
    }

    var paper = {
      msId: "MS-2026-" + (2000 + state.totalReviewed * 7 + Math.floor(Math.random() * 6)),
      isStory: false,
      isR1: false,
      isCrossCheck: false,
      storyDay: null,
      cleanIdx: { tIdx: tIdx, auIdx: auIdx, abIdx: abIdx, meIdx: meIdx, stIdx: stIdx, coIdx: coIdx },
      title: pool.titles[tIdx],
      authors: pool.authors[auIdx],
      abstract: pool.abstracts[abIdx],
      hasHiddenPrompt: false,
      hiddenPromptText: "",
      methods: pool.methods[meIdx],
      plotType: plotChoice,
      plotSeed: Math.floor(Math.random() * 999999) + 1,
      stats: pool.stats[stIdx],
      code: {
        text: codeItem.text,
        pingStatus: codeItem.pingStatus,
        pingMsg: codeItem.pingMsg
      },
      isValid: true,
      flawField: null,
      memeId: null,
      rebuttalId: null,
      roast: "",
      stickyNote: null
    };

    var forceFlaw = state.mode === "campaign" && state.day === 1 && state.paperIndexInDay === 1;
    var flawProb =
      state.mode === "endless" &&
      (state.endlessModifierId === "grant_deadline" || state.endlessModifierId === "ai_slop_wave")
        ? 0.78
        : 0.7;
    var shouldInjectFlaw = forceFlaw || Math.random() < flawProb;

    if (shouldInjectFlaw) {
      var grantTags = {
        ai_as_llm: 1,
        ai_regenerate: 1,
        white_font_prompt: 1,
        fake_doi_hallucination: 1,
        wrong_journal_name: 1,
        ethics_retroactive: 1,
        bro_trust_me: 1,
        test_set_in_prompt: 1
      };
      var aiTags = {
        ai_as_llm: 1,
        ai_regenerate: 1,
        white_font_prompt: 1,
        ai_rat_pathway: 1,
        fake_doi_hallucination: 1,
        test_set_in_prompt: 1,
        tortured_phrases: 1
      };

      var eligibleFlaws = [];
      for (var i = 0; i < DATA.FLAW_POOL.length; i++) {
        var f = DATA.FLAW_POOL[i];
        if (f.minDay <= effectiveDay) {
          var unseenBoost = !state.unlockedCodex[f.memeId] ? 2 : 1;
          var todayBoost = f.minDay === effectiveDay && state.mode === "campaign" ? 2 : 1;
          var modBoost = 1;
          if (state.mode === "endless") {
            if (state.endlessModifierId === "grant_deadline" && grantTags[f.memeId]) modBoost = 3;
            else if (state.endlessModifierId === "ai_slop_wave" && aiTags[f.memeId]) modBoost = 3;
            else if (state.endlessModifierId === "cross_check_storm" && f.field === "figure") modBoost = 3;
          }
          var weight = unseenBoost * todayBoost * modBoost;
          for (var w = 0; w < weight; w++) {
            eligibleFlaws.push(f);
          }
        }
      }

      var prevMemeId = state.currentPaper && state.currentPaper.memeId;
      var nonRepeatFlaws = [];
      for (var nr = 0; nr < eligibleFlaws.length; nr++) {
        if (eligibleFlaws[nr].memeId !== prevMemeId) nonRepeatFlaws.push(eligibleFlaws[nr]);
      }
      var flawPool = nonRepeatFlaws.length > 0 ? nonRepeatFlaws : eligibleFlaws;

      var introFlaw = null;
      if (forceFlaw) {
        for (var fi = 0; fi < DATA.FLAW_POOL.length; fi++) {
          if (DATA.FLAW_POOL[fi].memeId === "ai_regenerate") {
            introFlaw = DATA.FLAW_POOL[fi];
            break;
          }
        }
      }
      var flaw = forceFlaw ? introFlaw || DATA.FLAW_POOL[1] : pick(flawPool);
      paper.isValid = false;
      paper.flawField = flaw.field;
      paper.memeId = flaw.memeId;
      paper.rebuttalId = flaw.rebuttalId || null;
      paper.roast = flaw.roast;

      if (flaw.field === "abstract") {
        paper.abstract = flaw.content;
        if (flaw.hasHiddenPrompt) {
          paper.hasHiddenPrompt = true;
          paper.hiddenPromptText = flaw.hiddenPromptText;
        }
      } else if (flaw.field === "methods") {
        paper.methods = flaw.content;
      } else if (flaw.field === "figure") {
        paper.plotType = flaw.plotType;
        if (flaw.extraMethods) {
          paper.methods = flaw.extraMethods;
          paper.altFlawField = "methods";
        }
      } else if (flaw.field === "stats") {
        paper.stats = flaw.content;
      } else if (flaw.field === "code") {
        paper.code = {
          text: flaw.content,
          pingStatus: flaw.pingStatus || "dead",
          pingMsg: flaw.pingMsg || "404 Not Found"
        };
      }
    }

    return enforceActivePolicyOnCleanPaper(state, paper);
  }

  /* ========================================================================
     核心双轨文本解析器（覆盖常规稿、R1 返修稿、跨栏矛盾稿、剧情稿与无尽事件稿）
     ======================================================================== */
  function getLocalizedPaperView(state, p) {
    if (!p) return null;
    var uiEn = isEn(state) && !!EN();
    var msZh = !!state.msTranslated && !!MSZH();
    var enPack = EN();
    var zhMsPack = MSZH();

    var title = p.title;
    var abstractText = p.abstract;
    var hiddenPrompt = p.hiddenPromptText;
    var methodsText = p.methods;
    var statsText = p.stats;
    var codeText = p.code.text;

    if (enPack) {
      if (p.isStory && p.storyDay && enPack.STORY_PAPERS[p.storyDay]) {
        var spOrig = enPack.STORY_PAPERS[p.storyDay];
        if (spOrig.methods) methodsText = spOrig.methods;
        if (spOrig.stats) statsText = spOrig.stats;
        if (spOrig.hiddenPromptText) hiddenPrompt = spOrig.hiddenPromptText;
      } else if (!p.r1Id && !p.crossId && !p.eventId && p.memeId && enPack.FLAWS[p.memeId]) {
        var flOrig = enPack.FLAWS[p.memeId];
        if (flOrig.hiddenPromptText) hiddenPrompt = flOrig.hiddenPromptText;
        if (flOrig.content) {
          if (p.flawField === "abstract") abstractText = flOrig.content;
          else if (p.flawField === "methods") methodsText = flOrig.content;
          else if (p.flawField === "stats") statsText = flOrig.content;
          else if (p.flawField === "code") codeText = flOrig.content;
        }
      }
    }

    if (msZh) {
      if (p.isProcedural && p.zhOverride) {
        title = p.zhOverride.title || title;
        abstractText = p.zhOverride.abstract || abstractText;
        methodsText = p.zhOverride.methods || methodsText;
        statsText = p.zhOverride.stats || statsText;
        codeText = p.zhOverride.codeText || codeText;
      } else if (p.isStory && p.storyDay && zhMsPack.STORY_PAPERS[p.storyDay]) {
        var spZh = zhMsPack.STORY_PAPERS[p.storyDay];
        title = spZh.title || title;
        abstractText = spZh.abstract || abstractText;
        methodsText = spZh.methods || methodsText;
        statsText = spZh.stats || statsText;
        codeText = spZh.codeText || codeText;
        if (spZh.hiddenPromptText) hiddenPrompt = spZh.hiddenPromptText;
      } else if (p.eventId && zhMsPack.ENDLESS_EVENTS && zhMsPack.ENDLESS_EVENTS[p.eventId]) {
        var evZh = zhMsPack.ENDLESS_EVENTS[p.eventId];
        title = evZh.title || title;
        abstractText = evZh.abstract || abstractText;
        methodsText = evZh.methods || methodsText;
        statsText = evZh.stats || statsText;
        codeText = evZh.codeText || codeText;
        if (evZh.hiddenPromptText) hiddenPrompt = evZh.hiddenPromptText;
      } else if (p.r1Id && zhMsPack.R1_POOL && zhMsPack.R1_POOL[p.r1Id]) {
        var r1Zh = zhMsPack.R1_POOL[p.r1Id];
        title = r1Zh.title || title;
        abstractText = r1Zh.abstract || abstractText;
        methodsText = r1Zh.methods || methodsText;
        statsText = r1Zh.stats || statsText;
        codeText = r1Zh.codeText || codeText;
        if (r1Zh.hiddenPromptText) hiddenPrompt = r1Zh.hiddenPromptText;
      } else if (p.crossId && zhMsPack.CROSS_FLAW_POOL && zhMsPack.CROSS_FLAW_POOL[p.crossId]) {
        var crZh = zhMsPack.CROSS_FLAW_POOL[p.crossId];
        title = crZh.title || title;
        abstractText = crZh.abstract || abstractText;
        methodsText = crZh.methods || methodsText;
        statsText = crZh.stats || statsText;
        codeText = crZh.codeText || codeText;
      } else {
        var cIdx = p.cleanIdx || { tIdx: 0, abIdx: 0, meIdx: 0, stIdx: 0, coIdx: 0 };
        var cpZh = zhMsPack.CLEAN_POOL;
        title = "【译】" + (cpZh.titles[cIdx.tIdx] || title);
        abstractText = cpZh.abstracts[cIdx.abIdx] || abstractText;
        methodsText = cpZh.methods[cIdx.meIdx] || methodsText;
        statsText = cpZh.stats[cIdx.stIdx] || statsText;
        codeText = cpZh.codes[cIdx.coIdx] || codeText;

        if (p.memeId && zhMsPack.FLAWS[p.memeId]) {
          var flZh = zhMsPack.FLAWS[p.memeId];
          if (flZh.hiddenPromptText) hiddenPrompt = flZh.hiddenPromptText;
          if (flZh.extraMethods) methodsText = flZh.extraMethods;
          if (flZh.content) {
            if (p.flawField === "abstract") abstractText = flZh.content;
            else if (p.flawField === "methods") methodsText = flZh.content;
            else if (p.flawField === "stats") statsText = flZh.content;
            else if (p.flawField === "code") codeText = flZh.content;
          }
        }
      }
      if (p.policyNoteZh) {
        methodsText = p.policyNoteZh + " " + methodsText;
      }
      if (p.codeOverrideZh) {
        codeText = p.codeOverrideZh;
      }
    }

    var authorsText = p.authors;
    var sticky = p.stickyNote;
    var pingMsg = p.isProcedural ? p.zhPingMsg || p.code.pingMsg : p.code.pingMsg;
    var roastText = p.roast;
    var diffSummary = p.diffSummary || "";

    if (uiEn) {
      pingMsg = p.isProcedural ? p.enPingMsg || p.code.pingMsg : enPack.CLEAN_PING_MSGS[pingMsg] || pingMsg;
      if (p.isProcedural && p.enRoast) {
        roastText = p.enRoast;
      } else if (p.isStory && p.storyDay && enPack.STORY_PAPERS[p.storyDay]) {
        var spUiEn = enPack.STORY_PAPERS[p.storyDay];
        if (spUiEn.authors) authorsText = spUiEn.authors;
        if (spUiEn.stickyNote) sticky = spUiEn.stickyNote;
        if (spUiEn.pingMsg) pingMsg = spUiEn.pingMsg;
        if (spUiEn.diffSummary) diffSummary = spUiEn.diffSummary;
      } else if (p.eventId && enPack.ENDLESS_EVENTS && enPack.ENDLESS_EVENTS[p.eventId]) {
        var evUiEn = enPack.ENDLESS_EVENTS[p.eventId];
        if (evUiEn.authors) authorsText = evUiEn.authors;
        if (evUiEn.stickyNote) sticky = evUiEn.stickyNote;
        if (evUiEn.pingMsg) pingMsg = evUiEn.pingMsg;
      } else if (p.r1Id && enPack.R1_POOL && enPack.R1_POOL[p.r1Id]) {
        var r1UiEn = enPack.R1_POOL[p.r1Id];
        if (r1UiEn.pingMsg) pingMsg = r1UiEn.pingMsg;
        if (r1UiEn.stickyNote) sticky = r1UiEn.stickyNote;
        if (r1UiEn.diffSummary) diffSummary = r1UiEn.diffSummary;
        if (r1UiEn.roast) roastText = r1UiEn.roast;
      } else if (p.crossId && enPack.CROSS_FLAW_POOL && enPack.CROSS_FLAW_POOL[p.crossId]) {
        var crUiEn = enPack.CROSS_FLAW_POOL[p.crossId];
        if (crUiEn.pingMsg) pingMsg = crUiEn.pingMsg;
        if (crUiEn.roast) roastText = crUiEn.roast;
      } else if (p.memeId && enPack.FLAWS[p.memeId]) {
        var flUiEn = enPack.FLAWS[p.memeId];
        if (flUiEn.pingMsg) pingMsg = flUiEn.pingMsg;
        if (flUiEn.roast) roastText = flUiEn.roast;
      }
    }

    return {
      msId: p.msId,
      isStory: !!p.isStory,
      isR1: !!p.isR1,
      isCrossCheck: !!p.isCrossCheck,
      title: title,
      authors: authorsText,
      abstract: abstractText,
      hasHiddenPrompt: !!p.hasHiddenPrompt,
      hiddenPromptText: hiddenPrompt,
      methods: methodsText,
      plotType: p.plotType,
      plotSeed: p.plotSeed,
      plotData: p.plotData || null,
      plotLang: msZh ? "zh" : "en",
      stats: statsText,
      code: {
        text: codeText,
        pingStatus: p.code.pingStatus,
        pingMsg: pingMsg
      },
      diffSummary: diffSummary,
      stickyNote: sticky,
      roast: roastText
    };
  }

  function getLocalizedMeme(state, memeId) {
    if (!memeId) return null;
    if (isEn(state) && EN() && EN().MEME_CODEX[memeId]) {
      return EN().MEME_CODEX[memeId];
    }
    return DATA.MEME_CODEX[memeId] || null;
  }

  function getLocalizedAch(state, achId) {
    var base = null;
    for (var i = 0; i < DATA.ACHIEVEMENTS.length; i++) {
      if (DATA.ACHIEVEMENTS[i].id === achId) {
        base = DATA.ACHIEVEMENTS[i];
        break;
      }
    }
    if (!base) return null;
    if (isEn(state) && EN() && EN().ACHIEVEMENTS[achId]) {
      return {
        id: base.id,
        icon: base.icon,
        name: EN().ACHIEVEMENTS[achId].name,
        desc: EN().ACHIEVEMENTS[achId].desc
      };
    }
    return base;
  }

  function checkAchievements(state) {
    state.achievements = state.achievements || {};
    var newlyIds = [];
    var codexCnt = 0;
    for (var k in state.unlockedCodex) {
      if (state.unlockedCodex[k] && DATA.MEME_CODEX[k]) codexCnt++;
    }

    function grant(id) {
      if (!state.achievements[id]) {
        state.achievements[id] = true;
        newlyIds.push(id);
      }
    }

    if (state.flags.first_sharp_hit) grant("first_blood");
    if (state.flags.accepted_cat_author) grant("cat_friend");
    if (state.flags.got_phd404_candy) grant("mercy_heart");
    if (state.flags.rejected_bigshot_tyrant) grant("anti_tyrant");
    if (state.flags.revenged_ex_pi) grant("revenge_pi");
    if (state.flags.defended_true_science) grant("true_science");
    if (state.rebuttalWins >= 3) grant("rebuttal_king");
    if (state.bestStreak >= 12) grant("streak_12");
    if (codexCnt >= 20) grant("codex_20");
    if (codexCnt >= 35) grant("codex_35");
    if (codexCnt >= 55) grant("codex_55");
    if (codexCnt >= 70) grant("codex_70");
    if (codexCnt >= 85) grant("codex_85");
    if (codexCnt >= 95) grant("codex_95");
    if (
      state.unlockedCodex &&
      (state.unlockedCodex.pixel_bat_sting ||
        state.unlockedCodex.cited_fake_sting_ref9 ||
        state.unlockedCodex.space_opera_organelle ||
        state.unlockedCodex.canine_editorial_board)
    ) {
      grant("sting_buster");
    }
    if (
      state.unlockedCodex &&
      (state.unlockedCodex.sorted_columns_independently ||
        state.unlockedCodex.transposed_matrix_pca ||
        state.unlockedCodex.bed_0based_offbyone ||
        state.unlockedCodex.unaligned_banana_phylo)
    ) {
      grant("bioinfo_surgeon");
    }
    if ((state.r1FakeCaught || 0) >= 3) grant("r1_hunter");
    if ((state.r1GoodPassed || 0) >= 1) grant("r1_fair_judge");
    if ((state.crossCaught || 0) >= 3) grant("cross_detective");
    if ((state.aiOverrides || 0) >= 1) grant("ai_skeptic");
    if (state.flags.cleared_day10) grant("day10_clear");
    if (state.flags.rejected_bigshot_tyrant && state.flags.double_rejected_bigshot) grant("double_slayer");
    if (state.flags.couped_corrupt_eic) grant("coup_leader");
    if (state.flags.cleared_day14) grant("day14_clear");
    if (state.mode === "endless" && state.impactFactor >= 10.0) grant("endless_q1");
    if (state.endlessBest && state.endlessBest.issues >= 5) grant("endless_issue5");

    return newlyIds;
  }

  function buyShopItem(state, itemId) {
    if (hasShopItem(state, itemId)) return false;
    var item = null;
    for (var i = 0; i < DATA.DESK_SHOP.length; i++) {
      if (DATA.DESK_SHOP[i].id === itemId) {
        item = DATA.DESK_SHOP[i];
        break;
      }
    }
    if (!item || state.money < item.cost) return false;

    state.money -= item.cost;
    state.ownedShop[itemId] = true;
    if (itemId === "auto_ping_bot") {
      state.linkPinged = true;
    } else if (itemId === "translator_vip") {
      state.msTranslated = true;
      state.autoTranslatePref = true;
    }
    playStampSound("cash", state.muted);
    saveGame(state);
    return true;
  }

  function pickRebuttalDuel(state, preferredId) {
    state.usedRebuttals = state.usedRebuttals || {};
    var duels = DATA.REBUTTAL_DUELS || [];
    var chosen = null;
    if (preferredId && !state.usedRebuttals[preferredId]) {
      for (var i = 0; i < duels.length; i++) {
        if (duels[i].id === preferredId) {
          chosen = duels[i];
          break;
        }
      }
    }
    if (!chosen) {
      var unused = [];
      for (var j = 0; j < duels.length; j++) {
        if (!state.usedRebuttals[duels[j].id]) unused.push(duels[j]);
      }
      if (unused.length === 0) {
        state.usedRebuttals = {};
        unused = duels.slice();
      }
      if (unused.length === 0) return null;
      chosen = pick(unused);
    }
    state.usedRebuttals[chosen.id] = true;
    var swapped = Math.random() < 0.5;
    return {
      id: chosen.id,
      swapped: swapped
    };
  }

  function getLocalizedRebuttalView(state, rebState) {
    if (!rebState) return null;
    var base = null;
    for (var i = 0; i < DATA.REBUTTAL_DUELS.length; i++) {
      if (DATA.REBUTTAL_DUELS[i].id === rebState.id) {
        base = DATA.REBUTTAL_DUELS[i];
        break;
      }
    }
    if (!base) return null;

    var enDuel = isEn(state) && EN() && EN().REBUTTAL_DUELS[base.id] ? EN().REBUTTAL_DUELS[base.id] : null;
    var opts = [
      {
        origIdx: 0,
        correct: base.options[0].correct,
        text: enDuel ? enDuel.options[0].text : base.options[0].text,
        feedback: enDuel ? enDuel.options[0].feedback : base.options[0].feedback
      },
      {
        origIdx: 1,
        correct: base.options[1].correct,
        text: enDuel ? enDuel.options[1].text : base.options[1].text,
        feedback: enDuel ? enDuel.options[1].feedback : base.options[1].feedback
      }
    ];
    if (rebState.swapped) opts.reverse();

    return {
      id: base.id,
      authorTag: enDuel ? enDuel.authorTag : base.authorTag,
      excuse: enDuel ? enDuel.excuse : base.excuse,
      options: opts
    };
  }

  function resolveRebuttalChoice(state, displayIdx) {
    if (!state.activeRebuttal) return null;
    var view = getLocalizedRebuttalView(state, state.activeRebuttal);
    var opt = view && view.options[displayIdx];
    if (!opt) return null;

    playStampSound("stamp", state.muted);
    var ifDelta = 0;
    var moneyDelta = 0;
    var moraleDelta = 0;

    if (opt.correct) {
      ifDelta = hasShopItem(state, "tenure_shield") ? 0.28 : 0.22;
      moneyDelta = 12;
      moraleDelta = 5;
      state.rebuttalWins = (state.rebuttalWins || 0) + 1;
    } else {
      ifDelta = -0.65;
      moneyDelta = -14;
      moraleDelta = -8;
    }

    state.impactFactor = Math.max(0, +(state.impactFactor + ifDelta).toFixed(2));
    state.money += moneyDelta;
    state.morale = Math.max(0, Math.min(100, state.morale + moraleDelta));
    updateEndlessBest(state);

    var newAchIds = checkAchievements(state);
    var rebId = state.activeRebuttal.id;
    var origIdx = opt.origIdx;
    state.activeRebuttal = null;
    state.rebuttalResult = {
      duelId: rebId,
      origIdx: origIdx,
      correct: opt.correct,
      ifDelta: ifDelta,
      moneyDelta: moneyDelta,
      moraleDelta: moraleDelta,
      newAchievementIds: newAchIds
    };
    saveGame(state);
    return state.rebuttalResult;
  }

  function fieldLabel(state, f) {
    if (isEn(state) && EN()) {
      return EN().UI.fieldLabels[f] || "Body";
    }
    var map = {
      abstract: "摘要 Abstract",
      methods: "方法 Methods",
      figure: "图表 Figure",
      stats: "统计检验 Stats",
      code: "开源声明 Code"
    };
    return map[f] || "正文";
  }

  function toggleFlagField(state, fieldName) {
    if (isDeskBlocked(state)) return;
    if (state.flaggedField === fieldName) {
      state.flaggedField = null;
    } else {
      state.flaggedField = fieldName;
      playStampSound("flag", state.muted);
    }
  }

  function toggleCtrlA(state) {
    if (isDeskBlocked(state)) return;
    state.ctrlAActive = !state.ctrlAActive;
    playStampSound("flag", state.muted);
  }

  function pingCodeLink(state) {
    if (isDeskBlocked(state)) return;
    state.linkPinged = true;
    playStampSound("flag", state.muted);
  }

  function stampPaper(state, decision) {
    if (!state.currentPaper || isDeskBlocked(state)) return null;
    playStampSound("stamp", state.muted);

    var p = state.currentPaper;
    state.totalReviewed += 1;

    var newlyUnlockedMemeId = null;
    if (p.memeId && decision === "reject" && !state.unlockedCodex[p.memeId]) {
      state.unlockedCodex[p.memeId] = true;
      newlyUnlockedMemeId = p.memeId;
    }

    var isCorrect = false;
    var sharpBonus = false;
    var ifDelta = 0;
    var moneyDelta = 0;
    var moraleDelta = 0;
    var outcomeKind = "";

    var hasStatBible = hasShopItem(state, "stat_bible");
    var hasEspresso = hasShopItem(state, "espresso_pro");
    var hasTenure = hasShopItem(state, "tenure_shield");
    var hasR1Lens = hasShopItem(state, "r1_diff_lens");
    var hasCrossBoard = hasShopItem(state, "cross_check_board");
    var modId = state.mode === "endless" ? state.endlessModifierId || "normal_flow" : "";

    if (p.isStory && p.customOutcome) {
      var branch = decision === "accept" ? p.customOutcome.onAccept : p.customOutcome.onReject;
      ifDelta = branch.ifDelta;
      moneyDelta = branch.moneyDelta;
      moraleDelta = branch.moraleDelta;
      if (branch.setFlag) state.flags[branch.setFlag] = true;

      if (hasTenure && moneyDelta < 0 && moraleDelta > 0) {
        moneyDelta = 0;
      }

      isCorrect = (p.isValid && decision === "accept") || (!p.isValid && decision === "reject");
      var hitFlaw =
        !p.isValid &&
        decision === "reject" &&
        (state.flaggedField === p.flawField || (p.altFlawField && state.flaggedField === p.altFlawField));

      if (hitFlaw) {
        sharpBonus = true;
        state.flags.first_sharp_hit = true;
        moneyDelta += hasStatBible ? 13 : 7;
        if (hasEspresso) moraleDelta += 3;
        if (hasCrossBoard) ifDelta = +(ifDelta + 0.1).toFixed(2);
      }
      if (p.isR1 && p.isValid && decision === "accept") {
        state.r1GoodPassed = (state.r1GoodPassed || 0) + 1;
      }
      if (p.isCrossCheck && hitFlaw) {
        state.crossCaught = (state.crossCaught || 0) + 1;
      }
      if (!p.isValid && decision === "reject" && p.rebuttalId && Math.random() < 0.7) {
        state.pendingRebuttal = pickRebuttalDuel(state, p.rebuttalId);
      }
      outcomeKind = decision === "accept" ? "story_accept" : "story_reject";
    } else {
      if (p.isValid && decision === "accept") {
        isCorrect = true;
        ifDelta = p.isR1 ? 0.25 : 0.18;
        moneyDelta = p.isR1 ? 16 : 13;
        moraleDelta = p.isR1 ? 4 : 2;
        if (p.isR1) {
          state.r1GoodPassed = (state.r1GoodPassed || 0) + 1;
          if (modId === "r1_tsunami") moraleDelta += 6;
        }
        outcomeKind = "clean_accept";
      } else if (!p.isValid && decision === "reject") {
        isCorrect = true;
        state.rejectCountSinceRebuttal = (state.rejectCountSinceRebuttal || 0) + 1;

        var exactHit =
          state.flaggedField === p.flawField || (p.altFlawField && state.flaggedField === p.altFlawField);
        if (exactHit) {
          sharpBonus = true;
          state.flags.first_sharp_hit = true;
          ifDelta = p.isCrossCheck ? 0.36 : 0.28;
          moneyDelta = 18 + (hasStatBible ? 6 : 0);
          moraleDelta = 4 + (hasEspresso ? 3 : 0);
          if (hasCrossBoard) ifDelta = +(ifDelta + 0.1).toFixed(2);
          if (modId === "grant_deadline") moneyDelta = Math.round(moneyDelta * 1.5);
          if (modId === "cross_check_storm") ifDelta = +(ifDelta * 1.35).toFixed(2);
          if (p.isCrossCheck) state.crossCaught = (state.crossCaught || 0) + 1;
          outcomeKind = "sharp_reject";
        } else {
          ifDelta = 0.06;
          moneyDelta = 8;
          moraleDelta = 1;
          outcomeKind = "blind_reject";
        }

        if (p.isR1) {
          state.r1FakeCaught = (state.r1FakeCaught || 0) + 1;
          if (hasR1Lens) moneyDelta += 5;
        }

        if (state.rejectCountSinceRebuttal >= 3 || (p.rebuttalId && state.rejectCountSinceRebuttal >= 2)) {
          state.rejectCountSinceRebuttal = 0;
          state.pendingRebuttal = pickRebuttalDuel(state, p.rebuttalId);
        }
      } else if (!p.isValid && decision === "accept") {
        isCorrect = false;
        ifDelta = modId === "q1_audit" ? -1.6 : -1.15;
        moneyDelta = -14;
        moraleDelta = -10;
        outcomeKind = "bad_accept";
        if (p.memeId && !state.unlockedCodex[p.memeId]) {
          state.unlockedCodex[p.memeId] = true;
          newlyUnlockedMemeId = p.memeId;
        }
      } else {
        isCorrect = false;
        ifDelta = -0.75;
        moneyDelta = -12;
        moraleDelta = -10;
        outcomeKind = "bad_reject";
      }
    }

    if (hasTenure && ifDelta > 0) {
      ifDelta = +(ifDelta * 1.25).toFixed(2);
    }

    if (isCorrect) {
      state.correctCount += 1;
      state.streak += 1;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;
      if (state.aiReview && state.aiReview.verdict !== decision) {
        state.aiOverrides = (state.aiOverrides || 0) + 1;
      }
    } else {
      state.streak = 0;
      if (state.mode === "endless") {
        state.issueErrors = (state.issueErrors || 0) + 1;
      }
    }

    state.impactFactor = Math.max(0, +(state.impactFactor + ifDelta).toFixed(2));
    state.money += moneyDelta;
    state.morale = Math.max(0, Math.min(100, state.morale + moraleDelta));
    updateEndlessBest(state);

    var newAchIds = checkAchievements(state);

    state.lastResult = {
      outcomeKind: outcomeKind,
      decision: decision,
      isCorrect: isCorrect,
      sharpBonus: sharpBonus,
      ifDelta: ifDelta,
      moneyDelta: moneyDelta,
      moraleDelta: moraleDelta,
      newlyUnlockedMemeId: newlyUnlockedMemeId,
      newAchievementIds: newAchIds,
      hasPendingRebuttal: !!state.pendingRebuttal
    };

    saveGame(state);
    return state.lastResult;
  }

  function pickNextEndlessModifier(currentId) {
    var mods = DATA.ENDLESS_MODIFIERS || [];
    var choices = [];
    for (var i = 0; i < mods.length; i++) {
      if (mods[i].id !== currentId) choices.push(mods[i]);
    }
    return (choices.length ? pick(choices) : mods[0]).id;
  }

  function pickNextEndlessPolicy(currentPolicyId, finishedIssue) {
    var list = DATA.ENDLESS_POLICIES || [];
    var activeOnly = [];
    var choices = [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id !== "policy_open") activeOnly.push(list[i]);
      if (list[i].id !== currentPolicyId) choices.push(list[i]);
    }
    // 第 1 期结束进入第 2 期时必挂一条硬性编辑部条令，第一时间体验 Papers, Please 动态条令变化！
    if (finishedIssue === 1 && activeOnly.length) {
      return pick(activeOnly).id;
    }
    return (choices.length ? pick(choices) : list[0]).id;
  }

  function advanceNext(state) {
    state.lastResult = null;
    state.rebuttalResult = null;

    if (state.pendingRebuttal) {
      state.activeRebuttal = state.pendingRebuttal;
      state.pendingRebuttal = null;
      saveGame(state);
      return;
    }

    if (state.impactFactor <= 0) {
      state.ending = { id: "delisted" };
      saveGame(state);
      return;
    }

    // 无尽季度模式：每 6 篇结算一期，扣期中开销、发完美出刊奖、晋升段位并抽取下期特刊词条！
    if (state.mode === "endless") {
      var perIssue = DATA.PAPERS_PER_ISSUE || 6;
      if (state.paperIndexInDay < perIssue) {
        state.paperIndexInDay += 1;
        prepareNextPaperOnDesk(state);
        saveGame(state);
        return;
      }

      var iss = state.endlessIssue || 1;
      var escal = Math.min(72, Math.floor((iss - 1) / 2) * 8);
      var baseRent = (DATA.ISSUE_BASE_RENT || 56) - (hasShopItem(state, "espresso_pro") ? 10 : 0);
      var issueRent = Math.max(20, baseRent + escal);
      state.money -= issueRent;

      var perfect = (state.issueErrors || 0) === 0;
      var perfIf = 0;
      var perfCash = 0;
      if (perfect) {
        perfIf = state.endlessModifierId === "q1_audit" ? 0.9 : 0.45;
        perfCash = state.endlessModifierId === "q1_audit" ? 28 : 20;
        state.impactFactor = +(state.impactFactor + perfIf).toFixed(2);
        state.money += perfCash;
      }

      updateEndlessBest(state, iss);
      var issNewAchs = checkAchievements(state);

      if (state.impactFactor <= 0) {
        state.ending = { id: "delisted" };
        saveGame(state);
        return;
      }
      if (state.money < 0) {
        state.ending = { id: "bankrupt" };
        saveGame(state);
        return;
      }

      var curTier = getJournalTier(state);
      var promoted = curTier.rank > (state.issueStartTierRank || 0);
      var nextModId = pickNextEndlessModifier(state.endlessModifierId);
      var nextPolId = pickNextEndlessPolicy(state.endlessPolicyId, iss);

      state.issueSummary = {
        finishedIssue: iss,
        rentPaid: issueRent,
        perfect: perfect,
        perfectIfBonus: perfIf,
        perfectCashBonus: perfCash,
        tierKey: curTier.key,
        promoted: promoted,
        nextModifierId: nextModId,
        nextPolicyId: nextPolId,
        newAchievementIds: issNewAchs
      };
      saveGame(state);
      return;
    }

    // 10 日主线战役模式
    if (state.paperIndexInDay < DATA.PAPERS_PER_DAY) {
      state.paperIndexInDay += 1;
      prepareNextPaperOnDesk(state);
      saveGame(state);
      return;
    }

    var butterflyKeys = [];
    var dayNewAchIds = [];
    var rent = getDailyLivingCost(state.day, state);
    state.money -= rent;

    if (state.day === 5 && state.flags.saved_phd404) {
      state.morale = Math.min(100, state.morale + 20);
      state.money += 15;
      state.flags.got_phd404_candy = true;
      dayNewAchIds = checkAchievements(state);
      butterflyKeys.push("phd404Candy");
    }

    if (state.day === 6 && state.flags.passed_bigshot_fraud) {
      state.impactFactor = Math.max(0, +(state.impactFactor - 1.3).toFixed(2));
      butterflyKeys.push("bigshotBacklash");
    }

    if (state.day === 10) {
      state.flags.cleared_day10 = true;
      if (state.flags.honored_r1_postdoc) {
        state.impactFactor = +(state.impactFactor + 0.7).toFixed(2);
        state.money += 20;
        butterflyKeys.push("reviserAward");
      }
      dayNewAchIds = dayNewAchIds.concat(checkAchievements(state));
    }

    if (state.day === 12) {
      if (state.flags.passed_nepotism_gift) {
        state.impactFactor = Math.max(0, +(state.impactFactor - 1.1).toFixed(2));
        butterflyKeys.push("nepotismBacklash");
      } else if (state.flags.rejected_nepotism_gift) {
        state.impactFactor = +(state.impactFactor + 0.8).toFixed(2);
        state.morale = Math.min(100, state.morale + 12);
        butterflyKeys.push("nepotismUnion");
      }
    }

    if (state.day === 13 && state.flags.joined_citation_cartel) {
      state.impactFactor = Math.max(0, +(state.impactFactor - 2.4).toFixed(2));
      butterflyKeys.push("cartelAudit");
    }

    if (state.impactFactor <= 0) {
      state.ending = { id: "delisted" };
      saveGame(state);
      return;
    }

    if (state.money < 0) {
      state.ending = { id: "bankrupt" };
      saveGame(state);
      return;
    }

    if (state.day >= DATA.MAX_DAYS) {
      state.flags.cleared_day14 = true;
      checkAchievements(state);
      state.ending = computeCampaignVictoryEnding(state);
      saveGame(state);
      return;
    }

    state.daySummary = {
      finishedDay: state.day,
      rentPaid: rent,
      nextDayRent: getDailyLivingCost(state.day + 1, state),
      butterflyKeys: butterflyKeys,
      newAchievementIds: dayNewAchIds
    };
    saveGame(state);
  }

  function startNextDayFromSummary(state) {
    if (!state.daySummary) return;
    state.day += 1;
    state.paperIndexInDay = 1;
    state.daySummary = null;
    prepareNextPaperOnDesk(state);
    saveGame(state);
  }

  function startNextIssueFromSummary(state) {
    if (!state.issueSummary) return;
    state.endlessIssue = (state.endlessIssue || 1) + 1;
    state.paperIndexInDay = 1;
    state.issueErrors = 0;
    state.endlessModifierId = state.issueSummary.nextModifierId || "normal_flow";
    state.endlessPolicyId = state.issueSummary.nextPolicyId || "policy_open";
    state.issueStartTierRank = getJournalTier(state).rank;
    state.issueSummary = null;
    prepareNextPaperOnDesk(state);
    saveGame(state);
  }

  function computeCampaignVictoryEnding(state) {
    if (state.flags.took_eic_puppet_throne) {
      return { id: "puppet_chief" };
    }
    if (
      (state.flags.couped_corrupt_eic || state.flags.defended_true_science || state.flags.defended_q1_finale) &&
      state.impactFactor >= 7.5 &&
      state.morale >= 75
    ) {
      return { id: "legend_editor" };
    }
    if (state.flags.took_papermill_bribe || state.flags.joined_citation_cartel || state.morale < 40) {
      return { id: "corrupt_mogul" };
    }
    return { id: "robin_hood" };
  }

  function getLocalizedEnding(state) {
    if (!state.ending) return null;
    var id = state.ending.id;
    if (isEn(state) && EN() && EN().ENDINGS[id]) {
      return {
        id: id,
        title: EN().ENDINGS[id].title,
        body: EN().ENDINGS[id].body
      };
    }
    var zhMap = {
      delisted: {
        title: "📉 结局：期刊被踢出 SCI 目录，编辑部原地解散",
        body: "由于放行了太多外星乱码通路图与批次效应水文，本刊正式被踢出 SCI 收录名单。不过好消息是，某野鸡掠夺性出版社高薪聘请你去当执行主编！"
      },
      bankrupt: {
        title: "🍜 结局：交不起房租的清高审稿人",
        body:
          "虽然你审稿兢兢业业，但微薄的审稿津贴终究没扛住每月暴涨的房租和日均三杯冰美式（当前余额 " +
          formatCash(state.money) +
          "）。你转行在大学城摆摊卖“Reviewer #2 手打柠檬茶”，专门给被拒稿的博士生免单第二杯。"
      },
      puppet_chief: {
        title: "🪑 隐藏暗黑结局：学术门阀新掌门（傀儡主编）",
        body:
          "第 14 天你悄悄给自家主编的 6 点过拟合水文盖下了绿章，顺理成章坐上了真皮主编大椅并收下 $150 金色降落伞（最终存款 " +
          formatCash(state.money) +
          "）。从今往后，换你给下一位满怀理想的 Reviewer #2 递加密小纸条了……"
      },
      legend_editor: {
        title: "👑 真结局：大义灭亲·改革派传奇铁面主编！",
        body:
          "14 天两周高强度审稿圆满收官！你二杀学阀、识破引用黑帮与 100 种学术奇观，甚至在终局当场桌拒了自家主编的匿名水文，被全体编委推举为清流新主编！本刊影响因子飙升至 IF " +
          state.impactFactor.toFixed(1) +
          "，现可携带全部存款与装备无缝进入【真·程序化无尽模式】！"
      },
      corrupt_mogul: {
        title: "🕶️ 黑色幽默结局：敛财有道的灰色特刊大亨",
        body:
          "你顺利熬过了 14 天两周考核并攒下了 " +
          formatCash(state.money) +
          " 巨款，但在金钱、门阀与互引黑帮面前多次睁一只眼闭一只眼。半年后你独立门户创办了《万能边缘显著期刊 (p = 0.09)》，赚得盆满钵满。"
      },
      robin_hood: {
        title: "🎓 温暖结局：科研寒冬里的温和守夜人",
        body:
          "恭喜完成 14 天两周审稿生涯（最终期刊 IF " +
          state.impactFactor.toFixed(1) +
          " | 存款 " +
          formatCash(state.money) +
          " | 良心 " +
          state.morale +
          "）！你在狠狠打击造假水文、关系挂名与敷衍返修的同时，也为艰难求生的诚实科研人留了一扇窗。现可带全套装备继续挑战【真·程序化无尽模式】！"
      }
    };
    return zhMap[id] || zhMap.robin_hood;
  }

  function saveGame(state) {
    try {
      if (typeof localStorage !== "undefined") {
        localStorage.setItem(SAVE_KEY, JSON.stringify(state));
      }
    } catch (e) {}
  }

  function loadGame() {
    try {
      if (typeof localStorage !== "undefined") {
        var raw = localStorage.getItem(SAVE_KEY);
        if (raw) {
          var parsed = JSON.parse(raw);
          if (parsed && parsed.currentPaper) {
            parsed.lang = parsed.lang || detectDefaultLang();
            parsed.ownedShop = parsed.ownedShop || {};
            parsed.achievements = parsed.achievements || {};
            parsed.usedRebuttals = parsed.usedRebuttals || {};
            parsed.usedR1Ids = parsed.usedR1Ids || {};
            parsed.usedCrossIds = parsed.usedCrossIds || {};
            parsed.usedEndlessEvents = parsed.usedEndlessEvents || {};
            parsed.supplyPurchases = parsed.supplyPurchases || {};
            parsed.flags = parsed.flags || {};
            parsed.unlockedCodex = parsed.unlockedCodex || {};
            parsed.endlessIssue = parsed.endlessIssue || 1;
            parsed.endlessModifierId = parsed.endlessModifierId || "normal_flow";
            parsed.endlessPolicyId = parsed.endlessPolicyId || "policy_open";
            parsed.endlessBest = parsed.endlessBest || { issues: 0, reviewed: 0, streak: 0, maxIf: 4.5 };
            parsed.reviewerName =
              parsed.reviewerName || (parsed.lang === "en" ? "Anon Reviewer #2" : "匿名 Reviewer #2");
            return parsed;
          }
        }
      }
    } catch (e) {}
    return createInitialState("campaign");
  }

  window.PapersGame.Engine = {
    createInitialState: createInitialState,
    continueIntoEndless: continueIntoEndless,
    isEn: isEn,
    formatCash: formatCash,
    isDeskBlocked: isDeskBlocked,
    getJournalTier: getJournalTier,
    getLocalizedModifier: getLocalizedModifier,
    getLocalizedPolicy: getLocalizedPolicy,
    getDailyLivingCost: getDailyLivingCost,
    getAiReviewCost: getAiReviewCost,
    getSupplyCost: getSupplyCost,
    buyEndlessSupply: buyEndlessSupply,
    toggleLang: toggleLang,
    toggleManuscriptTranslation: toggleManuscriptTranslation,
    requestAiReview: requestAiReview,
    getLocalizedAiReview: getLocalizedAiReview,
    getLocalizedPaperView: getLocalizedPaperView,
    getLocalizedMeme: getLocalizedMeme,
    getLocalizedAch: getLocalizedAch,
    getLocalizedRebuttalView: getLocalizedRebuttalView,
    getLocalizedEnding: getLocalizedEnding,
    hasShopItem: hasShopItem,
    buyShopItem: buyShopItem,
    resolveRebuttalChoice: resolveRebuttalChoice,
    toggleFlagField: toggleFlagField,
    toggleCtrlA: toggleCtrlA,
    pingCodeLink: pingCodeLink,
    stampPaper: stampPaper,
    advanceNext: advanceNext,
    startNextDayFromSummary: startNextDayFromSummary,
    startNextIssueFromSummary: startNextIssueFromSummary,
    saveGame: saveGame,
    loadGame: loadGame,
    fieldLabel: fieldLabel
  };
})();
