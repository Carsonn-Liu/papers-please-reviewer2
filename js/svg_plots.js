/* ==========================================================================
   《Papers, Please! 请出示论文》
   动态生信图表与离谱神图 SVG 生成器 v5 — 支持中英双语实时切换 (js/svg_plots.js)
   ========================================================================== */

window.PapersGame = window.PapersGame || {};

(function () {
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function renderPlot(plotType, seed, lang) {
    var en = lang === "en";
    var rng = mulberry32(seed || 20261211);
    switch (plotType) {
      case "volcano_mirror":
        return drawVolcano(rng, true, en);
      case "volcano_ok":
        return drawVolcano(rng, false, en);
      case "umap_batch":
        return drawUmap(rng, true, en);
      case "umap_ok":
        return drawUmap(rng, false, en);
      case "bar_neg_err":
        return drawBar(true, en);
      case "bar_ok":
        return drawBar(false, en);
      case "km_cross":
        return drawKm(true, en);
      case "km_ok":
        return drawKm(false, en);
      case "pathway_ai":
        return drawPathway(true, en);
      case "pathway_ok":
        return drawPathway(false, en);
      case "roc_leak":
        return drawRoc(true, en);
      case "wb_clone":
        return drawWesternBlot(true, en);
      case "wb_ok":
        return drawWesternBlot(false, en);
      case "heatmap_ms_paint":
        return drawHeatmap(rng, true, en);
      case "heatmap_ok":
        return drawHeatmap(rng, false, en);
      case "pie_193pct":
        return drawPie(true, en);
      case "pie_ok":
        return drawPie(false, en);
      case "pca_2pts_ellipse":
        return drawPca(true, en);
      case "pca_ok":
        return drawPca(false, en);
      case "manhattan_skyline":
        return drawManhattan(rng, true, en);
      case "manhattan_ok":
        return drawManhattan(rng, false, en);
      case "venn_zero_hub":
        return drawVenn(true, en);
      case "venn_ok":
        return drawVenn(false, en);
      case "roc_ok":
      default:
        return drawRoc(false, en);
    }
  }

  function drawVolcano(rng, isMirrored, en) {
    var dots = "";
    var cx = 140;
    for (var i = 0; i < 22; i++) {
      var dx = 10 + rng() * 95;
      var y = 18 + rng() * 76;
      var isSig = y < 58 && dx > 28;
      var colRight = isSig ? "#d93829" : "#8c969e";
      dots += '<circle cx="' + (cx + dx).toFixed(1) + '" cy="' + y.toFixed(1) + '" r="2.6" fill="' + colRight + '"/>';

      if (isMirrored) {
        var colLeft = isSig ? "#2563eb" : "#8c969e";
        dots += '<circle cx="' + (cx - dx).toFixed(1) + '" cy="' + y.toFixed(1) + '" r="2.6" fill="' + colLeft + '"/>';
      } else {
        var dx2 = 8 + rng() * 92;
        var y2 = 22 + rng() * 74;
        var isSig2 = y2 < 58 && dx2 > 28;
        var colLeft2 = isSig2 ? "#2563eb" : "#8c969e";
        dots += '<circle cx="' + (cx - dx2).toFixed(1) + '" cy="' + y2.toFixed(1) + '" r="2.6" fill="' + colLeft2 + '"/>';
      }
    }
    var topLabel = isMirrored
      ? en
        ? "Down: 22 | Up: 22 (100% Mirrored)"
        : "下调: 22 | 上调: 22 (100% 镜像复制)"
      : en
      ? "DEG Cutoff p &lt; 0.01"
      : "差异基因阈值 p &lt; 0.01";
    return (
      '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
      '<line x1="28" y1="100" x2="258" y2="100" stroke="#444" stroke-width="1.2"/>' +
      '<line x1="140" y1="12" x2="140" y2="100" stroke="#bbb" stroke-dasharray="3 3"/>' +
      '<line x1="28" y1="58" x2="258" y2="58" stroke="#e07a5f" stroke-dasharray="3 2" stroke-width="0.9"/>' +
      dots +
      '<text x="140" y="114" font-size="9.5" text-anchor="middle" fill="#333">Fig.1 Volcano Plot (log2FC vs -log10P)</text>' +
      '<text x="252" y="15" font-size="8.5" text-anchor="end" fill="' +
      (isMirrored ? "#7c2d12" : "#555") +
      '">' +
      topLabel +
      "</text></svg>"
    );
  }

  function drawUmap(rng, isBatchEffect, en) {
    var dots = "";
    for (var i = 0; i < 28; i++) {
      var x1 = (isBatchEffect ? 68 : 118) + (rng() - 0.5) * 44;
      var y1 = 54 + (rng() - 0.5) * 42;
      dots += '<circle cx="' + x1.toFixed(1) + '" cy="' + y1.toFixed(1) + '" r="2.7" fill="#e11d48" fill-opacity="0.82"/>';
      var x2 = (isBatchEffect ? 208 : 148) + (rng() - 0.5) * 46;
      var y2 = 56 + (rng() - 0.5) * 42;
      dots += '<circle cx="' + x2.toFixed(1) + '" cy="' + y2.toFixed(1) + '" r="2.7" fill="#0284c7" fill-opacity="0.82"/>';
    }
    var legend = isBatchEffect
      ? en
        ? "Red: Case (All Tue) | Blue: Ctrl (All Fri Blackout)"
        : "红:癌症(全周二测) | 蓝:对照(全周五断电后测)"
      : en
      ? "Red: Tumor | Blue: Normal (Harmony Integrated)"
      : "红:Tumor | 蓝:Normal (Harmony 已校正批次)";
    return (
      '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
      '<line x1="24" y1="98" x2="256" y2="98" stroke="#444" stroke-width="1.1"/>' +
      '<line x1="24" y1="16" x2="24" y2="98" stroke="#444" stroke-width="1.1"/>' +
      dots +
      '<text x="140" y="14" font-size="8.6" text-anchor="middle" fill="#222">' +
      legend +
      "</text>" +
      '<text x="140" y="113" font-size="9.5" text-anchor="middle" fill="#333">Fig.2 scRNA-seq UMAP (30,000 cells)</text>' +
      "</svg>"
    );
  }

  function drawBar(isBad, en) {
    if (!isBad) {
      return (
        '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
        '<line x1="36" y1="94" x2="246" y2="94" stroke="#333" stroke-width="1.2"/>' +
        '<line x1="36" y1="16" x2="36" y2="94" stroke="#333" stroke-width="1.2"/>' +
        '<rect x="68" y="60" width="38" height="34" fill="#94a3b8"/>' +
        '<line x1="87" y1="53" x2="87" y2="67" stroke="#111" stroke-width="1.3"/>' +
        '<line x1="79" y1="53" x2="95" y2="53" stroke="#111" stroke-width="1.3"/>' +
        '<rect x="164" y="30" width="38" height="64" fill="#2563eb"/>' +
        '<line x1="183" y1="22" x2="183" y2="38" stroke="#111" stroke-width="1.3"/>' +
        '<line x1="175" y1="22" x2="191" y2="22" stroke="#111" stroke-width="1.3"/>' +
        '<text x="135" y="20" font-size="10" text-anchor="middle" fill="#111">** p = 0.003 (n = 12/group)</text>' +
        '<text x="87" y="108" font-size="9.5" text-anchor="middle" fill="#333">Control</text>' +
        '<text x="183" y="108" font-size="9.5" text-anchor="middle" fill="#333">Treated</text>' +
        "</svg>"
      );
    }
    return (
      '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
      '<line x1="36" y1="78" x2="246" y2="78" stroke="#333" stroke-width="1.2"/>' +
      '<line x1="36" y1="14" x2="36" y2="108" stroke="#333" stroke-width="1.2"/>' +
      '<text x="30" y="81" font-size="8.5" text-anchor="end" fill="#333">0%</text>' +
      '<text x="30" y="106" font-size="8.5" text-anchor="end" fill="#b91c1c">-45%</text>' +
      '<rect x="68" y="54" width="38" height="24" fill="#94a3b8"/>' +
      '<line x1="87" y1="24" x2="87" y2="106" stroke="#b91c1c" stroke-width="1.5"/>' +
      '<line x1="78" y1="106" x2="96" y2="106" stroke="#b91c1c" stroke-width="1.5"/>' +
      '<rect x="164" y="22" width="38" height="56" fill="#dc2626"/>' +
      '<text x="183" y="17" font-size="8.6" text-anchor="middle" fill="#b91c1c">' +
      (en ? "Survival 148% (n=1.5 mice)" : "存活率 148% (n=1.5只鼠)") +
      "</text>" +
      '<text x="87" y="116" font-size="8.8" text-anchor="middle" fill="#333">' +
      (en ? "Ctrl (Neg Error!)" : "Ctrl (误差线负值)") +
      "</text>" +
      '<text x="183" y="92" font-size="9" text-anchor="middle" fill="#333">Drug X</text>' +
      "</svg>"
    );
  }

  function drawKm(isSpaghetti, en) {
    var pathA = isSpaghetti
      ? "M 34 24 L 65 48 L 95 26 L 128 66 L 160 35 L 195 78 L 245 52"
      : "M 34 24 L 88 24 L 88 34 L 155 34 L 155 44 L 245 44";
    var pathB = isSpaghetti
      ? "M 34 30 L 65 25 L 95 56 L 128 32 L 160 74 L 195 42 L 245 72"
      : "M 34 24 L 66 24 L 66 48 L 118 48 L 118 72 L 178 72 L 178 88 L 245 88";

    var label = isSpaghetti
      ? en
        ? "Crossed 6x + Goes Up?! Log-rank p = 1e-14"
        : "曲线交叉6次+倒涨! Log-rank p = 1e-14"
      : "Log-rank p = 0.0042 (HR = 0.51)";

    return (
      '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
      '<line x1="34" y1="96" x2="252" y2="96" stroke="#333" stroke-width="1.2"/>' +
      '<line x1="34" y1="16" x2="34" y2="96" stroke="#333" stroke-width="1.2"/>' +
      '<path d="' +
      pathA +
      '" fill="none" stroke="#0284c7" stroke-width="2"/>' +
      '<path d="' +
      pathB +
      '" fill="none" stroke="#e11d48" stroke-width="2"/>' +
      '<text x="246" y="20" font-size="8.5" text-anchor="end" fill="#111">' +
      label +
      "</text>" +
      '<text x="140" y="112" font-size="9.5" text-anchor="middle" fill="#333">Fig.3 Kaplan-Meier Overall Survival</text>' +
      "</svg>"
    );
  }

  function drawPathway(isAiGibberish, en) {
    if (!isAiGibberish) {
      return (
        '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
        '<rect x="20" y="42" width="64" height="32" rx="14" fill="#dbeafe" stroke="#2563eb"/>' +
        '<text x="52" y="61" font-size="10" text-anchor="middle" fill="#1e3a8a">JAK2</text>' +
        '<line x1="88" y1="58" x2="106" y2="58" stroke="#333" stroke-width="1.5"/>' +
        '<rect x="110" y="42" width="64" height="32" rx="14" fill="#dcfce7" stroke="#16a34a"/>' +
        '<text x="142" y="61" font-size="10" text-anchor="middle" fill="#14532d">STAT3</text>' +
        '<line x1="178" y1="58" x2="196" y2="58" stroke="#333" stroke-width="1.5"/>' +
        '<rect x="200" y="42" width="62" height="32" rx="14" fill="#fef3c7" stroke="#d97706"/>' +
        '<text x="231" y="61" font-size="10" text-anchor="middle" fill="#78350f">c-MYC</text>' +
        '<text x="140" y="108" font-size="9.5" text-anchor="middle" fill="#333">Fig.4 Canonical JAK2/STAT3 Pathway</text>' +
        "</svg>"
      );
    }
    return (
      '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fff7ed" stroke="#ea580c"/>' +
      '<ellipse cx="56" cy="54" rx="42" ry="22" fill="#fed7aa" stroke="#ea580c"/>' +
      '<text x="56" y="52" font-size="8.5" text-anchor="middle" fill="#7c2d12">iollotte</text>' +
      '<text x="56" y="63" font-size="8" text-anchor="middle" fill="#7c2d12">sserotgomar</text>' +
      '<path d="M 98 54 Q 120 18 136 54" fill="none" stroke="#ea580c" stroke-width="2"/>' +
      '<ellipse cx="182" cy="56" rx="52" ry="25" fill="#fecdd3" stroke="#e11d48"/>' +
      '<text x="182" y="53" font-size="9" text-anchor="middle" fill="#881337">testtomcels</text>' +
      '<text x="182" y="65" font-size="8" text-anchor="middle" fill="#881337">JAK/dck_pizza??</text>' +
      '<text x="140" y="108" font-size="8.8" text-anchor="middle" fill="#9a3412">' +
      (en ? "Fig.4 AI-Generated Pathway (Garbled Alien Labels)" : "Fig.4 AI Generated Pathway (外星乱码标注)") +
      "</text></svg>"
    );
  }

  function drawRoc(isLeakage, en) {
    var curve = isLeakage
      ? "M 38 94 L 38 18 L 242 18"
      : "M 38 94 Q 58 30 140 24 T 242 18";

    return (
      '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
      '<line x1="38" y1="94" x2="242" y2="94" stroke="#333" stroke-width="1.2"/>' +
      '<line x1="38" y1="18" x2="38" y2="94" stroke="#333" stroke-width="1.2"/>' +
      '<line x1="38" y1="94" x2="242" y2="18" stroke="#bbb" stroke-dasharray="3 3"/>' +
      '<path d="' +
      curve +
      '" fill="none" stroke="' +
      (isLeakage ? "#dc2626" : "#16a34a") +
      '" stroke-width="2.4"/>' +
      '<text x="148" y="64" font-size="9.2" text-anchor="middle" fill="#111">' +
      (isLeakage
        ? en
          ? "Test AUROC = 1.0000 (90-Deg Corner!)"
          : "Test AUROC = 1.0000 (零误差直角!)"
        : "Independent Cohort AUROC = 0.84") +
      "</text>" +
      '<text x="140" y="112" font-size="9.5" text-anchor="middle" fill="#333">Fig.5 Classifier ROC Curve</text>' +
      "</svg>"
    );
  }

  function drawWesternBlot(isCloned, en) {
    if (!isCloned) {
      return (
        '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
        '<rect x="46" y="18" width="196" height="34" rx="2" fill="#e5e7eb" stroke="#9ca3af"/>' +
        '<rect x="46" y="60" width="196" height="32" rx="2" fill="#e5e7eb" stroke="#9ca3af"/>' +
        '<text x="38" y="38" font-size="9" text-anchor="end" fill="#222">p-AKT</text>' +
        '<text x="38" y="79" font-size="9" text-anchor="end" fill="#222">GAPDH</text>' +
        '<ellipse cx="74" cy="35" rx="14" ry="4.2" fill="#374151"/>' +
        '<ellipse cx="120" cy="36" rx="15" ry="5.5" fill="#1f2937"/>' +
        '<ellipse cx="168" cy="34" rx="13" ry="3.2" fill="#4b5563"/>' +
        '<ellipse cx="214" cy="35" rx="16" ry="6.2" fill="#111827"/>' +
        '<ellipse cx="74" cy="76" rx="15" ry="4.8" fill="#1f2937"/>' +
        '<ellipse cx="120" cy="75" rx="14" ry="4.6" fill="#1f2937"/>' +
        '<ellipse cx="168" cy="77" rx="16" ry="4.9" fill="#1f2937"/>' +
        '<ellipse cx="214" cy="76" rx="15" ry="4.7" fill="#1f2937"/>' +
        '<text x="140" y="112" font-size="9.5" text-anchor="middle" fill="#333">Fig.6 Immunoblot (4 Biological Replicates)</text>' +
        "</svg>"
      );
    }
    var clonedBand = function (x, y) {
      return (
        '<path d="M ' +
        (x - 14) +
        " " +
        y +
        " Q " +
        (x - 3) +
        " " +
        (y - 6) +
        " " +
        (x + 13) +
        " " +
        (y + 3) +
        '" stroke="#111827" stroke-width="5.5" stroke-linecap="round" fill="none"/>' +
        '<circle cx="' +
        (x + 14) +
        '" cy="' +
        (y - 5) +
        '" r="1.9" fill="#111827"/>'
      );
    };
    return (
      '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
      '<rect x="46" y="18" width="196" height="34" rx="2" fill="#d1d5db" stroke="#9ca3af"/>' +
      '<rect x="46" y="60" width="196" height="32" rx="2" fill="#d1d5db" stroke="#9ca3af"/>' +
      '<text x="38" y="38" font-size="8.8" text-anchor="end" fill="#222">Target</text>' +
      '<text x="38" y="79" font-size="8.8" text-anchor="end" fill="#222">Actin</text>' +
      '<rect x="148" y="21" width="40" height="27" fill="#ffffff" stroke="#ef4444" stroke-dasharray="2 2"/>' +
      clonedBand(74, 35) +
      clonedBand(120, 35) +
      clonedBand(168, 35) +
      clonedBand(214, 35) +
      clonedBand(74, 76) +
      clonedBand(120, 76) +
      clonedBand(168, 76) +
      clonedBand(214, 76) +
      '<text x="142" y="112" font-size="8.8" text-anchor="middle" fill="#991b1b">' +
      (en ? "Fig.6 Western Blot (8 Cloned Dust Specks + Splice Box)" : "Fig.6 Western Blot (8条带墨点100%克隆+抠图白框)") +
      "</text></svg>"
    );
  }

  function drawHeatmap(rng, isDiagonalJoke, en) {
    var cells = "";
    var palette = ["#2563eb", "#93c5fd", "#f3f4f6", "#fca5a5", "#dc2626"];
    for (var r = 0; r < 5; r++) {
      for (var c = 0; c < 5; c++) {
        var col = r === c ? "#dc2626" : palette[Math.floor(rng() * 4)];
        if (!isDiagonalJoke && ((r < 2 && c < 2) || (r >= 2 && c >= 2))) {
          col = r === c ? "#b91c1c" : "#f87171";
        }
        cells +=
          '<rect x="' +
          (72 + c * 24) +
          '" y="' +
          (26 + r * 14) +
          '" width="23" height="13" fill="' +
          col +
          '"/>';
      }
    }
    var dendro = isDiagonalJoke
      ? '<path d="M 82 24 Q 90 6 105 23 Q 118 9 132 24 Q 152 4 178 24" fill="none" stroke="#b91c1c" stroke-width="1.6"/>' +
        (en
          ? '<text x="198" y="54" font-size="8.2" fill="#991b1b">←Breakthrough:</text>' +
            '<text x="198" y="66" font-size="8" fill="#991b1b">Gene vs Itself</text>' +
            '<text x="198" y="78" font-size="8" fill="#991b1b">hits r = 1.00!</text>'
          : '<text x="200" y="54" font-size="8.5" fill="#991b1b">←重大发现:</text>' +
            '<text x="200" y="66" font-size="8.2" fill="#991b1b">基因与它自己</text>' +
            '<text x="200" y="78" font-size="8.2" fill="#991b1b">相关性 r=1.00!</text>')
      : '<path d="M 84 25 L 84 15 L 108 15 L 108 25 M 156 25 L 156 15 L 180 15 L 180 25 M 96 15 L 96 9 L 168 9 L 168 15" fill="none" stroke="#333" stroke-width="1.1"/>' +
        '<text x="200" y="60" font-size="8.8" fill="#333">2 Modules</text>' +
        '<text x="200" y="73" font-size="8.5" fill="#555">(FDR &lt; 0.01)</text>';

    var diagOverlay = isDiagonalJoke
      ? '<line x1="72" y1="26" x2="191" y2="95" stroke="#fde047" stroke-width="2.4" stroke-dasharray="4 2"/>'
      : "";

    return (
      '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
      dendro +
      cells +
      diagOverlay +
      '<text x="140" y="112" font-size="9" text-anchor="middle" fill="#333">' +
      (isDiagonalJoke
        ? en
          ? "Fig.7 Hand-Drawn Tree + Diagonal r=1.00 Self-Corr"
          : "Fig.7 手绘聚类树 + 对角线自相关 r=1.00 神图"
        : "Fig.7 Co-expression Module Heatmap") +
      "</text></svg>"
    );
  }

  function drawPie(isOver100, en) {
    return (
      '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
      '<circle cx="86" cy="56" r="36" fill="#3b82f6"/>' +
      '<path d="M 86 56 L 86 20 A 36 36 0 0 1 119 71 Z" fill="#f59e0b"/>' +
      '<path d="M 86 56 L 119 71 A 36 36 0 0 1 62 83 Z" fill="#10b981"/>' +
      (isOver100
        ? '<text x="140" y="38" font-size="9.3" font-weight="bold" fill="#b91c1c">• T cells: 78%</text>' +
          '<text x="140" y="55" font-size="9.3" font-weight="bold" fill="#b91c1c">• Macrophages: 65%</text>' +
          '<text x="140" y="72" font-size="9.3" font-weight="bold" fill="#b91c1c">• NK cells: 50%</text>' +
          '<text x="140" y="90" font-size="9" fill="#7f1d1d">' +
          (en ? "Total = 193% (?!!)" : "合计 = 193% (?!!)") +
          "</text>"
        : '<text x="142" y="42" font-size="9.5" fill="#1e3a8a">• T cells: 48%</text>' +
          '<text x="142" y="59" font-size="9.5" fill="#78350f">• Myeloid: 32%</text>' +
          '<text x="142" y="76" font-size="9.5" fill="#065f46">• B / NK: 20%</text>' +
          '<text x="142" y="91" font-size="8.5" fill="#555">Total = 100.0%</text>') +
      '<text x="140" y="112" font-size="9.5" text-anchor="middle" fill="#333">Fig.8 Immune Cell Composition</text>' +
      "</svg>"
    );
  }

  function drawPca(isTwoPoints, en) {
    if (!isTwoPoints) {
      return (
        '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
        '<line x1="30" y1="96" x2="250" y2="96" stroke="#333" stroke-width="1.1"/>' +
        '<line x1="30" y1="16" x2="30" y2="96" stroke="#333" stroke-width="1.1"/>' +
        '<ellipse cx="88" cy="56" rx="34" ry="20" fill="#dbeafe" fill-opacity="0.55" stroke="#2563eb"/>' +
        '<ellipse cx="192" cy="52" rx="34" ry="20" fill="#ffe4e6" fill-opacity="0.55" stroke="#e11d48"/>' +
        '<circle cx="76" cy="52" r="2.8" fill="#2563eb"/><circle cx="92" cy="60" r="2.8" fill="#2563eb"/>' +
        '<circle cx="84" cy="48" r="2.8" fill="#2563eb"/><circle cx="98" cy="55" r="2.8" fill="#2563eb"/>' +
        '<circle cx="182" cy="48" r="2.8" fill="#e11d48"/><circle cx="196" cy="57" r="2.8" fill="#e11d48"/>' +
        '<circle cx="204" cy="49" r="2.8" fill="#e11d48"/><circle cx="188" cy="59" r="2.8" fill="#e11d48"/>' +
        '<text x="140" y="112" font-size="9.5" text-anchor="middle" fill="#333">Fig.9 PCA (PC1 46% vs PC2 21%, n=15/grp)</text>' +
        "</svg>"
      );
    }
    return (
      '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
      '<line x1="30" y1="96" x2="250" y2="96" stroke="#333" stroke-width="1.1"/>' +
      '<line x1="30" y1="16" x2="30" y2="96" stroke="#333" stroke-width="1.1"/>' +
      '<ellipse cx="86" cy="56" rx="40" ry="24" fill="#dbeafe" fill-opacity="0.5" stroke="#2563eb" stroke-dasharray="3 2"/>' +
      '<ellipse cx="196" cy="54" rx="40" ry="24" fill="#ffe4e6" fill-opacity="0.5" stroke="#e11d48" stroke-dasharray="3 2"/>' +
      '<circle cx="72" cy="52" r="3.5" fill="#2563eb"/><circle cx="98" cy="60" r="3.5" fill="#2563eb"/>' +
      '<circle cx="184" cy="49" r="3.5" fill="#e11d48"/><circle cx="208" cy="59" r="3.5" fill="#e11d48"/>' +
      '<circle cx="78" cy="74" r="3.5" fill="#e11d48" fill-opacity="0.35"/>' +
      '<line x1="72" y1="68" x2="84" y2="80" stroke="#991b1b" stroke-width="1.6"/>' +
      '<text x="140" y="16" font-size="8.4" text-anchor="middle" fill="#991b1b">' +
      (en ? "95% Ellipse on n=2 Dots! (3rd Outlier Crossed Out)" : "每组仅 n=2 个点硬画 95% 置信椭圆 (手叉掉跑偏点)") +
      "</text>" +
      '<text x="140" y="112" font-size="9.5" text-anchor="middle" fill="#333">Fig.9 PCA with 95% Confidence Ellipses</text>' +
      "</svg>"
    );
  }

  function drawManhattan(rng, isStratified, en) {
    var pts = "";
    for (var i = 0; i < 64; i++) {
      var x = 32 + i * 3.4;
      var chrCol = Math.floor(i / 6) % 2 === 0 ? "#2563eb" : "#475569";
      var y = isStratified ? 18 + rng() * 52 : 68 + rng() * 24;
      if (!isStratified && (i === 18 || i === 45)) {
        y = 22 + rng() * 12;
        chrCol = "#dc2626";
      }
      if (isStratified && y < 56) chrCol = "#dc2626";
      pts += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="2.1" fill="' + chrCol + '"/>';
    }
    return (
      '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
      '<line x1="28" y1="96" x2="256" y2="96" stroke="#333" stroke-width="1.1"/>' +
      '<line x1="28" y1="56" x2="256" y2="56" stroke="#dc2626" stroke-dasharray="3 2" stroke-width="1"/>' +
      pts +
      '<text x="142" y="14" font-size="8.3" text-anchor="middle" fill="' +
      (isStratified ? "#991b1b" : "#333") +
      '">' +
      (isStratified
        ? en
          ? "λ_GC = 14.8! All 22 Chrs Lit Up (Unadjusted Ancestry)"
          : "λ_GC = 14.8! 全染色体飘红(本地病例 vs 北欧对照未校正)"
        : "GWAS p &lt; 5e-8 (λ_GC = 1.02, PC1-10 adjusted)") +
      "</text>" +
      '<text x="140" y="112" font-size="9.5" text-anchor="middle" fill="#333">Fig.10 Genome-Wide Association Manhattan Plot</text>' +
      "</svg>"
    );
  }

  function drawVenn(isZeroCenter, en) {
    return (
      '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
      '<circle cx="102" cy="48" r="28" fill="#3b82f6" fill-opacity="0.28" stroke="#2563eb"/>' +
      '<circle cx="136" cy="48" r="28" fill="#ef4444" fill-opacity="0.28" stroke="#dc2626"/>' +
      '<circle cx="119" cy="74" r="28" fill="#10b981" fill-opacity="0.28" stroke="#059669"/>' +
      '<text x="84" y="42" font-size="8.5" fill="#1e3a8a">RNA</text>' +
      '<text x="142" y="42" font-size="8.5" fill="#991b1b">Prot</text>' +
      '<text x="111" y="92" font-size="8.5" fill="#065f46">Metab</text>' +
      '<text x="119" y="59" font-size="11" font-weight="bold" text-anchor="middle" fill="#111">' +
      (isZeroCenter ? "0" : "14") +
      "</text>" +
      (isZeroCenter
        ? '<line x1="128" y1="56" x2="170" y2="56" stroke="#b91c1c" stroke-width="1.5"/>' +
          (en
            ? '<text x="174" y="53" font-size="8.2" font-weight="bold" fill="#991b1b">Overlap = 0 Genes!</text>' +
              '<text x="174" y="66" font-size="7.8" fill="#991b1b">"Concordant Core Hub!"</text>'
            : '<text x="174" y="53" font-size="8.5" font-weight="bold" fill="#991b1b">交集 = 0 个基因!</text>' +
              '<text x="174" y="66" font-size="8" fill="#991b1b">硬吹“三组学高度一致”</text>')
        : '<line x1="128" y1="56" x2="170" y2="56" stroke="#475569" stroke-width="1.2"/>' +
          (en
            ? '<text x="174" y="53" font-size="8.6" font-weight="bold" fill="#1e293b">14 Shared</text>' +
              '<text x="174" y="66" font-size="8.4" fill="#475569">Hub Targets</text>'
            : '<text x="174" y="53" font-size="8.6" font-weight="bold" fill="#1e293b">14 个共同</text>' +
              '<text x="174" y="66" font-size="8.4" fill="#475569">核心靶点</text>')) +
      '<text x="140" y="113" font-size="9.5" text-anchor="middle" fill="#333">Fig.11 Multi-Omics Overlap Venn Diagram</text>' +
      "</svg>"
    );
  }

  window.PapersGame.Plots = {
    renderPlot: renderPlot
  };
})();
