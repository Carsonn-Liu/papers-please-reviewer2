/* ==========================================================================
   《Papers, Please! 请出示论文》
   手机竖屏一屏交互层 v6 — UI 语言与稿件文献翻译器彻底独立 + 商店翻译 VIP (js/ui.js)
   ========================================================================== */

window.PapersGame = window.PapersGame || {};

(function () {
  var DATA = window.PapersGame.DATA;
  var Plots = window.PapersGame.Plots;
  var Poster = window.PapersGame.Poster;
  var Engine = window.PapersGame.Engine;

  var state = Engine.loadGame();
  var GUIDE_SEEN_KEY = "papers_reviewer2_seen_guide_v1";
  var activeDrawer = null; // null | "guide" | "rules" | "shop" | "codex" | "achievements" | "poster"
  var latestPosterUrl = "";
  var stampAnimTimer = null;

  function hasSeenGuide() {
    try {
      return typeof localStorage !== "undefined" && localStorage.getItem(GUIDE_SEEN_KEY) === "1";
    } catch (e) {
      return false;
    }
  }

  function markGuideSeen() {
    try {
      if (typeof localStorage !== "undefined") {
        localStorage.setItem(GUIDE_SEEN_KEY, "1");
      }
    } catch (e) {}
  }

  function $(id) {
    return document.getElementById(id);
  }

  function EN() {
    return window.PapersGame.I18N_EN;
  }

  function isEn() {
    return Engine.isEn(state) && !!EN();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function countUnlockedCodex() {
    var cnt = 0;
    for (var k in state.unlockedCodex) {
      if (state.unlockedCodex[k] && DATA.MEME_CODEX[k]) cnt++;
    }
    return cnt;
  }

  function totalCodexCount() {
    return Object.keys(DATA.MEME_CODEX).length;
  }

  function countUnlockedAchievements() {
    var cnt = 0;
    if (!state.achievements) return 0;
    for (var i = 0; i < DATA.ACHIEVEMENTS.length; i++) {
      if (state.achievements[DATA.ACHIEVEMENTS[i].id]) cnt++;
    }
    return cnt;
  }

  function getRuleObj(dayZeroIdx) {
    if (isEn() && EN().DAILY_RULES[dayZeroIdx]) {
      return EN().DAILY_RULES[dayZeroIdx];
    }
    return DATA.DAILY_RULES[dayZeroIdx];
  }

  function renderHud() {
    var en = isEn();
    var U = en ? EN().UI : null;

    document.documentElement.lang = en ? "en" : "zh-CN";
    document.title = en ? U.appTitle : "Papers, Please! 请出示论文 (Reviewer #2 Edition)";
    $("app-shell").classList.toggle("lang-en", en);

    // 顶栏按钮明确标注仅切换 UI 语言，与下方稿件翻译器完全独立
    $("btn-lang-label").textContent = en ? "UI:EN" : "UI:中";

    if (state.mode === "endless") {
      var tier = Engine.getJournalTier(state);
      var perIss = DATA.PAPERS_PER_ISSUE || 6;
      $("day-badge").textContent = en
        ? U.dayEndless(tier.label, state.endlessIssue || 1, state.paperIndexInDay, perIss)
        : "第" + (state.endlessIssue || 1) + "期 · " + tier.label + " (" + state.paperIndexInDay + "/" + perIss + ")";
    } else {
      $("day-badge").textContent = en
        ? U.dayCampaign(state.day, DATA.MAX_DAYS, state.paperIndexInDay, DATA.PAPERS_PER_DAY)
        : "Day " + state.day + "/" + DATA.MAX_DAYS + " · 稿 " + state.paperIndexInDay + "/" + DATA.PAPERS_PER_DAY;
    }

    $("hud-if-val").textContent = state.impactFactor.toFixed(1);
    $("hud-money-val").textContent = Engine.formatCash(state.money);
    $("hud-morale-val").textContent = String(state.morale);

    if (en && U.tooltips) {
      $("hud-if").title = U.tooltips.hudIf;
      $("hud-money").title = U.tooltips.hudMoney;
      $("hud-morale").title = U.tooltips.hudMorale;
      $("btn-lang").title = U.tooltips.btnLang;
      $("btn-trans-ms").title = U.tooltips.btnTransMs;
      $("btn-ctrl-a").title = U.tooltips.btnCtrlA;
      $("btn-ping-link").title = U.tooltips.btnPing;
      $("btn-ai-review").title = U.tooltips.btnAiReview;
      $("rule-ticker").title = U.tooltips.ruleTicker;
    } else {
      $("hud-if").title = "期刊影响因子 (IF)";
      $("hud-money").title = "编辑部存款 / 审稿津贴";
      $("hud-morale").title = "学术良心";
      $("btn-lang").title = "仅切换操作界面语言 (UI Language)";
      $("btn-trans-ms").title = "使用文献翻译器将英文 SCI 稿件译为中文（商店买 VIP 后永久免费自动译）";
      $("btn-ctrl-a").title = "查隐形字：全选高亮文本，揪出页缝里的 1 号白色隐形字";
      $("btn-ping-link").title = "核验链接：检测开源代码仓库与推荐审稿人邮箱是否真实";
      $("btn-ai-review").title = "花 $6 请 AI 审稿助手帮审一遍（但 AI 可能会产生幻觉或被隐形字忽悠）";
      $("rule-ticker").title = "点击展开完整红线手册";
    }

    $("btn-rules-label").textContent = en ? U.btnRules : "守则";
    $("btn-shop-label").textContent = en ? U.btnShop : "装备";
    $("btn-codex-label").textContent = countUnlockedCodex() + "/" + totalCodexCount();
    $("btn-poster-label").textContent = en ? U.btnPoster : "战绩";
    $("btn-sound").classList.toggle("btn-sound-muted", !!state.muted);

    var ruleSvg =
      '<svg class="ui-ico ico-rule" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 2h6v4H9z"/><path d="M9 11h6"/><path d="M9 15h4"/></svg>';
    if (state.mode === "endless") {
      var modObj = Engine.getLocalizedModifier(state);
      var polObj = Engine.getLocalizedPolicy(state);
      var hasMandate = polObj.id !== "policy_open";
      var ruleEl = $("rule-ticker");
      ruleEl.classList.toggle("policy-alert", hasMandate);
      if (hasMandate) {
        ruleEl.innerHTML =
          ruleSvg +
          '<strong style="color:#f87171">' +
          escapeHtml(en ? "MANDATE [" + polObj.badge + "]: " : "本期硬令【" + polObj.badge + "】：") +
          "</strong>" +
          escapeHtml(polObj.shortRule) +
          ' <span style="color:#fbbf24">(' +
          escapeHtml(modObj.badge) +
          ")</span>";
      } else {
        ruleEl.innerHTML =
          ruleSvg +
          "<strong>" +
          (en ? U.endlessRulePrefix : "本期特刊：") +
          "</strong>" +
          escapeHtml(modObj.shortTip) +
          " · " +
          escapeHtml(polObj.shortRule);
      }
    } else {
      $("rule-ticker").classList.remove("policy-alert");
      var ruleIdx = Math.min(DATA.DAILY_RULES.length - 1, state.day - 1);
      var r = getRuleObj(ruleIdx);
      $("rule-ticker").innerHTML =
        ruleSvg + "<strong>" + (en ? U.rulePrefix : "今日红线：") + "</strong>" + escapeHtml(r.shortTip);
    }

    // 1. 稿件翻译器按钮状态 (单篇 $3 临时机翻 vs 商店 $35 VIP 永久自动译)
    var transBtn = $("btn-trans-ms");
    var transLbl = $("btn-trans-label") || transBtn;
    var hasVip = Engine.hasShopItem(state, "translator_vip");
    transBtn.classList.toggle("active", !!state.msTranslated);
    if (hasVip) {
      transLbl.textContent = state.msTranslated
        ? en
          ? "VIP:ZH"
          : "VIP译中"
        : en
        ? "VIP:Orig"
        : "看原文";
    } else if (state.currentPaperPaidTrans) {
      transLbl.textContent = state.msTranslated
        ? en
          ? "ZH:ON"
          : "译文"
        : en
        ? "ZH:OFF"
        : "原文";
    } else {
      transLbl.textContent = en ? "ZH $3" : "翻译$3";
    }

    // 2. 查隐形字按钮（全选高亮检测页缝白字）
    var ctrlBtn = $("btn-ctrl-a");
    var ctrlLbl = $("btn-ctrl-a-label") || ctrlBtn;
    var hasUvAlert =
      Engine.hasShopItem(state, "uv_glasses") &&
      state.currentPaper &&
      state.currentPaper.hasHiddenPrompt &&
      !state.ctrlAActive;

    ctrlBtn.classList.toggle("active", !!state.ctrlAActive);
    ctrlBtn.classList.toggle("uv-alert", !!hasUvAlert);
    ctrlLbl.textContent = hasUvAlert
      ? en
        ? U.btnCtrlAAlert
        : "查隐字!"
      : en
      ? U.btnCtrlA
      : "查隐字";

    // 3. 核验链接按钮（检测代码仓库与审稿人邮箱）
    var pingBtn = $("btn-ping-link");
    var pingLbl = $("btn-ping-label") || pingBtn;
    pingBtn.classList.toggle("active", !!state.linkPinged);
    pingLbl.textContent = en ? U.btnPing : "验链接";

    // 4. AI 辅助审稿按钮（单篇 $4，微调卡 $2，AI 海啸特刊再半价）
    var aiBtn = $("btn-ai-review");
    var aiLbl = $("btn-ai-label") || aiBtn;
    var aiCost = Engine.getAiReviewCost(state);
    aiBtn.classList.toggle("active", !!(state.aiReview && state.aiReviewVisible));
    if (state.aiReview) {
      aiLbl.textContent = state.aiReviewVisible
        ? en
          ? U.btnAiOn
          : "AI:开"
        : en
        ? U.btnAiOff
        : "AI:关";
    } else {
      aiLbl.textContent = en ? "AI $" + aiCost : "AI审$" + aiCost;
    }

    // 底部双大印章文案
    $("lbl-reject-main").textContent = en ? U.btnRejectMain : "桌拒 REJECT";
    $("lbl-reject-sub").textContent = en ? U.btnRejectSub : "打回违规 / 水文";
    $("lbl-accept-main").textContent = en ? U.btnAcceptMain : "放行 PASS";
    $("lbl-accept-sub").textContent = en ? U.btnAcceptSub : "送审合规好文章";

    var ghBtn = $("btn-github");
    if (ghBtn) {
      ghBtn.title = en
        ? U.githubTooltip
        : "GitHub 开源仓库 · 欢迎 Star 或提交 PR 贡献新梗";
    }

    var toolsLbl = $("lbl-desk-tools");
    if (toolsLbl) toolsLbl.textContent = en ? "DESK INSPECTION TOOLS" : "桌面审稿核查工具";
    var navLbl = $("lbl-desk-nav");
    if (navLbl) navLbl.textContent = en ? "EDITORIAL ARCHIVE & SHOP" : "编辑部档案与商店";
    var kbdEl = $("kbd-hint");
    if (kbdEl) {
      kbdEl.textContent = en
        ? "Keys: 1–5 Flag · T Translate · H Reveal · V Verify · I AI · R Reject · P Pass"
        : "快捷键：1–5 圈证据 · T 翻译 · H 查隐字 · V 验链接 · I AI审 · R 桌拒 · P 放行";
    }
  }

  function renderPaper() {
    var rawP = state.currentPaper;
    if (!rawP) return;
    var en = isEn();
    var U = en ? EN().UI : null;
    var p = Engine.getLocalizedPaperView(state, rawP);
    var hasVip = Engine.hasShopItem(state, "translator_vip");

    var card = $("manuscript-paper");
    card.classList.toggle("ctrl-a-mode", !!state.ctrlAActive);

    // 刊头标注当前是英文原稿还是文献翻译器视图
    var brandEl = $("paper-journal-brand");
    if (state.msTranslated) {
      brandEl.textContent = hasVip
        ? en
          ? U.brandTranslatedVip
          : "沉浸式 VIP 中文译稿 (点顶栏可切英文原稿)"
        : en
        ? U.brandTranslatedSingle
        : "临时机翻中文视图 (-$3 · 商店买VIP可永久自动译)";
      brandEl.style.color = "#0b7285";
    } else {
      brandEl.textContent = "Annals of Bioinfo Border Control · SCI Original";
      brandEl.style.color = "#111";
    }

    var msHtml = escapeHtml(p.msId);
    if (p.isStory) msHtml += escapeHtml(en ? U.specialTag : " ★特殊投稿");
    if (p.isR1) msHtml += '<span class="ms-badge-r1">' + escapeHtml(en ? "↻R1 REV" : "↻R1 返修") + "</span>";
    if (p.isCrossCheck && Engine.hasShopItem(state, "cross_check_board")) {
      msHtml += '<span class="ms-badge-cross">' + escapeHtml(en ? "⚠CROSS-CHECK" : "⚠跨栏核对") + "</span>";
    }
    $("paper-ms-id").innerHTML = msHtml;
    $("paper-title").textContent = p.title;
    $("paper-authors").textContent = p.authors;

    var absTag = state.msTranslated ? "[摘要]" : "[Abstract]";
    var methTag = state.msTranslated ? "[方法]" : "[Methods]";
    var statTag = state.msTranslated ? "[统计]" : "[Stats]";
    var codeTag = state.msTranslated ? "[开源]" : "[Code]";

    var absHtml = '<span class="block-tag">' + absTag + '</span><span class="block-text">' + escapeHtml(p.abstract);
    if (p.hasHiddenPrompt) {
      absHtml += ' <span class="hidden-ai-prompt">' + escapeHtml(p.hiddenPromptText) + "</span>";
    }
    absHtml += "</span>";
    $("block-abstract").innerHTML = absHtml;

    $("block-methods").innerHTML =
      '<span class="block-tag">' + methTag + '</span><span class="block-text">' + escapeHtml(p.methods) + "</span>";

    // 图表内标注跟随稿件翻译器状态 p.plotLang，且支持无尽模式参数化动态图表 p.plotData！
    $("block-figure").innerHTML = Plots.renderPlot(p.plotType, p.plotSeed, p.plotLang, p.plotData);

    $("block-stats").innerHTML =
      '<span class="block-tag">' + statTag + '</span><span class="block-text">' + escapeHtml(p.stats) + "</span>";

    var pingHtml = "";
    if (state.linkPinged) {
      var cls = p.code.pingStatus === "ok" ? "ping-badge ping-ok" : "ping-badge ping-dead";
      pingHtml = '<span class="' + cls + '">' + escapeHtml(p.code.pingMsg) + "</span>";
    }
    $("block-code").innerHTML =
      '<span class="block-tag">' +
      codeTag +
      '</span><span class="block-text">' +
      escapeHtml(p.code.text) +
      "</span>" +
      pingHtml;

    var fields = ["abstract", "methods", "figure", "stats", "code"];
    for (var i = 0; i < fields.length; i++) {
      var f = fields[i];
      $("block-" + f).classList.toggle("flagged", state.flaggedField === f);
    }

    var r1LensEl = $("r1-lens-box");
    if (r1LensEl) {
      if (p.isR1 && p.diffSummary && Engine.hasShopItem(state, "r1_diff_lens")) {
        r1LensEl.classList.remove("hidden");
        r1LensEl.textContent = (en ? U.r1LensPrefix : "🔎【R1 改稿红字透视镜】") + p.diffSummary;
      } else {
        r1LensEl.classList.add("hidden");
        r1LensEl.textContent = "";
      }
    }

    var consEl = $("consultant-box");
    if (consEl) {
      if (state.consultantHint) {
        var ch = state.consultantHint;
        consEl.classList.remove("hidden");
        consEl.classList.toggle("is-reject", ch.verdict === "reject");
        var chTitle = en ? U.consultantTitle : "🎓 特邀统计顾问核验报告（100% 准确无幻觉）";
        var chBody =
          ch.verdict === "accept"
            ? en
              ? U.consultantPass
              : "核验结论：放行 PASS —— 本篇方法严谨扎实，未发现硬伤。"
            : en
            ? U.consultantReject(Engine.fieldLabel(state, ch.flawField))
            : "核验结论：桌拒 REJECT —— 已锁定实锤所在区块：【" + Engine.fieldLabel(state, ch.flawField) + "】！";
        consEl.innerHTML = "<div>" + escapeHtml(chTitle) + "</div><div style='font-weight:500;margin-top:2px'>" + escapeHtml(chBody) + "</div>";
      } else {
        consEl.classList.add("hidden");
        consEl.innerHTML = "";
      }
    }

    var aiBox = $("ai-review-box");
    var aiView = state.aiReview && state.aiReviewVisible ? Engine.getLocalizedAiReview(state) : null;
    if (aiView) {
      var aiSparkSvg =
        '<svg class="ui-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z"/></svg>';
      var aiInfoSvg =
        '<svg class="ui-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>';
      var vCls = aiView.verdict === "reject" ? "reject" : "accept";
      var warnHtml = aiView.injectionWarning
        ? '<div class="ai-inject-warn">' + escapeHtml(aiView.injectionWarning) + "</div>"
        : "";
      aiBox.classList.remove("hidden");
      aiBox.innerHTML =
        '<div class="ai-review-head">' +
        '<span class="ai-review-title">' +
        aiSparkSvg +
        escapeHtml(aiView.modelName) +
        "</span>" +
        '<span class="ai-verdict-pill ' +
        vCls +
        '">' +
        escapeHtml(aiView.verdictLabel) +
        "</span></div>" +
        '<div class="ai-review-body">' +
        escapeHtml(aiView.body) +
        "</div>" +
        warnHtml +
        '<div class="ai-review-disclaimer">' +
        aiInfoSvg +
        "<span>" +
        escapeHtml(aiView.disclaimer) +
        "</span></div>";
    } else {
      aiBox.classList.add("hidden");
      aiBox.innerHTML = "";
    }

    var noteBox = $("sticky-note-box");
    if (p.stickyNote) {
      noteBox.classList.remove("hidden");
      noteBox.textContent = p.stickyNote;
    } else {
      noteBox.classList.add("hidden");
    }

    var hintEl = $("evidence-hint");
    if (state.flaggedField) {
      var fLbl = Engine.fieldLabel(state, state.flaggedField);
      hintEl.className = "evidence-hint locked";
      hintEl.textContent = en
        ? U.hintLocked(fLbl)
        : "🔍 已圈出【" + fLbl + "】为可疑实锤！盖拒稿章触发精准打假奖金";
    } else {
      hintEl.className = "evidence-hint";
      hintEl.textContent = en
        ? U.hintIdle
        : !state.msTranslated && !hasVip
        ? "英文吃力可点上方【翻译$3】或去【装备】买永久翻译插件；点击可疑段落再盖章拿高额奖金"
        : "点击上方有问题的段落或图表可圈出证据，再盖底部印章";
    }
  }

  function renderAchievementBanners(achIds) {
    if (!achIds || !achIds.length) return "";
    var en = isEn();
    var U = en ? EN().UI : null;
    var html = "";
    for (var i = 0; i < achIds.length; i++) {
      var a = Engine.getLocalizedAch(state, achIds[i]);
      if (!a) continue;
      html +=
        '<div class="rule-list-item" style="border-left-color:#f59f00;margin-top:4px">' +
        (en
          ? "🏅 <strong>" + escapeHtml(U.newAchTitle(a.icon, a.name, a.desc).replace(/^🏅\s*/, "")) + "</strong>"
          : "🏅 <strong>解锁荣誉勋章：" +
            a.icon +
            "【" +
            escapeHtml(a.name) +
            "】</strong> — " +
            escapeHtml(a.desc)) +
        "</div>";
    }
    return html;
  }

  function formatLastResultCopy(r) {
    var en = isEn();
    var U = en ? EN().UI : null;
    var rawP = state.currentPaper;
    var pView = Engine.getLocalizedPaperView(state, rawP);
    var fld = rawP && rawP.flawField ? Engine.fieldLabel(state, rawP.flawField) : "";

    if (r.outcomeKind === "story_accept" || r.outcomeKind === "story_reject") {
      var isAcc = r.outcomeKind === "story_accept";
      var msg = "";
      if (en && rawP.storyDay && EN().STORY_PAPERS[rawP.storyDay]) {
        var spEn = EN().STORY_PAPERS[rawP.storyDay];
        msg = isAcc ? spEn.onAcceptMsg : spEn.onRejectMsg;
      } else if (en && rawP.eventId && EN().ENDLESS_EVENTS && EN().ENDLESS_EVENTS[rawP.eventId]) {
        var evEn = EN().ENDLESS_EVENTS[rawP.eventId];
        msg = isAcc ? evEn.onAcceptMsg : evEn.onRejectMsg;
      } else if (rawP.customOutcome) {
        msg = isAcc ? rawP.customOutcome.onAccept.msg : rawP.customOutcome.onReject.msg;
      }
      return {
        headline: en
          ? isAcc
            ? U.storyAcceptHeadline
            : U.storyRejectHeadline
          : isAcc
          ? "🟩 已盖章放行（特殊投稿抉择）"
          : "🟥 已盖章桌拒（特殊投稿抉择）",
        detail: msg + (r.sharpBonus ? (en ? U.storySharpSuffix : "（🔍 精准圈出破绽额外奖励！）") : "")
      };
    }

    if (r.outcomeKind === "clean_accept") {
      if (rawP && rawP.isR1 && pView.roast) {
        return {
          headline: en ? "✅ Honest R1 Revision Approved!" : "✅ 真诚 R1 返修验收通过！",
          detail: pView.roast
        };
      }
      return {
        headline: en ? U.cleanAcceptHeadline : "✅ 慧眼识珠！扎实生信好文顺利送审",
        detail: en ? U.cleanAcceptDetail : "方法严谨、图表真实、容器可复现。审稿费 +$14，期刊 IF 稳步上升！"
      };
    }
    if (r.outcomeKind === "sharp_reject") {
      return {
        headline: en ? U.sharpRejectHeadline : "🎯 精准打假暴击！(Sharp Reviewer #2)",
        detail:
          pView.roast +
          (en
            ? U.sharpRejectSuffix(r.moneyDelta)
            : "（准确锁定实锤，审稿费与打假奖金共 +$" + r.moneyDelta + "！）")
      };
    }
    if (r.outcomeKind === "blind_reject") {
      return {
        headline: en ? U.blindRejectHeadline : "🟥 拒稿正确（但未圈准具体实锤位置）",
        detail: en
          ? U.blindRejectDetail(fld, pView.roast)
          : "确实是问题稿！真正死穴在【" + fld + "】：" + pView.roast + "（下次盖红章前先点中有鬼的那一栏可多拿打假奖金）"
      };
    }
    if (r.outcomeKind === "bad_accept") {
      return {
        headline: en ? U.badAcceptHeadline : "💥 审稿事故！你把造假/翻车水文放进去了！",
        detail: en
          ? "PubPeer sleuths tore apart [" +
            fld +
            "] within an hour: " +
            pView.roast +
            " (Journal IF " +
            r.ifDelta +
            ", penalty -$14!)"
          : "PubPeer 网友连夜挂出了这篇的【" +
            fld +
            "】：" +
            pView.roast +
            "（期刊 IF " +
            r.ifDelta +
            "，倒扣失职罚金 $14！）"
      };
    }
    if (rawP && rawP.isR1 && pView.roast) {
      return {
        headline: en ? "😱 Wrongful Reject on an Honest R1!" : "😱 冤案！你把一篇老实改好的 R1 返修稿误杀了！",
        detail:
          pView.roast +
          (en
            ? " (The authors actually fixed every Round-1 issue—Chief fined you -$12!)"
            : "（作者这次是真老实按你意见改好了，结果你闭着眼拒了！主编扣了你 $12 绩效！）")
      };
    }
    return {
      headline: en ? U.badRejectHeadline : "冤案！你把一篇严谨的好文章误拒了！",
      detail: en
        ? U.badRejectDetail
        : "作者转头投去隔壁竞争期刊并拿下了高引封面，主编痛心疾首扣了你 $12 绩效！"
    };
  }

  function renderPosterDrawer(overlay, titleEl, bodyEl) {
    var en = isEn();
    var U = en ? EN().UI : null;
    overlay.classList.remove("hidden");
    titleEl.textContent = en ? U.posterModalTitle : "📸 Reviewer #2 审稿战绩鉴定卡";
    latestPosterUrl = Poster.generatePosterDataUrl(state);

    var backLabel = state.ending
      ? en
        ? U.btnBackEnding
        : "← 返回通关结局画面"
      : en
      ? "← " + U.btnBackDesk
      : "← 返回审稿桌继续盖章";

    bodyEl.innerHTML =
      '<div class="nick-input-row">' +
      '<input id="reviewer-nick-input" class="nick-input" maxlength="20" placeholder="' +
      escapeHtml(en ? U.nickPlaceholder : "输入你的审稿官花名 / 实验室代号") +
      '" value="' +
      escapeHtml(state.reviewerName || (en ? "Anon Reviewer #2" : "匿名 Reviewer #2")) +
      '" />' +
      '<button class="btn-hud" style="padding:7px 10px" data-act="apply-nick">' +
      (en ? U.btnApplyNick : "印上署名") +
      "</button></div>" +
      '<div class="poster-preview-wrap">' +
      '<div class="poster-save-tip">' +
      escapeHtml(
        en ? U.posterSaveTip : "📱 手机端直接【长按下方海报图片】即可保存到相册发微信群/小红书！"
      ) +
      "</div>" +
      '<img id="poster-img-el" class="poster-preview-img" src="' +
      latestPosterUrl +
      '" alt="Reviewer #2 Verdict Card" />' +
      "</div>" +
      '<div class="poster-btn-row">' +
      '<button class="btn-action-wide" style="background:#d97706" data-act="share-poster">' +
      (en ? U.btnSharePoster : "📤 调用手机分享") +
      "</button>" +
      '<button class="btn-action-wide" style="background:#0284c7" data-act="download-poster">' +
      (en ? U.btnDownloadPoster : "💾 下载高清 PNG") +
      "</button></div>" +
      '<button class="btn-action-wide" style="background:#4f46e5" data-act="copy-caption">' +
      (en ? U.btnCopyPostText : "📋 一键复制小红书 / 微信群晒单文案") +
      "</button>" +
      '<button class="btn-action-wide" style="background:#334155" data-act="close-drawer">' +
      backLabel +
      "</button>";
  }

  function renderModals() {
    var en = isEn();
    var U = en ? EN().UI : null;
    var overlay = $("overlay-modal");
    var titleEl = $("modal-title");
    var bodyEl = $("modal-body");

    if (activeDrawer === "poster") {
      renderPosterDrawer(overlay, titleEl, bodyEl);
      return;
    }

    if (state.ending) {
      var endView = Engine.getLocalizedEnding(state);
      var isCampaignWin =
        state.mode === "campaign" &&
        (state.ending.id === "legend_editor" ||
          state.ending.id === "corrupt_mogul" ||
          state.ending.id === "robin_hood" ||
          state.ending.id === "puppet_chief");
      var bestLineHtml = "";
      if (state.endlessBest && state.endlessBest.reviewed > 0) {
        var eb = state.endlessBest;
        bestLineHtml =
          '<div class="rule-list-item" style="border-left-color:#38bdf8;margin-top:4px;font-size:12px">' +
          escapeHtml(
            en
              ? U.issueBestLine(eb)
              : "🏆 无尽历史最佳：" +
                  eb.issues +
                  " 期 · " +
                  eb.reviewed +
                  " 篇 · 最高 " +
                  eb.streak +
                  " 连对 · 峰值 IF " +
                  eb.maxIf.toFixed(1)
          ) +
          "</div>";
      }
      var promoteBtnHtml = isCampaignWin
        ? '<button class="btn-action-wide" style="background:linear-gradient(90deg,#0f766e,#0284c7)" data-act="continue-endless">' +
          (en ? U.btnContinueEndlessCTA : "♾️ 升任常驻编委：带当前存款与装备无缝进入无尽模式 →") +
          "</button>"
        : "";
      overlay.classList.remove("hidden");
      titleEl.textContent = endView.title;
      bodyEl.innerHTML =
        '<p style="font-size:13.5px;line-height:1.65;color:#e2e8f0">' +
        escapeHtml(endView.body) +
        "</p>" +
        '<div class="rule-list-item" style="margin-top:4px">' +
        (en
          ? U.endingStatsLine(
              state.totalReviewed,
              state.bestStreak,
              state.rebuttalWins || 0,
              countUnlockedCodex(),
              totalCodexCount()
            )
          : "📊 战绩：审阅 <strong>" +
            state.totalReviewed +
            "</strong> 篇 | 最高连对 <strong>" +
            state.bestStreak +
            "</strong> | Rebuttal 怼赢 <strong>" +
            (state.rebuttalWins || 0) +
            "</strong> 场 | 真梗图鉴 <strong>" +
            countUnlockedCodex() +
            "/" +
            totalCodexCount() +
            "</strong>") +
        "</div>" +
        bestLineHtml +
        '<div style="display:flex;flex-direction:column;gap:8px;margin-top:8px">' +
        promoteBtnHtml +
        '<button class="btn-action-wide" style="background:linear-gradient(90deg,#d97706,#e8590c)" data-act="open-poster">' +
        (en ? U.btnGenPosterCTA : "📸 一键生成“Reviewer #2 审稿战绩鉴定卡”海报") +
        "</button>" +
        '<button class="btn-action-wide" data-act="new-campaign">' +
        (en ? U.btnRestartCampaignCTA : "📖 重新开启 14 日两周战役（保留图鉴与勋章）") +
        "</button>" +
        '<button class="btn-action-wide" style="background:#0f766e" data-act="new-endless">' +
        (en ? U.btnGoEndlessCTA : "♾️ 全新开局：无尽季度加班模式") +
        "</button></div>";
      return;
    }

    if (state.lastResult) {
      var r = state.lastResult;
      var copy = formatLastResultCopy(r);
      overlay.classList.remove("hidden");
      titleEl.textContent = copy.headline;

      var deltaStr = en
        ? U.deltaLine(r.ifDelta, r.moneyDelta, r.moraleDelta)
        : "期刊 IF " +
          (r.ifDelta >= 0 ? "+" : "") +
          r.ifDelta +
          "  |  经费 " +
          (r.moneyDelta >= 0 ? "+$" : "-$") +
          Math.abs(r.moneyDelta) +
          "  |  良心 " +
          (r.moraleDelta >= 0 ? "+" : "") +
          r.moraleDelta;

      var codexBanner = "";
      if (r.newlyUnlockedMemeId) {
        var mObj = Engine.getLocalizedMeme(state, r.newlyUnlockedMemeId);
        if (mObj) {
          codexBanner =
            '<div class="rule-list-item" style="border-left-color:#38bdf8;margin-top:4px">' +
            "<strong>" +
            escapeHtml(en ? U.newCodexTitle(mObj.name) : "🏆 解锁新图鉴：【" + mObj.name + "】") +
            "</strong><br/>" +
            '<span style="font-size:11.5px;color:#94a3b8">' +
            escapeHtml(mObj.origin) +
            "</span></div>";
        }
      }

      var nextBtnText = r.hasPendingRebuttal
        ? en
          ? U.btnRebuttalIncoming
          : "📨 等等！被拒作者发来了不服气申诉信 →"
        : en
        ? U.btnNextPaper
        : "下一篇稿件 →";

      var endlessShareBtn =
        state.mode === "endless" && state.totalReviewed >= 3 && !r.hasPendingRebuttal
          ? '<button class="btn-action-wide" style="background:#b45309;margin-top:4px" data-act="open-poster">' +
            (en ? U.btnEndlessCard : "📸 生成当前无尽战绩鉴定卡") +
            "</button>"
          : "";

      bodyEl.innerHTML =
        '<p style="font-size:13.5px;line-height:1.6;color:#f1f5f9">' +
        escapeHtml(copy.detail) +
        "</p>" +
        '<div style="font-family:var(--font-mono);font-size:12px;color:#fbbf24;background:#1f262e;padding:7px 10px;border-radius:5px">' +
        escapeHtml(deltaStr) +
        "</div>" +
        codexBanner +
        renderAchievementBanners(r.newAchievementIds) +
        '<button class="btn-action-wide" style="margin-top:6px;' +
        (r.hasPendingRebuttal ? "background:#dc2626" : "") +
        '" data-act="next-paper">' +
        nextBtnText +
        "</button>" +
        endlessShareBtn;
      return;
    }

    if (state.activeRebuttal) {
      var duel = Engine.getLocalizedRebuttalView(state, state.activeRebuttal);
      var hasBible = Engine.hasShopItem(state, "stat_bible");
      overlay.classList.remove("hidden");
      titleEl.textContent = en ? U.rebuttalModalTitle : "📨 作者不服气发来 Rebuttal 申诉信！";

      var optsHtml = '<div style="display:flex;flex-direction:column;gap:8px;margin-top:4px">';
      for (var o = 0; o < duel.options.length; o++) {
        var opt = duel.options[o];
        var bibleTag =
          hasBible && opt.correct
            ? '<span style="color:#fbbf24;font-weight:700">' +
              (en ? U.bibleHintTag : "[📕红宝书推荐暴击] ") +
              "</span>"
            : "";
        optsHtml +=
          '<button class="btn-rebuttal-opt" data-rebuttal-idx="' +
          o +
          '">' +
          bibleTag +
          escapeHtml(opt.text) +
          "</button>";
      }
      optsHtml += "</div>";

      bodyEl.innerHTML =
        '<div style="font-size:12px;color:#fca5a5;font-weight:700">' +
        (en ? U.rebuttalFrom : "申诉人：") +
        escapeHtml(duel.authorTag) +
        "</div>" +
        '<div class="rule-list-item" style="border-left-color:#ef4444;background:#241a1d;color:#fde8e8">' +
        escapeHtml(duel.excuse) +
        "</div>" +
        '<div style="font-size:12px;color:#94a3b8">' +
        (en ? U.rebuttalPrompt : "请选择你的 Reviewer #2 回怼批复：") +
        "</div>" +
        optsHtml;
      return;
    }

    if (state.rebuttalResult) {
      var rr = state.rebuttalResult;
      var fbText = "";
      if (en && EN().REBUTTAL_DUELS[rr.duelId]) {
        fbText = EN().REBUTTAL_DUELS[rr.duelId].options[rr.origIdx].feedback;
      } else {
        for (var dIdx = 0; dIdx < DATA.REBUTTAL_DUELS.length; dIdx++) {
          if (DATA.REBUTTAL_DUELS[dIdx].id === rr.duelId) {
            fbText = DATA.REBUTTAL_DUELS[dIdx].options[rr.origIdx].feedback;
            break;
          }
        }
      }
      var rebDeltaStr = en
        ? U.deltaLine(rr.ifDelta, rr.moneyDelta, rr.moraleDelta)
        : "期刊 IF " +
          (rr.ifDelta >= 0 ? "+" : "") +
          rr.ifDelta +
          "  |  经费 " +
          (rr.moneyDelta >= 0 ? "+$" : "-$") +
          Math.abs(rr.moneyDelta) +
          "  |  良心 " +
          (rr.moraleDelta >= 0 ? "+" : "") +
          rr.moraleDelta;

      overlay.classList.remove("hidden");
      titleEl.textContent = rr.correct
        ? en
          ? U.rebuttalWinTitle
          : "🔥 回怼暴击！作者哑口无言撤回申诉"
        : en
        ? U.rebuttalLoseTitle
        : "💦 被作者绕进去了！申诉翻车";
      bodyEl.innerHTML =
        '<p style="font-size:13.5px;line-height:1.6;color:#f1f5f9">' +
        escapeHtml(fbText) +
        "</p>" +
        '<div style="font-family:var(--font-mono);font-size:12px;color:#fbbf24;background:#1f262e;padding:7px 10px;border-radius:5px">' +
        escapeHtml(rebDeltaStr) +
        "</div>" +
        renderAchievementBanners(rr.newAchievementIds) +
        '<button class="btn-action-wide" style="margin-top:6px" data-act="next-paper">' +
        (en ? U.btnAfterRebuttal : "继续审下一篇稿件 →") +
        "</button>";
      return;
    }

    if (activeDrawer === "guide") {
      overlay.classList.remove("hidden");
      var G = en && EN().GUIDE ? EN().GUIDE : null;
      titleEl.textContent = G ? G.modalTitle : "审稿人入职指南 · 玩法说明";

      var icoGlobe = '<svg class="ui-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19"/><path d="M12 2.5a14 14 0 0 1 0 19 14 14 0 0 1 0-19"/></svg>';
      var icoTrans = '<svg class="ui-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>';
      var icoReveal = '<svg class="ui-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M6.5 12s2.2-3.5 5.5-3.5S17.5 12 17.5 12s-2.2 3.5-5.5 3.5S6.5 12 6.5 12z"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/></svg>';
      var icoVerify = '<svg class="ui-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';
      var icoAi = '<svg class="ui-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z"/></svg>';
      var icoIf = '<svg class="ui-ico ico-if" viewBox="0 0 24 24" aria-hidden="true"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>';
      var icoMoney = '<svg class="ui-ico ico-money" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M15 9.5a2.5 2.5 0 0 0-2.5-2h-1a2.2 2.2 0 0 0 0 4.4h1a2.2 2.2 0 0 1 0 4.4h-1A2.5 2.5 0 0 1 9 14.5"/><path d="M12 5.5v13"/></svg>';
      var icoMorale = '<svg class="ui-ico ico-morale" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>';

      bodyEl.innerHTML =
        '<div class="guide-top-bar">' +
        '<span class="guide-stamp-tag">' +
        escapeHtml(G ? G.stampTag : "编辑部报到 · REVIEWER #2") +
        "</span>" +
        '<button class="btn-hud" data-act="toggle-guide-lang">' +
        icoGlobe +
        "<span>" +
        escapeHtml(G ? G.switchLangBtn : "Switch to English") +
        "</span></button></div>" +
        '<div class="guide-lead">' +
        escapeHtml(
          G
            ? G.lead
            : "欢迎坐上传说中的 Reviewer #2 工位！接下来 14 天两周任期（通关可无缝进入真·程序化无尽模式），你要审查每一篇投稿：揪出 80 种学术奇观、造假神图、敷衍返修与关系户挂名，同时把扎实的好研究放进外审。"
        ) +
        "</div>" +
        '<div class="guide-steps">' +
        '<div class="guide-step"><span class="guide-step-num">1</span><div class="guide-step-body">' +
        '<div class="guide-step-title">' +
        escapeHtml(G ? G.s1Title : "点选可疑区块，圈出实锤证据") +
        "</div>" +
        '<div class="guide-step-desc">' +
        escapeHtml(
          G
            ? G.s1Desc
            : "每篇稿件分为 摘要 / 方法 / 图表 / 统计 / 开源 五块。先点击你认为有鬼的区块（亮黄框锁定）再拒稿，可拿高额精准打假奖金！"
        ) +
        "</div></div></div>" +
        '<div class="guide-step"><span class="guide-step-num">2</span><div class="guide-step-body">' +
        '<div class="guide-step-title">' +
        escapeHtml(G ? G.s2Title : "盖下桌拒或放行大印章") +
        "</div>" +
        '<div class="guide-step-desc">' +
        escapeHtml(
          G
            ? G.s2Desc
            : "底部红章【桌拒 REJECT】打回造假/违规稿，绿章【放行 PASS】送审合规文章。放过水文会暴跌期刊 IF 并罚钱，错杀好文也会被主编扣薪。"
        ) +
        "</div></div></div>" +
        '<div class="guide-step"><span class="guide-step-num">3</span><div class="guide-step-body">' +
        '<div class="guide-step-title">' +
        escapeHtml(G ? G.s3Title : "善用顶部四件核查工具") +
        "</div>" +
        '<div class="guide-tools-list">' +
        '<div class="guide-tool-row"><span class="guide-tool-pill">' +
        icoTrans +
        escapeHtml(G ? G.tTransPill : "翻译$3") +
        "</span><span>" +
        escapeHtml(G ? G.tTransDesc : "将英文原稿及图表译成中文（商店买 VIP 后永久免费）。") +
        "</span></div>" +
        '<div class="guide-tool-row"><span class="guide-tool-pill">' +
        icoReveal +
        escapeHtml(G ? G.tRevealPill : "查隐字") +
        "</span><span>" +
        escapeHtml(G ? G.tRevealDesc : "全选高亮页面，揪出页缝里 1 号白色隐形字。") +
        "</span></div>" +
        '<div class="guide-tool-row"><span class="guide-tool-pill">' +
        icoVerify +
        escapeHtml(G ? G.tVerifyPill : "验链接") +
        "</span><span>" +
        escapeHtml(G ? G.tVerifyDesc : "检测开源仓库与推荐审稿人邮箱是否造假。") +
        "</span></div>" +
        '<div class="guide-tool-row"><span class="guide-tool-pill" style="border-color:#6366f1;color:#c7d2fe">' +
        icoAi +
        escapeHtml(G ? G.tAiPill : "AI审$6") +
        "</span><span>" +
        escapeHtml(G ? G.tAiDesc : "花 $6 请 AI 帮你预审（注意：AI 也会产生幻觉或被隐形字忽悠）。") +
        "</span></div>" +
        "</div></div></div></div>" +
        '<div class="guide-stats-row">' +
        '<div class="guide-stat-chip"><div class="guide-stat-head">' +
        icoIf +
        escapeHtml(G ? G.statIfTitle : "影响因子 IF") +
        "</div><div>" +
        escapeHtml(G ? G.statIfDesc : "归零即被踢出 SCI") +
        "</div></div>" +
        '<div class="guide-stat-chip"><div class="guide-stat-head">' +
        icoMoney +
        escapeHtml(G ? G.statCashTitle : "存款 $") +
        "</div><div>" +
        escapeHtml(G ? G.statCashDesc : "每日 -$26~36 房租通胀") +
        "</div></div>" +
        '<div class="guide-stat-chip"><div class="guide-stat-head">' +
        icoMorale +
        escapeHtml(G ? G.statMoraleTitle : "学术良心") +
        "</div><div>" +
        escapeHtml(G ? G.statMoraleDesc : "影响 6 种大结局") +
        "</div></div></div>" +
        '<button class="btn-action-wide btn-guide-start" data-act="dismiss-guide">' +
        escapeHtml(G ? G.btnStart : "打卡上班 · 开始审稿 →") +
        "</button>" +
        '<a class="guide-oss-link" href="https://github.com/Carsonn-Liu/papers-please-reviewer2" target="_blank" rel="noopener noreferrer">' +
        '<svg class="ui-ico ico-github" style="width:14px;height:14px" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0 1 12 6.95c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2z"/></svg>' +
        escapeHtml(en ? U.githubGuideLink : "开源仓库 · 欢迎来 GitHub 逛逛或提 PR 贡献新梗 ↗") +
        "</a>";
      return;
    }

    if (activeDrawer === "shop") {
      overlay.classList.remove("hidden");
      var formattedCash = Engine.formatCash(state.money);
      titleEl.textContent = en ? U.shopTitle(formattedCash) : "🛒 编辑部黑科技装备店 (存款 " + formattedCash + ")";
      var sHtml = "";

      if (state.mode === "endless" && DATA.ENDLESS_SUPPLIES && DATA.ENDLESS_SUPPLIES.length) {
        sHtml +=
          '<div class="shop-section-title">' +
          escapeHtml(en ? U.shopSuppliesHeader : "⚡ 无尽期中补给品（可重复采购）") +
          '</div><div class="codex-grid" style="margin-bottom:8px">';
        for (var sp = 0; sp < DATA.ENDLESS_SUPPLIES.length; sp++) {
          var sup = DATA.ENDLESS_SUPPLIES[sp];
          var enSup = en && EN().ENDLESS_SUPPLIES && EN().ENDLESS_SUPPLIES[sup.id] ? EN().ENDLESS_SUPPLIES[sup.id] : sup;
          var supCost = Engine.getSupplyCost(state, sup.id);
          var consBlocked =
            sup.id === "supply_stat_consultant" &&
            (Engine.isDeskBlocked(state) || !state.currentPaper || !!state.consultantHint);
          var canSup = !consBlocked && state.money >= supCost;
          var supBtnText = consBlocked
            ? en
              ? "Return to Desk First"
              : "审稿桌可用 / 本篇已用"
            : state.money >= supCost
            ? en
              ? U.supplyBuyBtn(supCost)
              : "立即采购 (-$" + supCost + ")"
            : en
            ? U.shopPoorBtn
            : "存款不足";
          sHtml +=
            '<div class="codex-item" style="border-color:#0f766e">' +
            '<div style="display:flex;justify-content:space-between;align-items:center">' +
            '<strong style="color:#5eead4;font-size:13px">' +
            escapeHtml(enSup.name) +
            "</strong>" +
            '<span style="font-family:var(--font-mono);color:#fbbf24;font-weight:700">$' +
            supCost +
            "</span></div>" +
            '<div style="margin:5px 0 8px;color:#cbd5e1;line-height:1.45">' +
            escapeHtml(enSup.desc) +
            "</div>" +
            '<button class="btn-action-wide" style="padding:7px;font-size:12.5px;background:#0f766e" data-buy-supply="' +
            sup.id +
            '" ' +
            (canSup ? "" : "disabled") +
            ">" +
            supBtnText +
            "</button></div>";
        }
        sHtml +=
          '</div><div class="shop-section-title">' +
          escapeHtml(en ? U.shopPermanentHeader : "🛠️ 永久桌面黑科技装备") +
          "</div>";
      }

      sHtml += '<div class="codex-grid">';
      for (var s = 0; s < DATA.DESK_SHOP.length; s++) {
        var item = DATA.DESK_SHOP[s];
        var enItem = en && EN().DESK_SHOP[item.id] ? EN().DESK_SHOP[item.id] : item;
        var owned = Engine.hasShopItem(state, item.id);
        var canBuy = !owned && state.money >= item.cost;
        sHtml +=
          '<div class="codex-item">' +
          '<div style="display:flex;justify-content:space-between;align-items:center">' +
          '<strong style="color:#fbbf24;font-size:13px">' +
          escapeHtml(enItem.name) +
          "</strong>" +
          '<span style="font-family:var(--font-mono);color:#38bdf8;font-weight:700">' +
          (owned ? (en ? U.shopEquipped : "已装备") : "$" + item.cost) +
          "</span></div>" +
          '<div style="margin:5px 0 8px;color:#cbd5e1;line-height:1.45">' +
          escapeHtml(enItem.desc) +
          "</div>" +
          '<button class="btn-action-wide" style="padding:7px;font-size:12.5px;' +
          (owned ? "background:#15803d" : "") +
          '" data-buy-shop="' +
          item.id +
          '" ' +
          (canBuy ? "" : "disabled") +
          ">" +
          (owned
            ? en
              ? U.shopOwnedBtn
              : "✅ 已永久生效"
            : state.money >= item.cost
            ? en
              ? U.shopBuyBtn(item.cost)
              : "立即购置 (-$" + item.cost + ")"
            : en
            ? U.shopPoorBtn
            : "存款不足") +
          "</button></div>";
      }
      var shopBackLabel =
        state.daySummary || state.issueSummary
          ? en
            ? U.btnBackReceipt
            : "← 返回结算账单"
          : en
          ? U.btnBackDesk
          : "返回审稿桌";
      sHtml +=
        '</div><button class="btn-action-wide" style="margin-top:8px;background:#334155" data-act="close-drawer">' +
        shopBackLabel +
        "</button>";
      bodyEl.innerHTML = sHtml;
      return;
    }

    if (state.issueSummary) {
      var isum = state.issueSummary;
      var curTier = Engine.getJournalTier(state);
      var nextMod = Engine.getLocalizedModifier(state, isum.nextModifierId);
      var nextPol = Engine.getLocalizedPolicy(state, isum.nextPolicyId);
      var cashStrIss = Engine.formatCash(state.money);
      var ebIss = state.endlessBest || { issues: isum.finishedIssue, reviewed: state.totalReviewed, streak: state.bestStreak, maxIf: state.impactFactor };
      overlay.classList.remove("hidden");
      titleEl.textContent = en
        ? U.issueBillTitle(isum.finishedIssue, curTier.label)
        : "📰 第 " + isum.finishedIssue + " 期顺利出刊 · 当前段位：" + curTier.label;

      var perfHtml = isum.perfect
        ? '<div class="rule-list-item" style="border-left-color:#22c55e;background:#11261b;color:#bbf7d0">' +
          escapeHtml(
            en
              ? U.issuePerfectBonus(isum.perfectIfBonus, isum.perfectCashBonus)
              : "🌟 整期 6 篇零失误完美出刊奖！额外奖励期刊 IF +" +
                  isum.perfectIfBonus.toFixed(1) +
                  " & 奖金 +$" +
                  isum.perfectCashBonus +
                  "！"
          ) +
          "</div>"
        : "";

      var promoHtml = isum.promoted
        ? '<div class="rule-list-item" style="border-left-color:#fbbf24;background:#29200e;color:#fde68a">' +
          escapeHtml(
            en
              ? U.issueTierUp(curTier.label)
              : "📈 期刊段位晋升！恭喜本刊跃升至【" + curTier.label + "】！"
          ) +
          "</div>"
        : "";

      bodyEl.innerHTML =
        '<div style="font-size:13px;color:#cbd5e1;line-height:1.6">' +
        (en
          ? U.issueBillRent(isum.rentPaid, cashStrIss)
          : '本期编辑部房租与冰美式开销：<strong style="color:#f87171">-$' +
            isum.rentPaid +
            "</strong>（当前存款 <strong>" +
            cashStrIss +
            "</strong> | 期刊 IF <strong>" +
            state.impactFactor.toFixed(2) +
            "</strong>）") +
        "</div>" +
        perfHtml +
        promoHtml +
        '<div class="rule-list-item" style="border-left-color:#38bdf8;font-size:12px">' +
        escapeHtml(
          en
            ? U.issueBestLine(ebIss)
            : "🏆 无尽历史最佳纪录：" +
                ebIss.issues +
                " 期 · 审阅 " +
                ebIss.reviewed +
                " 篇 · 最高 " +
                ebIss.streak +
                " 连对 · 峰值 IF " +
                ebIss.maxIf.toFixed(1)
        ) +
        "</div>" +
        renderAchievementBanners(isum.newAchievementIds) +
        '<div class="rule-list-item">' +
        "<strong>" +
        (en ? U.issueNextModBanner : "📢 下期特刊事件预告 —— ") +
        escapeHtml(nextMod.badge) +
        "</strong><br/>" +
        '<span style="font-size:12px;color:#cbd5e1;white-space:pre-line">' +
        escapeHtml(nextMod.detail) +
        "</span></div>" +
        '<div class="rule-list-item" style="border-left-color:' +
        (nextPol.id !== "policy_open" ? "#ef4444;background:#241517" : "#38bdf8") +
        '">' +
        '<strong style="color:' +
        (nextPol.id !== "policy_open" ? "#fca5a5" : "#7dd3fc") +
        '">' +
        (en ? "⚖️ Next Issue Editorial Mandate — " : "⚖️ 下期编辑部硬性条令 —— ") +
        escapeHtml(nextPol.badge) +
        "</strong><br/>" +
        '<span style="font-size:12px;color:#e2e8f0;white-space:pre-line">' +
        escapeHtml(nextPol.detail) +
        "</span></div>" +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' +
        '<button class="btn-action-wide" style="background:#0f766e" data-act="open-shop">' +
        (en ? "🛒 Shop & Supplies" : "🛒 装备 / 无尽补给") +
        "</button>" +
        '<button class="btn-action-wide" style="background:#b45309" data-act="open-poster">' +
        (en ? "📸 Verdict Card" : "📸 生成无尽战绩卡") +
        "</button></div>" +
        '<button class="btn-action-wide" data-act="start-next-issue">' +
        (en ? U.btnStartNextIssue(isum.finishedIssue + 1) : "打卡加班：开启第 " + (isum.finishedIssue + 1) + " 期审稿 →") +
        "</button>";
      return;
    }

    if (state.daySummary) {
      var ds = state.daySummary;
      var nextRl = getRuleObj(ds.finishedDay);
      var cashStr = Engine.formatCash(state.money);
      overlay.classList.remove("hidden");
      titleEl.textContent = en ? U.dayBillTitle(ds.finishedDay) : "🌙 第 " + ds.finishedDay + " 天审稿下班账单";

      var bfHtml = "";
      var keys = ds.butterflyKeys || [];
      for (var b = 0; b < keys.length; b++) {
        var bText = "";
        if (en && EN().BUTTERFLY[keys[b]]) {
          bText = EN().BUTTERFLY[keys[b]];
        } else if (keys[b] === "phd404Candy") {
          bText =
            "🍬 【蝴蝶效应来信】Day 2 被你善意放过一马的博七延毕生 #404 顺利通过了毕业答辩！他寄来了一盒喜糖和 $15 咖啡礼金，感谢你救了他的家庭（良心 +20，存款 +$15）。";
        } else if (keys[b] === "bigshotBacklash") {
          bText =
            "💣 【蝴蝶效应爆雷】糟了！Day 3 你迫于压力放行的创刊大牛教授“左右镜像对称火山图”被网友捅上了热搜，本刊被迫发撤稿声明，期刊 IF 暴跌 -1.3！";
        } else if (keys[b] === "reviserAward") {
          bText =
            "🏅 【蝴蝶效应佳音】Day 8 你力排众议放行的博后 Dr. A. Reviser 诚实返修论文（0.94 → 0.78）获评“年度最具可复现性示范论文”！本刊声望大涨（IF +0.7，奖金 +$20）！";
        } else if (keys[b] === "nepotismBacklash") {
          bText =
            "💣 【署名丑闻爆雷】Day 11 被挤到第 19 作者的博士生 #996 在网上曝光了“院长高二外甥挂一作”邮件链！学界群情激愤，本刊口碑重挫（IF -1.1）！";
        } else if (keys[b] === "nepotismUnion") {
          bText =
            "✊ 【博士生联盟声援】你 Day 11 霸气拒掉院长亲戚关系户的事迹传遍各大高校茶水间，诚实课题组纷纷把顶配好稿投向本刊（IF +0.8，良心 +12）！";
        } else if (keys[b] === "cartelAudit") {
          bText =
            "🚨 【引文审计重罚】检索机构查出了你 Day 13 放行的“十二实验室互引黑帮”异常引文堆积，当场对本刊实施引文镇压（IF 暴跌 -2.4）！";
        }
        if (bText) {
          bfHtml +=
            '<div class="rule-list-item" style="border-left-color:#c084fc;margin-bottom:6px">' +
            escapeHtml(bText) +
            "</div>";
        }
      }

      var rentHikeHtml = "";
      if (ds.nextDayRent && ds.nextDayRent > ds.rentPaid) {
        rentHikeHtml =
          '<div class="rule-list-item" style="border-left-color:#f59e0b;margin-top:6px;margin-bottom:4px">' +
          escapeHtml(
            en
              ? "⚠️ Cost-of-Living Hike: Starting tomorrow (Day " +
                  (ds.finishedDay + 1) +
                  "), daily rent & coffee rises to -$" +
                  ds.nextDayRent +
                  "/day!"
              : "⚠️ 房东与咖啡涨价通知：明日（Day " +
                  (ds.finishedDay + 1) +
                  "）起，每日房租与冰美式生活费将上涨至 -$" +
                  ds.nextDayRent +
                  "/天！"
          ) +
          "</div>";
      }

      bodyEl.innerHTML =
        '<div style="font-size:13px;color:#cbd5e1;line-height:1.6">' +
        (en
          ? U.dayBillRent(ds.rentPaid, cashStr)
          : '扣除今日房租与冰美式开销：<strong style="color:#f87171">-$' +
            ds.rentPaid +
            "</strong>（剩余存款 <strong>" +
            cashStr +
            "</strong>，可点下方【🛒 前往装备店】添置文献翻译器等审稿黑科技！）") +
        "</div>" +
        rentHikeHtml +
        bfHtml +
        renderAchievementBanners(ds.newAchievementIds) +
        '<div class="rule-list-item">' +
        "<strong>" +
        (en ? U.nextRuleBanner : "📢 明日新规预告 —— ") +
        escapeHtml(nextRl.ruleTitle) +
        "</strong><br/>" +
        '<span style="font-size:12px;color:#cbd5e1;white-space:pre-line">' +
        escapeHtml(nextRl.detail) +
        "</span></div>" +
        '<button class="btn-action-wide" style="background:#0f766e" data-act="open-shop">' +
        (en ? U.btnDaySummaryShop : "🛒 前往编辑部黑科技装备店 (" + cashStr + ")") +
        "</button>" +
        '<button class="btn-action-wide" data-act="start-next-day">' +
        (en ? U.btnStartNextDay(ds.finishedDay + 1) : "打卡上班：进入第 " + (ds.finishedDay + 1) + " 天 →") +
        "</button>";
      return;
    }

    if (activeDrawer === "rules") {
      overlay.classList.remove("hidden");
      titleEl.textContent = en ? U.rulesModalTitle : "📜 编辑部审稿红线手册";
      var maxRuleDay = state.mode === "endless" ? DATA.DAILY_RULES.length : Math.min(DATA.DAILY_RULES.length, state.day);
      var rulesHtml = '<div style="display:flex;flex-direction:column;gap:8px">';
      if (state.mode === "endless") {
        var curMod = Engine.getLocalizedModifier(state);
        var curPol = Engine.getLocalizedPolicy(state);
        var curT = Engine.getJournalTier(state);
        var ebR = state.endlessBest || { issues: 0, reviewed: 0, streak: 0, maxIf: 4.5 };
        rulesHtml +=
          '<div class="rule-list-item" style="border-left-color:' +
          (curPol.id !== "policy_open" ? "#ef4444;background:#241517" : "#38bdf8;background:#102230") +
          '">' +
          '<strong style="color:' +
          (curPol.id !== "policy_open" ? "#fca5a5" : "#7dd3fc") +
          '">' +
          escapeHtml(
            en
              ? "⚖️ Active Issue #" + (state.endlessIssue || 1) + " Mandate: [" + curPol.badge + "]"
              : "⚖️ 当前第 " + (state.endlessIssue || 1) + " 期编辑部条令：【" + curPol.badge + "】"
          ) +
          '</strong><div style="font-size:12px;color:#e2e8f0;margin-top:3px">' +
          escapeHtml(curPol.detail) +
          "</div></div>" +
          '<div class="rule-list-item" style="border-left-color:#38bdf8;background:#102230">' +
          "<strong>" +
          escapeHtml(
            en
              ? "♾️ Issue Event [" + curMod.badge + "] · Tier: " + curT.label
              : "♾️ 本期特刊【" + curMod.badge + "】· 期刊段位：" + curT.label
          ) +
          '</strong><div style="font-size:12px;color:#cbd5e1;margin-top:3px">' +
          escapeHtml(curMod.detail) +
          '</div><div style="font-size:11.5px;color:#7dd3fc;margin-top:4px">' +
          escapeHtml(
            en
              ? U.issueBestLine(ebR)
              : "🏆 无尽最佳：" + ebR.issues + " 期 · " + ebR.reviewed + " 篇 · " + ebR.streak + " 连对 · 峰值 IF " + ebR.maxIf.toFixed(1)
          ) +
          "</div></div>";
      }
      for (var i = 0; i < maxRuleDay; i++) {
        var rl = getRuleObj(i);
        rulesHtml +=
          '<div class="rule-list-item"><strong>' +
          escapeHtml(rl.ruleTitle) +
          '</strong><div style="font-size:12px;color:#cbd5e1;margin-top:3px;white-space:pre-line">' +
          escapeHtml(rl.detail) +
          "</div></div>";
      }
      rulesHtml +=
        "</div>" +
        '<div style="display:flex;gap:8px;margin-top:10px">' +
        '<button class="btn-action-wide" data-act="close-drawer">' +
        (en ? U.btnBackDesk : "返回审稿桌") +
        "</button>" +
        '<button class="btn-action-wide" style="background:#334155" data-act="open-guide">' +
        (en ? U.btnHowToPlay : "玩法说明") +
        "</button>" +
        '<button class="btn-action-wide" style="background:#0f766e" data-act="switch-mode">' +
        (state.mode === "campaign"
          ? en
            ? U.btnToEndless
            : "♾️ 无尽季度模式"
          : en
          ? U.btnToCampaign
          : "📖 重开14日战役") +
        "</button></div>";
      bodyEl.innerHTML = rulesHtml;
      return;
    }

    if (activeDrawer === "codex" || activeDrawer === "achievements") {
      overlay.classList.remove("hidden");
      var isAch = activeDrawer === "achievements";
      var uCodex = countUnlockedCodex();
      var tCodex = totalCodexCount();
      var uAch = countUnlockedAchievements();

      titleEl.textContent = isAch
        ? en
          ? U.achTitle(uAch, DATA.ACHIEVEMENTS.length)
          : "🏅 审稿官荣誉勋章墙 (" + uAch + "/" + DATA.ACHIEVEMENTS.length + ")"
        : en
        ? U.codexTitle(uCodex, tCodex)
        : "🏆 学术真梗收集图鉴 (" + uCodex + "/" + tCodex + ")";

      var switchBar =
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">' +
        '<button class="btn-hud" style="padding:7px;' +
        (!isAch ? "border-color:#f59f00;color:#f59f00" : "") +
        '" data-act="tab-codex">' +
        (en ? U.tabCodexBtn(tCodex) : "🏆 " + tCodex + "大奇葩真梗") +
        "</button>" +
        '<button class="btn-hud" style="padding:7px;' +
        (isAch ? "border-color:#f59f00;color:#f59f00" : "") +
        '" data-act="tab-ach">' +
        (en
          ? U.tabAchBtn(uAch, DATA.ACHIEVEMENTS.length)
          : "🏅 " + DATA.ACHIEVEMENTS.length + "枚荣誉勋章 (" + uAch + "/" + DATA.ACHIEVEMENTS.length + ")") +
        "</button></div>";

      var listHtml = '<div class="codex-grid">';
      if (isAch) {
        for (var aIdx = 0; aIdx < DATA.ACHIEVEMENTS.length; aIdx++) {
          var ach = Engine.getLocalizedAch(state, DATA.ACHIEVEMENTS[aIdx].id);
          var got = !!(state.achievements && state.achievements[ach.id]);
          listHtml +=
            '<div class="codex-item ' +
            (got ? "" : "locked") +
            '">' +
            '<div style="font-weight:700;color:' +
            (got ? "#fbbf24" : "#94a3b8") +
            '">' +
            (got ? ach.icon + " " + escapeHtml(ach.name) : "🔒 " + escapeHtml(ach.name)) +
            "</div>" +
            '<div style="margin-top:3px;color:#cbd5e1">' +
            escapeHtml(ach.desc) +
            "</div></div>";
        }
      } else {
        for (var key in DATA.MEME_CODEX) {
          if (!Object.prototype.hasOwnProperty.call(DATA.MEME_CODEX, key)) continue;
          var mItem = Engine.getLocalizedMeme(state, key);
          var unlocked = !!state.unlockedCodex[key];
          listHtml +=
            '<div class="codex-item ' +
            (unlocked ? "" : "locked") +
            '">' +
            '<div style="font-weight:700;color:' +
            (unlocked ? "#fbbf24" : "#94a3b8") +
            '">' +
            (unlocked
              ? "✅ " + escapeHtml(mItem.name)
              : en
              ? U.codexLockedName
              : "🔒 尚未抓获该类奇葩稿件") +
            "</div>" +
            '<div style="margin-top:3px;color:#cbd5e1;line-height:1.4">' +
            (unlocked
              ? escapeHtml(mItem.origin)
              : en
              ? U.codexLockedDesc
              : "继续审稿识破违规论文即可解锁真实科研梗出处。") +
            "</div></div>";
        }
      }
      listHtml +=
        "</div>" +
        '<div class="github-contrib-banner">' +
        '<div class="github-contrib-text">' +
        escapeHtml(
          en
            ? U.githubContribText
            : "💡 遇到过更离谱的真实科研/生信黑幽默梗？欢迎去 GitHub 提交 Issue 或 PR 一起扩充图鉴！"
        ) +
        "</div>" +
        '<a class="github-contrib-btn" href="https://github.com/Carsonn-Liu/papers-please-reviewer2" target="_blank" rel="noopener noreferrer">' +
        '<svg class="ui-ico ico-github" style="width:14px;height:14px" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0 1 12 6.95c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2z"/></svg>' +
        escapeHtml(en ? U.githubContribBtn : "GitHub 贡献新梗 →") +
        "</a></div>" +
        '<div style="display:flex;gap:8px;margin-top:8px">' +
        '<button class="btn-action-wide" style="background:#d97706" data-act="open-poster">' +
        (en ? U.btnPoster : "📸 生成战绩海报") +
        "</button>" +
        '<button class="btn-action-wide" style="background:#334155" data-act="close-drawer">' +
        (en ? U.btnBackDesk : "返回审稿桌") +
        "</button></div>";

      bodyEl.innerHTML = switchBar + listHtml;
      return;
    }

    overlay.classList.add("hidden");
  }

  function renderAll() {
    renderHud();
    renderPaper();
    renderModals();
  }

  function triggerStampWithAnim(decision) {
    if (Engine.isDeskBlocked(state) || activeDrawer || stampAnimTimer) return;
    if (document.activeElement && document.activeElement.blur) {
      document.activeElement.blur();
    }
    var mark = $("rubber-stamp-mark");
    mark.textContent = decision === "reject" ? "DESK REJECT" : "ACCEPTED";
    mark.className = "rubber-stamp-mark " + (decision === "reject" ? "show-reject" : "show-accept");

    Engine.stampPaper(state, decision);
    renderHud();

    stampAnimTimer = setTimeout(function () {
      stampAnimTimer = null;
      mark.className = "rubber-stamp-mark";
      renderAll();
    }, 320);
  }

  function syncNickFromInput(forceRegen) {
    var inp = $("reviewer-nick-input");
    if (!inp) return;
    var trimmed = inp.value.trim();
    var defaultName = isEn() ? "Anon Reviewer #2" : "匿名 Reviewer #2";
    var nextName = (trimmed || defaultName).slice(0, 20);
    var changed = nextName !== state.reviewerName;
    state.reviewerName = nextName;
    inp.value = nextName;
    if (changed || forceRegen || !latestPosterUrl) {
      Engine.saveGame(state);
      latestPosterUrl = Poster.generatePosterDataUrl(state);
      var imgEl = $("poster-img-el");
      if (imgEl) imgEl.src = latestPosterUrl;
    }
  }

  function bindEvents() {
    var fields = ["abstract", "methods", "figure", "stats", "code"];
    for (var i = 0; i < fields.length; i++) {
      (function (fName) {
        $("block-" + fName).addEventListener("click", function () {
          if (stampAnimTimer || activeDrawer) return;
          Engine.toggleFlagField(state, fName);
          renderAll();
        });
      })(fields[i]);
    }

    $("btn-lang").addEventListener("click", function () {
      if (stampAnimTimer) return;
      Engine.toggleLang(state);
      renderAll();
    });

    $("btn-trans-ms").addEventListener("click", function () {
      if (stampAnimTimer || activeDrawer) return;
      var res = Engine.toggleManuscriptTranslation(state);
      if (!res.ok) {
        if (res.reason === "no_money") {
          window.alert(
            isEn()
              ? "Not enough cash ($3 needed for single-paper translation API fee)!"
              : "存款不足 $3，付不起单篇机翻流量费啦！（审对几篇后去【装备】买 $45 沉浸式文献翻译 VIP 即可永久免费自动翻译！）"
          );
        }
        return;
      }
      renderAll();
    });

    $("btn-open-rules").addEventListener("click", function () {
      if (stampAnimTimer) return;
      activeDrawer = "rules";
      renderModals();
    });
    $("rule-ticker").addEventListener("click", function () {
      if (stampAnimTimer) return;
      activeDrawer = "rules";
      renderModals();
    });
    $("btn-open-shop").addEventListener("click", function () {
      if (stampAnimTimer) return;
      activeDrawer = "shop";
      renderModals();
    });
    $("btn-open-codex").addEventListener("click", function () {
      if (stampAnimTimer) return;
      activeDrawer = "codex";
      renderModals();
    });
    $("btn-open-poster").addEventListener("click", function () {
      if (stampAnimTimer) return;
      activeDrawer = "poster";
      renderModals();
    });
    $("btn-sound").addEventListener("click", function () {
      state.muted = !state.muted;
      Engine.saveGame(state);
      renderHud();
    });

    $("btn-ctrl-a").addEventListener("click", function () {
      if (stampAnimTimer || activeDrawer) return;
      Engine.toggleCtrlA(state);
      renderAll();
    });
    $("btn-ping-link").addEventListener("click", function () {
      if (stampAnimTimer || activeDrawer) return;
      Engine.pingCodeLink(state);
      renderAll();
    });
    $("btn-ai-review").addEventListener("click", function () {
      if (stampAnimTimer || activeDrawer) return;
      var res = Engine.requestAiReview(state);
      if (!res.ok) {
        if (res.reason === "no_money") {
          var needCost = res.cost || Engine.getAiReviewCost(state);
          window.alert(
            isEn()
              ? "Not enough cash ($" + needCost + " needed for AI review API tokens)! Time to read the paper yourself."
              : "存款不足 $" + needCost + "，付不起 AI 审稿 API Token 啦！只能自己肉眼审稿咯。"
          );
        }
        return;
      }
      renderAll();
      if (res.visible) {
        var aiBox = $("ai-review-box");
        if (aiBox && aiBox.scrollIntoView) {
          aiBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      }
    });

    $("btn-stamp-reject").addEventListener("click", function () {
      triggerStampWithAnim("reject");
    });
    $("btn-stamp-accept").addEventListener("click", function () {
      triggerStampWithAnim("accept");
    });

    // 桌面端键盘快捷键支持（输入框聚焦时自动禁用）
    document.addEventListener("keydown", function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      var tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (stampAnimTimer) return;

      var k = (e.key || "").toLowerCase();
      var code = e.code || "";
      if ((k === "escape" || code === "Escape") && activeDrawer && activeDrawer !== "guide") {
        activeDrawer = null;
        renderModals();
        return;
      }
      if ((k === "enter" || k === " " || code === "Enter" || code === "Space") && !activeDrawer) {
        if (state.lastResult || state.rebuttalResult) {
          e.preventDefault();
          Engine.advanceNext(state);
          renderAll();
          return;
        }
        if (state.daySummary) {
          e.preventDefault();
          Engine.startNextDayFromSummary(state);
          renderAll();
          return;
        }
        if (state.issueSummary) {
          e.preventDefault();
          Engine.startNextIssueFromSummary(state);
          renderAll();
          return;
        }
      }
      if (activeDrawer || Engine.isDeskBlocked(state)) return;

      var numMap = {
        "1": "abstract",
        "2": "methods",
        "3": "figure",
        "4": "stats",
        "5": "code",
        Digit1: "abstract",
        Digit2: "methods",
        Digit3: "figure",
        Digit4: "stats",
        Digit5: "code"
      };
      var fieldHit = numMap[k] || numMap[code];
      if (fieldHit) {
        Engine.toggleFlagField(state, fieldHit);
        renderAll();
      } else if (k === "r" || code === "KeyR") {
        triggerStampWithAnim("reject");
      } else if (k === "p" || k === "a" || code === "KeyP" || code === "KeyA") {
        triggerStampWithAnim("accept");
      } else if (k === "t" || code === "KeyT") {
        $("btn-trans-ms").click();
      } else if (k === "h" || code === "KeyH") {
        $("btn-ctrl-a").click();
      } else if (k === "v" || code === "KeyV") {
        $("btn-ping-link").click();
      } else if (k === "i" || code === "KeyI") {
        $("btn-ai-review").click();
      }
    });

    $("overlay-modal").addEventListener("keydown", function (e) {
      if (e.key === "Enter" && e.target && e.target.id === "reviewer-nick-input") {
        e.preventDefault();
        syncNickFromInput();
      }
    });

    $("overlay-modal").addEventListener("click", function (e) {
      var shopBtn = e.target.closest("[data-buy-shop]");
      if (shopBtn && !shopBtn.disabled) {
        if (Engine.buyShopItem(state, shopBtn.getAttribute("data-buy-shop"))) {
          renderAll();
        }
        return;
      }

      var supBtn = e.target.closest("[data-buy-supply]");
      if (supBtn && !supBtn.disabled) {
        var supId = supBtn.getAttribute("data-buy-supply");
        var sRes = Engine.buyEndlessSupply(state, supId);
        if (sRes && sRes.ok) {
          if (supId === "supply_stat_consultant") {
            activeDrawer = null;
          }
          renderAll();
        }
        return;
      }

      var rebBtn = e.target.closest("[data-rebuttal-idx]");
      if (rebBtn) {
        Engine.resolveRebuttalChoice(state, Number(rebBtn.getAttribute("data-rebuttal-idx")));
        renderAll();
        return;
      }

      var btn = e.target.closest("[data-act]");
      if (!btn) return;
      var act = btn.getAttribute("data-act");

      if (act === "next-paper") {
        Engine.advanceNext(state);
        renderAll();
      } else if (act === "start-next-day") {
        activeDrawer = null;
        Engine.startNextDayFromSummary(state);
        renderAll();
      } else if (act === "start-next-issue") {
        activeDrawer = null;
        Engine.startNextIssueFromSummary(state);
        renderAll();
      } else if (act === "continue-endless") {
        activeDrawer = null;
        Engine.continueIntoEndless(state);
        renderAll();
      } else if (act === "open-shop") {
        activeDrawer = "shop";
        renderModals();
      } else if (act === "open-poster") {
        activeDrawer = "poster";
        renderModals();
      } else if (act === "apply-nick") {
        syncNickFromInput(true);
      } else if (act === "download-poster") {
        syncNickFromInput(false);
        if (latestPosterUrl) {
          Poster.downloadDataUrl(
            latestPosterUrl,
            "Reviewer2_Verdict_IF" + state.impactFactor.toFixed(1) + ".png",
            function () {
              window.alert(
                isEn()
                  ? "Long-press the verdict card image above and choose 'Save to Photos' to save the HD PNG!"
                  : "iOS 浏览器若拦截了自动保存，请直接【长按上方海报图片】→ 选择「存储到“照片”」即可保存高清原图！"
              );
            }
          );
        }
      } else if (act === "share-poster") {
        syncNickFromInput(false);
        if (latestPosterUrl) {
          Poster.shareDataUrlNative(latestPosterUrl, state, function () {
            window.alert(
              isEn()
                ? EN().UI.shareFallbackAlert
                : "请直接【长按上方海报图片】→ 选择「存储到“照片”」保存高清原图！"
            );
          });
        }
      } else if (act === "copy-caption") {
        syncNickFromInput();
        var cap = Poster.buildSocialShareCaption(state);
        var showPromptFallback = function () {
          window.prompt(isEn() ? "Copy your post caption:" : "复制你的晒单文案：", cap);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(cap)
            .then(function () {
              window.alert(
                isEn()
                  ? EN().UI.copiedAlert
                  : "已复制晒单文案到剪贴板！配上长按保存的海报图片就能直接发微信群或小红书啦！"
              );
            })
            .catch(showPromptFallback);
        } else {
          showPromptFallback();
        }
      } else if (act === "tab-codex") {
        activeDrawer = "codex";
        renderModals();
      } else if (act === "tab-ach") {
        activeDrawer = "achievements";
        renderModals();
      } else if (act === "close-drawer") {
        activeDrawer = null;
        renderModals();
      } else if (act === "dismiss-guide") {
        markGuideSeen();
        activeDrawer = null;
        renderModals();
      } else if (act === "open-guide") {
        activeDrawer = "guide";
        renderModals();
      } else if (act === "toggle-guide-lang") {
        Engine.toggleLang(state);
        renderAll();
      } else if (act === "new-campaign") {
        activeDrawer = null;
        state = Engine.createInitialState("campaign", state.lang);
        Engine.saveGame(state);
        renderAll();
      } else if (act === "new-endless") {
        activeDrawer = null;
        state = Engine.createInitialState("endless", state.lang);
        Engine.saveGame(state);
        renderAll();
      } else if (act === "switch-mode") {
        var targetMode = state.mode === "campaign" ? "endless" : "campaign";
        activeDrawer = null;
        state = Engine.createInitialState(targetMode, state.lang);
        Engine.saveGame(state);
        renderAll();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    bindEvents();
    if (
      !hasSeenGuide() &&
      !state.ending &&
      !state.daySummary &&
      !state.issueSummary &&
      !state.lastResult &&
      !state.activeRebuttal &&
      !state.rebuttalResult
    ) {
      activeDrawer = "guide";
    }
    renderAll();
  });
})();
