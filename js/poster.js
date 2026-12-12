/* ==========================================================================
   《Papers, Please! 请出示论文》
   Canvas 高清“Reviewer #2 审稿战绩鉴定卡”海报生成器 v5 — 支持中英双语海报与一键复制社媒文案
   (js/poster.js)
   ========================================================================== */

window.PapersGame = window.PapersGame || {};

(function () {
  var DATA = window.PapersGame.DATA;

  function EN() {
    return window.PapersGame.I18N_EN;
  }

  function formatCash(amount) {
    var n = Number(amount) || 0;
    return n < 0 ? "-$" + Math.abs(n) : "$" + n;
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  // 支持中英文单词/字符自适应换行（英文按空格断词不劈裂单词，中文按字符换行）
  function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, isEnglish) {
    var str = String(text || "");
    var tokens = isEnglish ? str.split(" ") : Array.from(str);
    var joiner = isEnglish ? " " : "";
    var line = "";
    var curY = y;

    for (var i = 0; i < tokens.length; i++) {
      var candidate = line ? line + joiner + tokens[i] : tokens[i];
      if (ctx.measureText(candidate).width > maxWidth && line.length > 0) {
        ctx.fillText(line, x, curY);
        line = tokens[i];
        curY += lineHeight;
      } else {
        line = candidate;
      }
    }
    if (line) {
      ctx.fillText(line, x, curY);
      curY += lineHeight;
    }
    return curY;
  }

  function evaluatePersona(state, unlockedNames) {
    var en = state.lang === "en" && EN();
    var pEn = en ? EN().POSTER.personas : null;
    var acc = state.totalReviewed > 0 ? Math.round((state.correctCount / state.totalReviewed) * 100) : 100;
    var endId = state.ending && state.ending.id;

    function build(rankTag, stampColor, key, zhTitle, zhQuote) {
      return {
        rankTag: rankTag,
        stampColor: stampColor,
        title: pEn ? pEn[key].title : zhTitle,
        quote: pEn ? pEn[key].quote : zhQuote,
        accuracy: acc
      };
    }

    if (endId === "delisted") {
      return build(
        "SCI DELISTED",
        "#b91c1c",
        "delisted",
        "被踢出 SCI 的放水大师",
        "“只要我闭着眼睛全盖绿章，世上就没有延毕的博士——至于期刊死活，那不归我管。”"
      );
    }
    if (endId === "bankrupt") {
      return build(
        "TEA VENDOR",
        "#d97706",
        "bankrupt",
        "清高破产 · 手打柠檬茶摊主",
        "“拒掉了所有红包水文，最后败给了房租和冰美式。现在校门口摆摊，被拒稿博士第二杯半价。”"
      );
    }
    if (endId === "puppet_chief") {
      return build(
        "PUPPET CHIEF",
        "#9333ea",
        "puppet",
        "傀儡主编 · 学术门阀新掌门",
        "“给自家主编的 6 点过拟合水文盖了绿章，接过真皮大椅——从明天起，换我给下属发加密小纸条！”"
      );
    }
    if (
      endId === "legend_editor" ||
      (!endId && state.flags && state.flags.defended_true_science && state.impactFactor >= 6.5 && state.morale >= 75)
    ) {
      return build(
        "SUPREME REVIEWER #2",
        "#c92a2a",
        "supreme",
        "学术界活阎王 · 传奇铁面守门人",
        "“无论是页缝 1 号隐形白字、TPM 硬喂 DESeq2 还是学阀施压，都没能逃过我的拒稿大红章。”"
      );
    }
    if (endId === "corrupt_mogul" || (!endId && ((state.flags && state.flags.took_papermill_bribe) || state.morale < 40))) {
      return build(
        "SPECIAL ISSUE VIP",
        "#7c3aed",
        "corrupt",
        "灰色特刊敛财大亨",
        "“p = 0.09 也能叫边缘显著，对称火山图更是对称美学——只要茶水费到位，今晚就能 Online！”"
      );
    }
    if (state.flags && state.flags.saved_phd404 && state.morale >= 75) {
      return build(
        "PHD GUARDIAN",
        "#1b7a3d",
        "guardian",
        "科研寒冬守夜人 · 心软的神",
        "“我能一眼锤爆所有论文工坊的造假神图，但唯独对熬了七年还没毕业的苦命同门留了一扇窗。”"
      );
    }
    if (state.bestStreak >= 10 || unlockedNames.length >= 14) {
      return build(
        "PUBPEER SLEUTH",
        "#c92a2a",
        "sleuth",
        "人形显微镜 · 生信神图鬼见愁",
        "“三月一日基因、停电批次 UMAP、八胞胎克隆条带、飘红曼哈顿图——在我眼里全是送分题！”"
      );
    }
    if (state.totalReviewed < 4) {
      return build(
        "PROBATION EDITOR",
        "#0284c7",
        "probation",
        "刚领印章的实习审稿官",
        "“印泥刚开封，桌上的水文已经排到了走廊尽头。来吧，请出示你的论文！”"
      );
    }
    return build(
      "CERTIFIED REVIEWER #2",
      "#c92a2a",
      "defaultRank",
      "冷酷无情的统计学判官",
      "“We regret to inform you: 你的 p 值在显著性边缘疯狂试探，而我的红章已经按了下去。”"
    );
  }

  function getUnlockedMemeList(state) {
    var en = state.lang === "en" && EN();
    var list = [];
    for (var k in state.unlockedCodex) {
      if (state.unlockedCodex[k] && DATA.MEME_CODEX[k]) {
        var name = en && EN().MEME_CODEX[k] ? EN().MEME_CODEX[k].name : DATA.MEME_CODEX[k].name;
        list.push(name);
      }
    }
    return list;
  }

  function getUnlockedAchCount(state) {
    var cnt = 0;
    if (!state.achievements) return 0;
    for (var i = 0; i < DATA.ACHIEVEMENTS.length; i++) {
      if (state.achievements[DATA.ACHIEVEMENTS[i].id]) cnt++;
    }
    return cnt;
  }

  function totalCodexCount() {
    return Object.keys(DATA.MEME_CODEX).length;
  }

  function generatePosterDataUrl(state) {
    var en = state.lang === "en" && EN();
    var P = en ? EN().POSTER : null;

    var W = 750;
    var H = 1040;
    var canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext("2d");

    var unlockedNames = getUnlockedMemeList(state);
    var totalMemes = totalCodexCount();
    var achCnt = getUnlockedAchCount(state);
    var persona = evaluatePersona(state, unlockedNames);
    var defaultNick = en ? "Anon Reviewer #2" : "匿名 Reviewer #2";
    var nick = (state.reviewerName || defaultNick).slice(0, 20);

    var bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, "#141920");
    bgGrad.addColorStop(1, "#0b0e12");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    var pad = 32;
    var cardW = W - pad * 2;
    var cardH = H - pad * 2;
    roundRectPath(ctx, pad, pad, cardW, cardH, 16);
    ctx.fillStyle = "#fcfaf2";
    ctx.fill();

    roundRectPath(ctx, pad + 14, pad + 14, cardW - 28, cardH - 28, 10);
    ctx.strokeStyle = "#2b3036";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    roundRectPath(ctx, pad + 20, pad + 20, cardW - 40, cardH - 40, 7);
    ctx.strokeStyle = "#cfc7b4";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Masthead
    ctx.fillStyle = "#181d22";
    roundRectPath(ctx, pad + 34, pad + 34, cardW - 68, 44, 6);
    ctx.fill();

    ctx.fillStyle = "#f59f00";
    ctx.font = "bold 17.5px Menlo, Consolas, monospace";
    ctx.textAlign = "center";
    ctx.fillText(
      en ? P.masthead : "ANNALS OF BIOINFO BORDER CONTROL · 审稿官战绩鉴定证书",
      W / 2,
      pad + 62
    );

    // Handle & Mode (constrained maxWidth so 20-char handles never collide with mode text)
    ctx.fillStyle = "#1e293b";
    ctx.font = "bold 17px -apple-system, 'PingFang SC', sans-serif";
    ctx.textAlign = "left";
    ctx.fillText((en ? P.handlePrefix : "审稿官署名：") + nick, pad + 38, pad + 112, 336);

    var tierInfo =
      window.PapersGame.Engine && window.PapersGame.Engine.getJournalTier
        ? window.PapersGame.Engine.getJournalTier(state)
        : { label: state.impactFactor >= 10 ? "Q1" : "SCI" };
    var modeText = en
      ? (state.mode === "endless"
          ? typeof P.modeEndless === "function"
            ? P.modeEndless(state.endlessIssue || 1, tierInfo.label)
            : P.modeEndless
          : P.modeCampaign(state.day, DATA.MAX_DAYS)) + P.badgeCount(achCnt, DATA.ACHIEVEMENTS.length)
      : (state.mode === "endless"
          ? "无尽第 " + (state.endlessIssue || 1) + " 期 · " + tierInfo.label
          : DATA.MAX_DAYS + "日战役 (Day " + state.day + "/" + DATA.MAX_DAYS + ")") +
        " · 勋章 " +
        achCnt +
        "/" +
        DATA.ACHIEVEMENTS.length;

    ctx.fillStyle = "#5c646d";
    ctx.font = "600 15px -apple-system, 'PingFang SC', sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(modeText, W - pad - 38, pad + 112, 260);

    ctx.strokeStyle = "#dcd5c4";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pad + 36, pad + 128);
    ctx.lineTo(W - pad - 36, pad + 128);
    ctx.stroke();

    // Title (constrained left of the angled rubber stamp)
    ctx.textAlign = "left";
    ctx.fillStyle = "#7a6a4f";
    ctx.font = "bold 16px -apple-system, 'PingFang SC', sans-serif";
    ctx.fillText(en ? P.awardedLabel : "经本刊学术委员会严格考核，授予头衔：", pad + 38, pad + 160, 368);

    ctx.fillStyle = "#14181c";
    var titleMaxW = 368;
    var titleFontSize = en ? 26 : 30;
    var titleFontStack = "-apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif";
    ctx.font = "900 " + titleFontSize + "px " + titleFontStack;
    if (ctx.measureText(persona.title).width <= titleMaxW) {
      ctx.fillText(persona.title, pad + 38, pad + 206, titleMaxW);
    } else {
      titleFontSize = en ? 22 : 24;
      ctx.font = "900 " + titleFontSize + "px " + titleFontStack;
      if (ctx.measureText(persona.title).width <= titleMaxW) {
        ctx.fillText(persona.title, pad + 38, pad + 204, titleMaxW);
      } else {
        drawWrappedText(ctx, persona.title, pad + 38, pad + 194, titleMaxW, 30, !!en);
      }
    }

    // Angled Rubber Stamp
    ctx.save();
    ctx.translate(W - pad - 148, pad + 184);
    ctx.rotate(-0.18);
    roundRectPath(ctx, -116, -31, 232, 62, 8);
    ctx.fillStyle = "rgba(255, 245, 245, 0.88)";
    ctx.fill();
    ctx.strokeStyle = persona.stampColor;
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = persona.stampColor;
    ctx.font = "900 16.5px Menlo, Consolas, monospace";
    ctx.textAlign = "center";
    ctx.fillText(persona.rankTag, 0, -3);
    ctx.font = "bold 13.5px -apple-system, 'PingFang SC', sans-serif";
    ctx.fillText(
      en
        ? P.stampAccLine(persona.accuracy, state.rebuttalWins || 0)
        : "判准率 " + persona.accuracy + "% · 申诉胜 " + (state.rebuttalWins || 0) + " 场",
      0,
      18
    );
    ctx.restore();

    // 2x2 Metrics Grid
    var gridTop = pad + 244;
    var boxGap = 16;
    var boxW = (cardW - 76 - boxGap) / 2;
    var boxH = 110;

    var metrics = en
      ? [
          {
            label: P.m1Label,
            value: state.impactFactor.toFixed(2),
            sub: state.impactFactor >= 7 ? P.m1SubHigh : state.impactFactor >= 4 ? P.m1SubMid : P.m1SubLow,
            color: "#0b7285"
          },
          {
            label: P.m2Label,
            value: P.m2Val(state.totalReviewed, state.bestStreak),
            sub: P.m2Sub(state.rebuttalWins || 0),
            color: "#c92a2a"
          },
          {
            label: P.m3Label,
            value: formatCash(state.money) + "  ·  ❤️ " + state.morale,
            sub: state.morale >= 75 ? P.m3SubHigh : state.morale >= 45 ? P.m3SubMid : P.m3SubLow,
            color: "#2b8a3e"
          },
          {
            label: P.m4Label,
            value: P.m4Val(unlockedNames.length, totalMemes),
            sub: P.m4Sub(achCnt, DATA.ACHIEVEMENTS.length),
            color: "#b45309"
          }
        ]
      : [
          {
            label: "最终期刊影响因子 (IF)",
            value: state.impactFactor.toFixed(2),
            sub: state.impactFactor >= 7 ? "CNS 级守门神" : state.impactFactor >= 4 ? "SCI 稳健一区" : "撤稿高危预警",
            color: "#0b7285"
          },
          {
            label: "累计审阅 / 最高连对",
            value: state.totalReviewed + " 篇 / " + state.bestStreak + " 连击",
            sub: "Rebuttal 回怼胜出 " + (state.rebuttalWins || 0) + " 次",
            color: "#c92a2a"
          },
          {
            label: "编辑部存款 / 学术良心",
            value: formatCash(state.money) + "  ·  ❤️ " + state.morale,
            sub: state.morale >= 75 ? "铁骨铮铮两袖清风" : state.morale >= 45 ? "在现实与理想间走钢丝" : "特刊发家致富",
            color: "#2b8a3e"
          },
          {
            label: "奇葩真梗图鉴收集度",
            value: unlockedNames.length + " / " + totalMemes + " 已抓获",
            sub: "已解锁荣誉成就 " + achCnt + " / " + DATA.ACHIEVEMENTS.length,
            color: "#b45309"
          }
        ];

    for (var m = 0; m < metrics.length; m++) {
      var col = m % 2;
      var row = Math.floor(m / 2);
      var bx = pad + 38 + col * (boxW + boxGap);
      var by = gridTop + row * (boxH + 14);

      roundRectPath(ctx, bx, by, boxW, boxH, 10);
      ctx.fillStyle = "#f3efe2";
      ctx.fill();
      ctx.strokeStyle = "#ded6c1";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.textAlign = "left";
      ctx.fillStyle = "#5c646d";
      ctx.font = "600 15px -apple-system, 'PingFang SC', sans-serif";
      ctx.fillText(metrics[m].label, bx + 16, by + 30, boxW - 32);

      ctx.fillStyle = metrics[m].color;
      ctx.font = "900 24px Menlo, 'PingFang SC', sans-serif";
      ctx.fillText(metrics[m].value, bx + 16, by + 65, boxW - 32);

      ctx.fillStyle = "#6c757d";
      ctx.font = "14px -apple-system, 'PingFang SC', sans-serif";
      ctx.fillText(metrics[m].sub, bx + 16, by + 92, boxW - 32);
    }

    // Hall of Shame Top 6
    var memeBoxY = gridTop + boxH * 2 + 34;
    roundRectPath(ctx, pad + 38, memeBoxY, cardW - 76, 186, 10);
    ctx.fillStyle = "#192028";
    ctx.fill();

    ctx.fillStyle = "#fbbf24";
    ctx.font = "bold 18px -apple-system, 'PingFang SC', sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(en ? P.showcaseHeader : "🔍 审稿桌当场抓获的离谱学术名场面：", pad + 56, memeBoxY + 34);

    var showcase = unlockedNames.slice(-6);
    if (showcase.length === 0) {
      ctx.fillStyle = "#94a3b8";
      ctx.font = "15.5px -apple-system, 'PingFang SC', sans-serif";
      drawWrappedText(
        ctx,
        en ? P.showcaseEmpty : "✦ 暂未抓获违规样本——快去揪出镜像火山图、TPM喂DESeq2与三月一日基因！",
        pad + 56,
        memeBoxY + 76,
        cardW - 112,
        26,
        !!en
      );
    } else {
      var colW = (cardW - 112) / 2;
      for (var s = 0; s < showcase.length; s++) {
        var sc = s % 2;
        var sr = Math.floor(s / 2);
        var tx = pad + 56 + sc * colW;
        var ty = memeBoxY + 74 + sr * 38;
        ctx.fillStyle = "#38bdf8";
        ctx.font = (en ? "bold 14.5px " : "bold 16.5px ") + "-apple-system, 'PingFang SC', sans-serif";
        ctx.fillText("✦ " + showcase[s], tx, ty, colW - 14);
      }
    }

    // Roast Quote Box
    var quoteY = memeBoxY + 204;
    roundRectPath(ctx, pad + 38, quoteY, cardW - 76, 116, 10);
    ctx.fillStyle = "#fff4d6";
    ctx.fill();
    ctx.strokeStyle = "#f08c00";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#5c3c00";
    ctx.font = (en ? "italic 600 17px " : "italic 600 18px ") + "Georgia, 'Songti SC', 'PingFang SC', serif";
    drawWrappedText(ctx, persona.quote, pad + 56, quoteY + 38, cardW - 112, 27, !!en);

    // Footer
    var footY = H - pad - 40;
    ctx.strokeStyle = "#dcd5c4";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(pad + 38, footY - 22);
    ctx.lineTo(W - pad - 38, footY - 22);
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.fillStyle = "#1b2024";
    ctx.font = (en ? "bold 16px " : "bold 18px ") + "-apple-system, 'PingFang SC', sans-serif";
    ctx.fillText(en ? P.footerLeft : "《Papers, Please! 请出示论文》", pad + 38, footY + 4);

    ctx.textAlign = "right";
    ctx.fillStyle = "#5b636a";
    ctx.font = (en ? "600 14px " : "600 15px ") + "-apple-system, 'PingFang SC', sans-serif";
    ctx.fillText(en ? P.footerRight : totalMemes + "大真梗 · 生信与科研人的学术打假模拟器", W - pad - 38, footY + 4);

    return canvas.toDataURL("image/png");
  }

  function buildSocialShareCaption(state) {
    var unlockedNames = getUnlockedMemeList(state);
    var totalMemes = totalCodexCount();
    var persona = evaluatePersona(state, unlockedNames);
    var endlessTagEn =
      state.mode === "endless" ? " · Endless Issue #" + (state.endlessIssue || 1) : "";
    var endlessTagZh =
      state.mode === "endless" ? " | 无尽第 " + (state.endlessIssue || 1) + " 期" : "";
    if (state.lang === "en") {
      var top3En = unlockedNames.slice(-3).join(", ") || "01-Mar spreadsheet genes & mirrored volcano plots";
      return (
        "I reached Journal IF " +
        state.impactFactor.toFixed(1) +
        " as [" +
        persona.title +
        "] in 'Papers, Please! (Reviewer #2 Edition)' (" +
        state.bestStreak +
        " streak" +
        endlessTagEn +
        ", " +
        unlockedNames.length +
        "/" +
        totalMemes +
        " real academic bloopers busted—including " +
        top3En +
        ")! Play: https://reviewer2.xcliu.me/ #bioinformatics #AcademicChatter #PhDLife"
      );
    }
    var top3Zh = unlockedNames.slice(-3).join("、") || "三月一日基因、镜像火山图";
    return (
      "我在生信学术打假小游戏《Papers, Please! 请出示论文 (Reviewer #2 Edition)》里拿到了【" +
      persona.title +
      "】称号（期刊 IF " +
      state.impactFactor.toFixed(1) +
      endlessTagZh +
      " | 最高 " +
      state.bestStreak +
      " 连击 | 当场抓获 " +
      top3Zh +
      " 等 " +
      unlockedNames.length +
      "/" +
      totalMemes +
      " 个真实科研神梗）！来测测你是哪一级 Reviewer #2：https://reviewer2.xcliu.me/"
    );
  }

  function isIOSDevice() {
    var ua = (typeof navigator !== "undefined" && navigator.userAgent) || "";
    var plat = (typeof navigator !== "undefined" && navigator.platform) || "";
    var touch = (typeof navigator !== "undefined" && navigator.maxTouchPoints) || 0;
    return /iP(ad|hone|od)/i.test(ua) || (plat === "MacIntel" && touch > 1);
  }

  function dataUrlToBlob(dataUrl) {
    var parts = dataUrl.split(",");
    var mimeMatch = parts[0].match(/:(.*?);/);
    var mime = mimeMatch ? mimeMatch[1] : "image/png";
    var bstr = atob(parts[1]);
    var n = bstr.length;
    var u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new Blob([u8arr], { type: mime });
  }

  function openBlobInNewTab(blob, onFallback) {
    try {
      var blobUrl = URL.createObjectURL(blob);
      var win = window.open(blobUrl, "_blank");
      if (!win) {
        URL.revokeObjectURL(blobUrl);
        if (onFallback) onFallback();
        return;
      }
      setTimeout(function () {
        URL.revokeObjectURL(blobUrl);
      }, 60000);
    } catch (e) {
      if (onFallback) onFallback();
    }
  }

  function downloadDataUrl(dataUrl, filename, onFallback) {
    var safeName = (filename || "reviewer2-verdict-card.png").replace(/[^\w.-]+/g, "_");
    try {
      var blob = dataUrlToBlob(dataUrl);

      // iOS Safari silently drops <a download> on data: URLs; use native Share Sheet (Save Image) or Blob preview
      if (isIOSDevice()) {
        if (typeof File !== "undefined" && navigator.share && navigator.canShare) {
          var file = new File([blob], safeName, { type: "image/png" });
          if (navigator.canShare({ files: [file] })) {
            navigator.share({ files: [file] }).catch(function (err) {
              if (err && err.name === "AbortError") return;
              if (onFallback) onFallback();
            });
            return;
          }
        }
        openBlobInNewTab(blob, onFallback);
        return;
      }

      var blobUrl = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = blobUrl;
      a.download = safeName;
      a.rel = "noopener";
      document.body.appendChild(a);
      a.click();
      setTimeout(function () {
        if (a.parentNode) a.parentNode.removeChild(a);
        URL.revokeObjectURL(blobUrl);
      }, 60000);
    } catch (e) {
      if (onFallback) onFallback();
    }
  }

  function shareDataUrlNative(dataUrl, state, onFallback) {
    try {
      if (!navigator.share || !navigator.canShare || typeof File === "undefined") {
        if (onFallback) onFallback();
        return;
      }
      var blob = dataUrlToBlob(dataUrl);
      var file = new File([blob], "reviewer2-verdict-card.png", { type: "image/png" });
      if (navigator.canShare({ files: [file] })) {
        // iOS Safari frequently drops the image or rejects when text + files are mixed; send files-only on iOS
        var payload = isIOSDevice()
          ? { files: [file] }
          : {
              title: state.lang === "en" ? "My Reviewer #2 Verdict Card" : "我的 Reviewer #2 审稿战绩鉴定卡",
              text: buildSocialShareCaption(state),
              files: [file]
            };
        navigator.share(payload).catch(function (err) {
          if (err && err.name === "AbortError") return;
          if (onFallback) onFallback();
        });
        return;
      }
    } catch (e) {}
    if (onFallback) onFallback();
  }

  window.PapersGame.Poster = {
    evaluatePersona: evaluatePersona,
    generatePosterDataUrl: generatePosterDataUrl,
    buildSocialShareCaption: buildSocialShareCaption,
    downloadDataUrl: downloadDataUrl,
    shareDataUrlNative: shareDataUrlNative
  };
})();
