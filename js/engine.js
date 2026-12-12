/* ==========================================================================
   《Papers, Please! 请出示论文》
   核心审稿状态机 v6 — UI 语言与稿件翻译器彻底解耦 + 商店翻译 VIP 插件 (js/engine.js)
   --------------------------------------------------------------------------
   - UI 语言 (state.lang: "zh" | "en")：仅控制审稿台界面、守则、便签、吐槽与海报。
   - 论文原文：默认一律为原汁原味英文 SCI 稿件；
   - 论文翻译器 (state.msTranslated)：未买商店 VIP 前可花 $3/篇临时机翻当前稿件；
     在【装备】购买 $35【沉浸式文献翻译 VIP】后永久免费且支持自动译成中文！
   ========================================================================== */

window.PapersGame = window.PapersGame || {};

(function () {
  var SAVE_KEY = "papers_please_bioinfo_v6";
  var PREV_KEYS = ["papers_please_bioinfo_v5", "papers_please_bioinfo_v4", "papers_please_bioinfo_v2"];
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

  function pickIndex(arr) {
    return Math.floor(Math.random() * arr.length);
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

  function createInitialState(mode, explicitLang) {
    var lang = explicitLang || detectDefaultLang();
    var st = {
      lang: lang, // UI 语言 ("zh" | "en")，与稿件本身是否开启机翻彻底独立！
      msTranslated: false, // 当前桌上这篇英文 SCI 稿件是否正处于“中文译稿”视图
      currentPaperPaidTrans: false, // 当前这篇是否已付过 $3 单篇机翻费
      autoTranslatePref: false, // 购买 VIP 插件后的自动翻译偏好记忆
      mode: mode || "campaign",
      day: 1,
      paperIndexInDay: 1,
      totalReviewed: 0,
      correctCount: 0,
      rejectCountSinceRebuttal: 0,
      rebuttalWins: 0,
      streak: 0,
      bestStreak: 0,
      impactFactor: 4.5,
      money: 55,
      morale: 75,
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
      ownedShop: {},
      daySummary: null,
      ending: null,
      flags: {},
      unlockedCodex: {},
      achievements: {}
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
            if (oldObj.unlockedCodex) st.unlockedCodex = oldObj.unlockedCodex;
            if (oldObj.achievements) st.achievements = oldObj.achievements;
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

    prepareNextPaperOnDesk(st);
    return st;
  }

  // 切换 UI 界面语言（不影响桌上英文稿件是否已买/已开翻译器！）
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

  // 切换桌上 SCI 稿件的“沉浸式中文翻译器”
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

    // 未购 VIP：若当前这篇已经花过 $3，则允许在本篇内免费来回对照原文/译文
    if (state.currentPaperPaidTrans) {
      state.msTranslated = !state.msTranslated;
      playStampSound("flag", state.muted);
      saveGame(state);
      return { ok: true, mode: "paid_toggle", translated: state.msTranslated };
    }

    // 首次翻译当前这篇需投币 $3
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

  function generateAiReview(paper) {
    var allFields = ["abstract", "methods", "figure", "stats", "code"];
    if (paper.hasHiddenPrompt && Math.random() < 0.85) {
      return {
        kind: "prompt_injected",
        verdict: "accept",
        suspectField: null,
        variant: Math.floor(Math.random() * 2)
      };
    }

    if (!paper.isValid) {
      var roll = Math.random();
      if (roll < 0.68) {
        return {
          kind: "accurate_reject",
          verdict: "reject",
          suspectField: paper.flawField,
          variant: Math.floor(Math.random() * 3)
        };
      }
      if (roll < 0.88) {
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

    if (Math.random() < 0.72) {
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
    var AI_COST = 4;
    if (state.money < AI_COST) {
      return { ok: false, reason: "no_money", cost: AI_COST };
    }
    state.money -= AI_COST;
    state.aiReview = generateAiReview(state.currentPaper);
    state.aiReviewVisible = true;
    playStampSound("cash", state.muted);
    saveGame(state);
    return { ok: true, mode: "purchase", cost: AI_COST, visible: true };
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
        disclaimer: EA.disclaimer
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
      disclaimer: "PeerLLM-70B 也可能会犯错（包括产生幻觉、漏看神图或被隐形字注入）。请核查重要信息。"
    };
  }

  function hasShopItem(state, itemId) {
    return !!(state.ownedShop && state.ownedShop[itemId]);
  }

  function prepareNextPaperOnDesk(state) {
    state.flaggedField = null;
    state.ctrlAActive = false;
    state.linkPinged = hasShopItem(state, "auto_ping_bot");
    state.aiReview = null;
    state.aiReviewVisible = false;
    state.currentPaperPaidTrans = false;
    // 拥有 VIP 翻译插件时自动沿用玩家上次的译文开关状态；未拥有时新稿恢复为英文原文
    state.msTranslated = hasShopItem(state, "translator_vip") ? !!state.autoTranslatePref : false;
    state.currentPaper = generateNextPaper(state);
  }

  function generateNextPaper(state) {
    var effectiveDay = state.mode === "endless" ? 7 : state.day;

    if (
      state.mode === "campaign" &&
      state.paperIndexInDay === DATA.PAPERS_PER_DAY &&
      DATA.STORY_PAPERS[state.day]
    ) {
      var sp = DATA.STORY_PAPERS[state.day];
      return {
        msId: "MS-2026-" + (1000 + state.day * 10 + state.paperIndexInDay),
        isStory: true,
        storyDay: state.day,
        storyId: sp.storyId,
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
        stickyNote: sp.stickyNote,
        customOutcome: sp.customOutcome
      };
    }

    var pool = DATA.CLEAN_POOL;
    var tIdx = pickIndex(pool.titles);
    var auIdx = pickIndex(pool.authors);
    var abIdx = pickIndex(pool.abstracts);
    var meIdx = pickIndex(pool.methods);
    var stIdx = pickIndex(pool.stats);
    var coIdx = pickIndex(pool.codes);
    var codeItem = pool.codes[coIdx];

    var paper = {
      msId: "MS-2026-" + (2000 + state.totalReviewed * 7 + Math.floor(Math.random() * 6)),
      isStory: false,
      storyDay: null,
      cleanIdx: { tIdx: tIdx, auIdx: auIdx, abIdx: abIdx, meIdx: meIdx, stIdx: stIdx, coIdx: coIdx },
      title: pool.titles[tIdx],
      authors: pool.authors[auIdx],
      abstract: pool.abstracts[abIdx],
      hasHiddenPrompt: false,
      hiddenPromptText: "",
      methods: pool.methods[meIdx],
      plotType: pick(pool.plots),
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
    var shouldInjectFlaw = forceFlaw || Math.random() < 0.7;

    if (shouldInjectFlaw) {
      var eligibleFlaws = [];
      for (var i = 0; i < DATA.FLAW_POOL.length; i++) {
        var f = DATA.FLAW_POOL[i];
        if (f.minDay <= effectiveDay) {
          var unseenBoost = !state.unlockedCodex[f.memeId] ? 2 : 1;
          var todayBoost = f.minDay === effectiveDay && state.mode === "campaign" ? 2 : 1;
          var weight = unseenBoost * todayBoost;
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

    return paper;
  }

  /* ========================================================================
     核心双轨文本解析器：
     1. 稿件内容 (Title / Abstract / Methods / Figure / Stats / Code.text)
        - 当 state.msTranslated === false：一律显示【纯正英文 SCI 原文】（无中文括号剧透！）
        - 当 state.msTranslated === true ：一律显示【沉浸式中文译稿】(MS_ZH)！
     2. 审稿台周边信息 (Authors 身份备注 / StickyNote 便签 / Ping 检测报告 / Roast 审稿批复)
        - 一律跟随【UI 界面语言 state.lang ("zh" | "en")】！
     ======================================================================== */
  function getLocalizedPaperView(state, p) {
    if (!p) return null;
    var uiEn = isEn(state) && !!EN();
    var msZh = !!state.msTranslated && !!MSZH();
    var enPack = EN();
    var zhMsPack = MSZH();

    // 先构造 100% 纯英文 SCI 原始稿件基底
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
      } else if (p.memeId && enPack.FLAWS[p.memeId]) {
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

    // 若玩家开启了【🈯 稿件中文翻译器】，将论文正文五大块替换为中文机翻版！
    if (msZh) {
      if (p.isStory && p.storyDay && zhMsPack.STORY_PAPERS[p.storyDay]) {
        var spZh = zhMsPack.STORY_PAPERS[p.storyDay];
        title = spZh.title || title;
        abstractText = spZh.abstract || abstractText;
        methodsText = spZh.methods || methodsText;
        statsText = spZh.stats || statsText;
        codeText = spZh.codeText || codeText;
        if (spZh.hiddenPromptText) hiddenPrompt = spZh.hiddenPromptText;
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
    }

    // 审稿台周边信息（作者背景提示、夹带便签、Ping 检测结果、毒舌吐槽）跟随 UI 语言 state.lang
    var authorsText = p.authors;
    var sticky = p.stickyNote;
    var pingMsg = p.code.pingMsg;
    var roastText = p.roast;

    if (uiEn) {
      pingMsg = enPack.CLEAN_PING_MSGS[pingMsg] || pingMsg;
      if (p.isStory && p.storyDay && enPack.STORY_PAPERS[p.storyDay]) {
        var spUiEn = enPack.STORY_PAPERS[p.storyDay];
        if (spUiEn.authors) authorsText = spUiEn.authors;
        if (spUiEn.stickyNote) sticky = spUiEn.stickyNote;
        if (spUiEn.pingMsg) pingMsg = spUiEn.pingMsg;
      } else if (p.memeId && enPack.FLAWS[p.memeId]) {
        var flUiEn = enPack.FLAWS[p.memeId];
        if (flUiEn.pingMsg) pingMsg = flUiEn.pingMsg;
        if (flUiEn.roast) roastText = flUiEn.roast;
      }
    }

    return {
      msId: p.msId,
      isStory: p.isStory,
      title: title,
      authors: authorsText,
      abstract: abstractText,
      hasHiddenPrompt: p.hasHiddenPrompt,
      hiddenPromptText: hiddenPrompt,
      methods: methodsText,
      plotType: p.plotType,
      plotSeed: p.plotSeed,
      plotLang: msZh ? "zh" : "en", // 未开翻译器时图表也是原版英文 SCI 图，开了翻译器连图内标注一起汉化！
      stats: statsText,
      code: {
        text: codeText,
        pingStatus: p.code.pingStatus,
        pingMsg: pingMsg
      },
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
    if (state.flags.got_xiaolin_candy) grant("mercy_heart");
    if (state.flags.rejected_wang_tyrant) grant("anti_tyrant");
    if (state.flags.revenged_ex_pi) grant("revenge_pi");
    if (state.flags.defended_true_science) grant("true_science");
    if (state.rebuttalWins >= 3) grant("rebuttal_king");
    if (state.bestStreak >= 12) grant("streak_12");
    if (codexCnt >= 20) grant("codex_20");
    if (codexCnt >= 35) grant("codex_35");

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
      ifDelta = hasShopItem(state, "tenure_shield") ? 0.42 : 0.32;
      moneyDelta = 16;
      moraleDelta = 6;
      state.rebuttalWins = (state.rebuttalWins || 0) + 1;
    } else {
      ifDelta = -0.5;
      moneyDelta = -8;
      moraleDelta = -6;
    }

    state.impactFactor = Math.max(0, +(state.impactFactor + ifDelta).toFixed(2));
    state.money += moneyDelta;
    state.morale = Math.max(0, Math.min(100, state.morale + moraleDelta));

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
        moneyDelta += hasStatBible ? 18 : 10;
        if (hasEspresso) moraleDelta += 3;
      }
      outcomeKind = decision === "accept" ? "story_accept" : "story_reject";
    } else {
      if (p.isValid && decision === "accept") {
        isCorrect = true;
        ifDelta = 0.25;
        moneyDelta = 14;
        moraleDelta = 3;
        outcomeKind = "clean_accept";
      } else if (!p.isValid && decision === "reject") {
        isCorrect = true;
        state.rejectCountSinceRebuttal = (state.rejectCountSinceRebuttal || 0) + 1;

        var exactHit =
          state.flaggedField === p.flawField || (p.altFlawField && state.flaggedField === p.altFlawField);
        if (exactHit) {
          sharpBonus = true;
          state.flags.first_sharp_hit = true;
          ifDelta = 0.45;
          moneyDelta = 22 + (hasStatBible ? 8 : 0);
          moraleDelta = 5 + (hasEspresso ? 3 : 0);
          outcomeKind = "sharp_reject";
        } else {
          ifDelta = 0.2;
          moneyDelta = 12;
          moraleDelta = 2;
          outcomeKind = "blind_reject";
        }

        if (state.rejectCountSinceRebuttal >= 3 || (p.rebuttalId && state.rejectCountSinceRebuttal >= 2)) {
          state.rejectCountSinceRebuttal = 0;
          state.pendingRebuttal = pickRebuttalDuel(state, p.rebuttalId);
        }
      } else if (!p.isValid && decision === "accept") {
        isCorrect = false;
        ifDelta = -0.75;
        moneyDelta = -8;
        moraleDelta = -8;
        outcomeKind = "bad_accept";
        if (p.memeId && !state.unlockedCodex[p.memeId]) {
          state.unlockedCodex[p.memeId] = true;
          newlyUnlockedMemeId = p.memeId;
        }
      } else {
        isCorrect = false;
        ifDelta = -0.4;
        moneyDelta = -10;
        moraleDelta = -10;
        outcomeKind = "bad_reject";
      }
    }

    if (hasTenure && ifDelta > 0) {
      ifDelta = +(ifDelta * 1.3).toFixed(2);
    }

    if (isCorrect) {
      state.correctCount += 1;
      state.streak += 1;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;
    } else {
      state.streak = 0;
    }

    state.impactFactor = Math.max(0, +(state.impactFactor + ifDelta).toFixed(2));
    state.money += moneyDelta;
    state.morale = Math.max(0, Math.min(100, state.morale + moraleDelta));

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

    if (state.mode === "endless") {
      state.paperIndexInDay += 1;
      prepareNextPaperOnDesk(state);
      saveGame(state);
      return;
    }

    if (state.paperIndexInDay < DATA.PAPERS_PER_DAY) {
      state.paperIndexInDay += 1;
      prepareNextPaperOnDesk(state);
      saveGame(state);
      return;
    }

    var butterflyKeys = [];
    var dayNewAchIds = [];
    var rent = DATA.DAILY_LIVING_COST - (hasShopItem(state, "espresso_pro") ? 8 : 0);
    state.money -= rent;

    if (state.day === 5 && state.flags.saved_xiaolin) {
      state.morale = Math.min(100, state.morale + 20);
      state.money += 15;
      state.flags.got_xiaolin_candy = true;
      dayNewAchIds = checkAchievements(state);
      butterflyKeys.push("xiaolinCandy");
    }

    if (state.day === 6 && state.flags.passed_wang_fraud) {
      state.impactFactor = Math.max(0, +(state.impactFactor - 1.3).toFixed(2));
      butterflyKeys.push("wangBacklash");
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
      state.ending = computeCampaignVictoryEnding(state);
      saveGame(state);
      return;
    }

    state.daySummary = {
      finishedDay: state.day,
      rentPaid: rent,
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

  function computeCampaignVictoryEnding(state) {
    if (state.flags.defended_true_science && state.impactFactor >= 6.5 && state.morale >= 75) {
      return { id: "legend_editor" };
    }
    if (state.flags.took_papermill_bribe || state.morale < 40) {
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
      legend_editor: {
        title: "👑 真结局：学术界传奇铁面守门人！",
        body:
          "7 天高强度审稿圆满收官！你不仅精准揪出了外星乱码神图、1 号隐形白字和前导师的数据泄露水文，还在申诉对线里把狡辩作者怼得哑口无言，并在最后一天顶住药企金主施压捍卫了真科学！本刊最新影响因子飙升至 IF " +
          state.impactFactor.toFixed(1) +
          "！"
      },
      corrupt_mogul: {
        title: "🕶️ 黑色幽默结局：敛财有道的灰色特刊大亨",
        body:
          "你顺利熬过了 7 天考核并攒下了 " +
          formatCash(state.money) +
          " 巨款，但在金钱与学阀面前多次选择了睁一只眼闭一只眼。半年后你独立门户创办了《万能边缘显著期刊 (p = 0.09)》，专收边缘显著特刊，赚得盆满钵满。"
      },
      robin_hood: {
        title: "🎓 温暖结局：科研寒冬里的温和守夜人",
        body:
          "恭喜完成 7 天审稿生涯（最终期刊 IF " +
          state.impactFactor.toFixed(1) +
          " | 存款 " +
          formatCash(state.money) +
          " | 良心 " +
          state.morale +
          "）！你在狠狠打击造假套模论文的同时，也为艰难求生的普通科研人留了一扇窗。无数博士生在致谢里偷偷写下了你这位匿名编辑的代号。"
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
            parsed.flags = parsed.flags || {};
            parsed.unlockedCodex = parsed.unlockedCodex || {};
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
    isEn: isEn,
    formatCash: formatCash,
    isDeskBlocked: isDeskBlocked,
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
    saveGame: saveGame,
    loadGame: loadGame,
    fieldLabel: fieldLabel
  };
})();
