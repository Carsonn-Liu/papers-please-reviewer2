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

  function renderPlot(plotType, seed, lang, plotData) {
    var en = lang === "en";
    var rng = mulberry32(seed || 20261211);
    switch (plotType) {
      case "pie_dynamic":
        return drawDynamicPie(plotData, en);
      case "bar_dynamic":
        return drawDynamicBar(plotData, en);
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
      case "heatmap_handdrawn":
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
      case "trunc_bar_bad":
        return drawTruncatedBar(true, en);
      case "trunc_bar_ok":
        return drawTruncatedBar(false, en);
      case "dual_axis_bad":
        return drawDualAxis(true, en);
      case "dual_axis_ok":
        return drawDualAxis(false, en);
      case "overfit_curve_bad":
        return drawOverfitCurve(true, en);
      case "overfit_curve_ok":
        return drawOverfitCurve(false, en);
      case "inverted_axis_bad":
        return drawInvertedAxis(true, en);
      case "inverted_axis_ok":
        return drawInvertedAxis(false, en);
      case "pie_3d_bad":
        return drawPie3D(true, en);
      case "pie_3d_ok":
        return drawPie3D(false, en);
      case "microscopy_clone_bad":
        return drawMicroscopy(rng, true, en);
      case "microscopy_ok":
        return drawMicroscopy(rng, false, en);
      case "wb_overexposed":
        return drawOverexposedBlot(true, en);
      case "wb_clean2_ok":
        return drawOverexposedBlot(false, en);
      case "box_n2_bad":
        return drawBoxplotN2(true, en);
      case "box_ok":
        return drawBoxplotN2(false, en);
      case "scatter_2pts_bad":
        return drawScatter2Pts(true, en);
      case "scatter_ok":
        return drawScatter2Pts(false, en);
      case "bar_capital_t_bad":
        return drawCapitalTBar(true, en);
      case "bar_capital_t_ok":
        return drawCapitalTBar(false, en);
      case "micro_watermark_bad":
        return drawWatermarkMicroscopy(rng, true, en);
      case "micro_watermark_ok":
        return drawWatermarkMicroscopy(rng, false, en);
      case "sort_cols_bad":
        return drawSortedColumnsScatter(true, en);
      case "sort_cols_ok":
        return drawSortedColumnsScatter(rng, false, en);
      case "phylo_banana_bad":
        return drawPhyloTree(true, en);
      case "phylo_ok":
        return drawPhyloTree(false, en);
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

  function drawTruncatedBar(isTruncated, en) {
    if (!isTruncated) {
      return (
        '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
        '<line x1="42" y1="96" x2="250" y2="96" stroke="#333" stroke-width="1.2"/>' +
        '<line x1="42" y1="16" x2="42" y2="96" stroke="#333" stroke-width="1.2"/>' +
        '<text x="38" y="96" font-size="8" text-anchor="end" fill="#555">0%</text>' +
        '<text x="38" y="58" font-size="8" text-anchor="end" fill="#555">50%</text>' +
        '<text x="38" y="22" font-size="8" text-anchor="end" fill="#555">100%</text>' +
        '<rect x="82" y="48" width="42" height="48" fill="#64748b" rx="2"/>' +
        '<line x1="103" y1="41" x2="103" y2="55" stroke="#111" stroke-width="1.3"/>' +
        '<line x1="97" y1="41" x2="109" y2="41" stroke="#111" stroke-width="1.3"/>' +
        '<rect x="162" y="30" width="42" height="66" fill="#0d9488" rx="2"/>' +
        '<line x1="183" y1="24" x2="183" y2="36" stroke="#111" stroke-width="1.3"/>' +
        '<line x1="177" y1="24" x2="189" y2="24" stroke="#111" stroke-width="1.3"/>' +
        '<text x="103" y="106" font-size="8.2" text-anchor="middle" fill="#444">Ctrl (60%)</text>' +
        '<text x="183" y="106" font-size="8.2" text-anchor="middle" fill="#0f766e">Drug (82%)</text>' +
        '<text x="145" y="15" font-size="8.2" text-anchor="middle" fill="#333">q = 0.003 (Zero-Based Y-Axis)</text>' +
        '<text x="140" y="117" font-size="8.8" text-anchor="middle" fill="#333">Fig.12 Clinical Response Rate (%)</text>' +
        "</svg>"
      );
    }
    return (
      '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
      '<line x1="48" y1="96" x2="250" y2="96" stroke="#333" stroke-width="1.2"/>' +
      '<line x1="48" y1="16" x2="48" y2="96" stroke="#b91c1c" stroke-width="1.4"/>' +
      '<text x="44" y="96" font-size="8" font-weight="bold" text-anchor="end" fill="#b91c1c">99.1%</text>' +
      '<text x="44" y="58" font-size="8" font-weight="bold" text-anchor="end" fill="#b91c1c">99.2%</text>' +
      '<text x="44" y="22" font-size="8" font-weight="bold" text-anchor="end" fill="#b91c1c">99.3%</text>' +
      '<rect x="82" y="84" width="44" height="12" fill="#94a3b8" rx="1"/>' +
      '<rect x="164" y="24" width="44" height="72" fill="#dc2626" rx="1"/>' +
      '<text x="104" y="80" font-size="8" text-anchor="middle" fill="#475569">99.13%</text>' +
      '<text x="186" y="21" font-size="8.2" font-weight="bold" text-anchor="middle" fill="#b91c1c">99.25% ***</text>' +
      '<text x="104" y="106" font-size="8.2" text-anchor="middle" fill="#444">Control</text>' +
      '<text x="186" y="106" font-size="8.2" text-anchor="middle" fill="#991b1b">Our Drug</text>' +
      '<text x="150" y="13" font-size="8" font-weight="bold" text-anchor="middle" fill="#991b1b">' +
      (en ? "6x Taller Bar for +0.12% Diff! (Y starts at 99.1%)" : "差 0.12% 硬拉 6 倍高柱子!(Y轴从 99.1% 截断)") +
      "</text>" +
      '<text x="140" y="117" font-size="8.8" text-anchor="middle" fill="#333">Fig.12 Massive Efficacy Breakthrough</text>' +
      "</svg>"
    );
  }

  function drawDualAxis(isSpurious, en) {
    if (!isSpurious) {
      return (
        '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
        '<line x1="34" y1="94" x2="248" y2="94" stroke="#333" stroke-width="1.1"/>' +
        '<line x1="34" y1="18" x2="34" y2="94" stroke="#333" stroke-width="1.1"/>' +
        '<polyline points="42,76 84,68 126,56 168,42 210,30 242,26" fill="none" stroke="#0d9488" stroke-width="2.2"/>' +
        '<polyline points="42,78 84,77 126,79 168,76 210,78 242,77" fill="none" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4 2"/>' +
        '<text x="242" y="21" font-size="8" text-anchor="end" fill="#0f766e">Treated (n=16)</text>' +
        '<text x="242" y="72" font-size="8" text-anchor="end" fill="#475569">Vehicle (n=16)</text>' +
        '<text x="140" y="110" font-size="9" text-anchor="middle" fill="#333">Fig.13 Longitudinal Expression Time-Course (0–24h)</text>' +
        "</svg>"
      );
    }
    return (
      '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
      '<line x1="38" y1="92" x2="242" y2="92" stroke="#333" stroke-width="1.1"/>' +
      '<line x1="38" y1="20" x2="38" y2="92" stroke="#2563eb" stroke-width="1.3"/>' +
      '<line x1="242" y1="20" x2="242" y2="92" stroke="#dc2626" stroke-width="1.3"/>' +
      '<polyline points="46,80 86,62 126,68 166,34 206,42 234,24" fill="none" stroke="#2563eb" stroke-width="2.1"/>' +
      '<polyline points="46,82 86,60 126,70 166,36 206,40 234,26" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 2"/>' +
      '<text x="36" y="28" font-size="7.2" text-anchor="end" fill="#1d4ed8">GeneX</text>' +
      '<text x="36" y="38" font-size="7" text-anchor="end" fill="#1d4ed8">(TPM)</text>' +
      '<text x="245" y="28" font-size="7.2" text-anchor="start" fill="#b91c1c">' +
      (en ? "Micro-" : "微波炉") +
      "</text>" +
      '<text x="245" y="38" font-size="7.2" text-anchor="start" fill="#b91c1c">' +
      (en ? "waves" : "次数") +
      "</text>" +
      '<text x="140" y="15" font-size="8.2" font-weight="bold" text-anchor="middle" fill="#991b1b">' +
      (en ? "Dual-Axis Magic: Gene X vs Lab Microwave Uses (r=0.98!)" : "双Y轴硬凑: 基因表达 vs 实验室微波炉使用次数 (r=0.98!)") +
      "</text>" +
      '<text x="140" y="110" font-size="9" text-anchor="middle" fill="#333">Fig.13 Spurious Dual-Y Axis Correlation</text>' +
      "</svg>"
    );
  }

  function drawOverfitCurve(isOverfit, en) {
    if (!isOverfit) {
      return (
        '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
        '<line x1="34" y1="94" x2="250" y2="94" stroke="#333" stroke-width="1.1"/>' +
        '<line x1="34" y1="18" x2="34" y2="94" stroke="#333" stroke-width="1.1"/>' +
        '<polygon points="44,86 240,34 240,22 44,74" fill="#cbd5e1" fill-opacity="0.45"/>' +
        '<line x1="44" y1="80" x2="240" y2="28" stroke="#2563eb" stroke-width="2"/>' +
        '<circle cx="54" cy="79" r="2.6" fill="#1e3a8a"/><circle cx="72" cy="72" r="2.6" fill="#1e3a8a"/>' +
        '<circle cx="92" cy="69" r="2.6" fill="#1e3a8a"/><circle cx="114" cy="58" r="2.6" fill="#1e3a8a"/>' +
        '<circle cx="136" cy="57" r="2.6" fill="#1e3a8a"/><circle cx="158" cy="48" r="2.6" fill="#1e3a8a"/>' +
        '<circle cx="182" cy="45" r="2.6" fill="#1e3a8a"/><circle cx="204" cy="36" r="2.6" fill="#1e3a8a"/>' +
        '<circle cx="228" cy="31" r="2.6" fill="#1e3a8a"/>' +
        '<text x="242" y="84" font-size="8.5" text-anchor="end" fill="#1e3a8a">Linear R² = 0.78 (CV)</text>' +
        '<text x="140" y="111" font-size="9" text-anchor="middle" fill="#333">Fig.14 Cross-Validated Linear Regression (n=48)</text>' +
        "</svg>"
      );
    }
    return (
      '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
      '<line x1="34" y1="94" x2="250" y2="94" stroke="#333" stroke-width="1.1"/>' +
      '<line x1="34" y1="18" x2="34" y2="94" stroke="#333" stroke-width="1.1"/>' +
      '<path d="M 42 92 C 52 14, 72 18, 86 76 C 100 102, 118 20, 134 32 C 150 44, 162 96, 178 72 C 194 48, 208 16, 224 44 C 234 62, 240 12, 248 18" fill="none" stroke="#dc2626" stroke-width="2.1"/>' +
      '<circle cx="58" cy="42" r="3.4" fill="#111"/><circle cx="86" cy="76" r="3.4" fill="#111"/>' +
      '<circle cx="134" cy="32" r="3.4" fill="#111"/><circle cx="178" cy="72" r="3.4" fill="#111"/>' +
      '<circle cx="208" cy="30" r="3.4" fill="#111"/><circle cx="232" cy="48" r="3.4" fill="#111"/>' +
      '<text x="144" y="15" font-size="8.3" font-weight="bold" text-anchor="middle" fill="#991b1b">' +
      (en ? "Degree-5 Poly Fit on n=6 Dots: R² = 1.0000!" : "6 个散点强拟合 5 次蛇形多项式: R² = 1.0000!") +
      "</text>" +
      '<text x="140" y="111" font-size="9" text-anchor="middle" fill="#333">Fig.14 Perfect Nonlinear Dose Prediction</text>' +
      "</svg>"
    );
  }

  function drawInvertedAxis(isInverted, en) {
    if (!isInverted) {
      return (
        '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
        '<line x1="40" y1="94" x2="248" y2="94" stroke="#333" stroke-width="1.1"/>' +
        '<line x1="40" y1="18" x2="40" y2="94" stroke="#333" stroke-width="1.1"/>' +
        '<text x="36" y="94" font-size="7.8" text-anchor="end" fill="#555">0%</text>' +
        '<text x="36" y="58" font-size="7.8" text-anchor="end" fill="#555">50%</text>' +
        '<text x="36" y="24" font-size="7.8" text-anchor="end" fill="#555">100%</text>' +
        '<path d="M 48 88 C 96 86, 126 74, 152 54 C 178 34, 204 26, 240 24" fill="none" stroke="#16a34a" stroke-width="2.2"/>' +
        '<text x="195" y="64" font-size="8.4" fill="#166534">IC50 = 1.4 μM</text>' +
        '<text x="140" y="111" font-size="9" text-anchor="middle" fill="#333">Fig.15 Standard Dose-Response Curve (0→100%)</text>' +
        "</svg>"
      );
    }
    return (
      '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
      '<line x1="44" y1="94" x2="248" y2="94" stroke="#333" stroke-width="1.1"/>' +
      '<line x1="44" y1="18" x2="44" y2="94" stroke="#b91c1c" stroke-width="1.5"/>' +
      '<text x="40" y="24" font-size="8" font-weight="bold" text-anchor="end" fill="#b91c1c">0%</text>' +
      '<text x="40" y="58" font-size="8" font-weight="bold" text-anchor="end" fill="#b91c1c">50%</text>' +
      '<text x="40" y="94" font-size="8" font-weight="bold" text-anchor="end" fill="#b91c1c">100%</text>' +
      '<polyline points="52,84 92,70 132,54 172,38 212,28 242,22" fill="none" stroke="#16a34a" stroke-width="2.4"/>' +
      '<text x="150" y="15" font-size="8" font-weight="bold" text-anchor="middle" fill="#991b1b">' +
      (en ? "Upside-Down Y-Axis (100%→0%) Hides Survival Crash!" : "Y轴上下倒标 (100%→0%) 把存活率崩盘画成飙升!") +
      "</text>" +
      '<text x="195" y="76" font-size="8.2" fill="#991b1b">' +
      (en ? "Actual: 90% → 8% ↓" : "实际: 90% 跌到 8% ↓") +
      "</text>" +
      '<text x="140" y="111" font-size="9" text-anchor="middle" fill="#333">Fig.15 \"Soaring\" Patient Survival Rate</text>' +
      "</svg>"
    );
  }

  function drawPie3D(isDistorted, en) {
    if (!isDistorted) {
      return (
        '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
        '<rect x="36" y="32" width="112" height="18" fill="#2563eb" rx="2"/>' +
        '<rect x="148" y="32" width="60" height="18" fill="#0d9488"/>' +
        '<rect x="208" y="32" width="36" height="18" fill="#f59e0b" rx="2"/>' +
        '<rect x="36" y="64" width="64" height="18" fill="#2563eb" rx="2"/>' +
        '<rect x="100" y="64" width="98" height="18" fill="#0d9488"/>' +
        '<rect x="198" y="64" width="46" height="18" fill="#f59e0b" rx="2"/>' +
        '<text x="36" y="27" font-size="8.2" fill="#333">Cohort A (54% / 29% / 17% = 100%)</text>' +
        '<text x="36" y="59" font-size="8.2" fill="#333">Cohort B (31% / 47% / 22% = 100%)</text>' +
        '<text x="140" y="109" font-size="9" text-anchor="middle" fill="#333">Fig.16 Normalized Stacked Lineage Proportions</text>' +
        "</svg>"
      );
    }
    return (
      '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
      '<ellipse cx="104" cy="48" rx="64" ry="20" fill="#64748b"/>' +
      '<path d="M 40 48 A 64 20 0 0 1 168 48 L 104 48 Z" fill="#94a3b8"/>' +
      '<path d="M 44 58 L 44 82 A 66 24 0 0 0 164 82 L 164 58 Z" fill="#991b1b"/>' +
      '<path d="M 104 54 L 44 58 A 66 24 0 0 0 164 58 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="1"/>' +
      '<text x="104" y="38" font-size="8" text-anchor="middle" fill="#1e293b">Ctrl: 54%</text>' +
      '<text x="104" y="75" font-size="9" font-weight="bold" text-anchor="middle" fill="#fff">Ours: 28%</text>' +
      '<text x="178" y="42" font-size="8.2" font-weight="bold" fill="#991b1b">' +
      (en ? "3D Perspective" : "3D 透视畸变:") +
      "</text>" +
      '<text x="178" y="55" font-size="8" fill="#991b1b">' +
      (en ? "28% Looks Like" : "28% 挤到前景") +
      "</text>" +
      '<text x="178" y="68" font-size="8" fill="#991b1b">' +
      (en ? "65% Majority!" : "视觉占 65%!") +
      "</text>" +
      '<text x="140" y="111" font-size="9" text-anchor="middle" fill="#333">Fig.16 \"Overwhelming\" 3D Exploded Pie</text>' +
      "</svg>"
    );
  }

  function drawMicroscopy(rng, isCloned, en) {
    if (!isCloned) {
      var cells = "";
      for (var i = 0; i < 16; i++) {
        var cx = 24 + rng() * 230;
        var cy = 18 + rng() * 68;
        var rx = 4 + rng() * 4.5;
        var ry = 3 + rng() * 3.5;
        cells +=
          '<ellipse cx="' +
          cx.toFixed(1) +
          '" cy="' +
          cy.toFixed(1) +
          '" rx="' +
          rx.toFixed(1) +
          '" ry="' +
          ry.toFixed(1) +
          '" fill="#22c55e" fill-opacity="0.45" stroke="#4ade80" stroke-width="0.8"/>' +
          '<circle cx="' +
          (cx + (rng() - 0.5) * 3).toFixed(1) +
          '" cy="' +
          (cy + (rng() - 0.5) * 2).toFixed(1) +
          '" r="1.7" fill="#38bdf8"/>';
      }
      return (
        '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
        '<rect x="12" y="8" width="256" height="86" rx="3" fill="#090d14"/>' +
        cells +
        '<line x1="216" y1="84" x2="256" y2="84" stroke="#fff" stroke-width="2"/>' +
        '<text x="236" y="79" font-size="8" text-anchor="middle" fill="#fff">20 μm</text>' +
        '<text x="140" y="110" font-size="9" text-anchor="middle" fill="#333">Fig.17 Confocal Immunofluorescence (DAPI / GFP)</text>' +
        "</svg>"
      );
    }
    var stamps = "";
    var xs = [46, 118, 190];
    var ys = [30, 64];
    for (var r = 0; r < ys.length; r++) {
      for (var c = 0; c < xs.length; c++) {
        var sx = xs[c];
        var sy = ys[r];
        stamps +=
          '<g transform="translate(' +
          sx +
          "," +
          sy +
          ')">' +
          '<rect x="-24" y="-13" width="48" height="26" fill="none" stroke="#facc15" stroke-width="0.7" stroke-dasharray="2 2"/>' +
          '<ellipse cx="-4" cy="0" rx="9" ry="6" fill="#22c55e" fill-opacity="0.75"/>' +
          '<circle cx="-6" cy="-1" r="2.5" fill="#e879f9"/>' +
          '<path d="M 7 -6 Q 15 0 8 6" fill="none" stroke="#4ade80" stroke-width="2"/>' +
          '<circle cx="14" cy="-7" r="1.4" fill="#f87171"/>' +
          "</g>";
      }
    }
    return (
      '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
      '<rect x="12" y="8" width="256" height="86" rx="3" fill="#090d14"/>' +
      stamps +
      '<line x1="208" y1="84" x2="258" y2="84" stroke="#f87171" stroke-width="2.2"/>' +
      '<text x="233" y="79" font-size="8.6" font-weight="bold" text-anchor="middle" fill="#fca5a5">100 km (!)</text>' +
      '<text x="140" y="110" font-size="8.8" text-anchor="middle" fill="#991b1b">' +
      (en ? "Fig.17 6x Ctrl+V Cloned Cells + 100 km Scale Bar" : "Fig.17 六胞胎 Ctrl+V 荧光细胞 + 100 公里比例尺") +
      "</text></svg>"
    );
  }

  function drawDynamicPie(data, en) {
    var d = data || {
      titleEn: "Fig. Cell Composition (%)",
      titleZh: "Fig. 细胞亚群占比 (%)",
      labelsEn: ["T cells", "Myeloid", "B / NK"],
      labelsZh: ["T 细胞", "髓系细胞", "B / NK 细胞"],
      vals: [48, 32, 20]
    };
    var vals = d.vals || [48, 32, 20];
    var total = vals[0] + vals[1] + vals[2];
    var colors = ["#3b82f6", "#f59e0b", "#10b981"];
    var txtCols = ["#1e3a8a", "#92400e", "#065f46"];
    var labels = en ? d.labelsEn : d.labelsZh;
    var title = en ? d.titleEn : d.titleZh;

    // Build normalized pie slice arcs visually based on proportions so visual doesn't give away the math before checking numbers
    var cx = 82;
    var cy = 56;
    var r = 36;
    var startAng = -Math.PI / 2;
    var slices = "";
    for (var i = 0; i < 3; i++) {
      var frac = total > 0 ? vals[i] / total : 1 / 3;
      var sweep = frac * Math.PI * 2;
      var endAng = startAng + sweep;
      var x1 = cx + r * Math.cos(startAng);
      var y1 = cy + r * Math.sin(startAng);
      var x2 = cx + r * Math.cos(endAng);
      var y2 = cy + r * Math.sin(endAng);
      var largeArc = sweep > Math.PI ? 1 : 0;
      slices +=
        '<path d="M ' +
        cx +
        " " +
        cy +
        " L " +
        x1.toFixed(1) +
        " " +
        y1.toFixed(1) +
        " A " +
        r +
        " " +
        r +
        " 0 " +
        largeArc +
        " 1 " +
        x2.toFixed(1) +
        " " +
        y2.toFixed(1) +
        ' Z" fill="' +
        colors[i] +
        '" stroke="#fbfaf6" stroke-width="1"/>';
      startAng = endAng;
    }

    return (
      '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
      slices +
      '<text x="134" y="38" font-size="9.4" font-weight="bold" fill="' +
      txtCols[0] +
      '">• ' +
      labels[0] +
      ": " +
      vals[0] +
      "%</text>" +
      '<text x="134" y="57" font-size="9.4" font-weight="bold" fill="' +
      txtCols[1] +
      '">• ' +
      labels[1] +
      ": " +
      vals[1] +
      "%</text>" +
      '<text x="134" y="76" font-size="9.4" font-weight="bold" fill="' +
      txtCols[2] +
      '">• ' +
      labels[2] +
      ": " +
      vals[2] +
      "%</text>" +
      '<text x="134" y="92" font-size="8" fill="#64748b">' +
      (en ? "(Exhaustive mutually exclusive subsets)" : "(互斥完备亚群构成比)") +
      "</text>" +
      '<text x="140" y="112" font-size="9.2" text-anchor="middle" fill="#333">' +
      title +
      "</text></svg>"
    );
  }

  function drawDynamicBar(data, en) {
    var d = data || {
      yMin: 0,
      yMax: 100,
      ctrlVal: 56,
      drugVal: 81,
      isTruncated: false,
      titleEn: "Fig. Response Rate (%)",
      titleZh: "Fig. 临床应答率 (%)"
    };
    var yMin = d.yMin;
    var yMax = d.yMax;
    var yMid = +((yMin + yMax) / 2).toFixed(1);
    var span = Math.max(0.1, yMax - yMin);
    var hCtrl = Math.max(8, Math.min(76, ((d.ctrlVal - yMin) / span) * 76));
    var hDrug = Math.max(8, Math.min(76, ((d.drugVal - yMin) / span) * 76));
    var yCtrl = 94 - hCtrl;
    var yDrug = 94 - hDrug;
    var axisCol = d.isTruncated ? "#b91c1c" : "#333";
    var drugCol = d.isTruncated ? "#dc2626" : "#0d9488";
    var title = en ? d.titleEn : d.titleZh;
    var fmt = function (v) {
      return Number.isInteger(v) ? v + "%" : v.toFixed(1) + "%";
    };

    return (
      '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
      '<line x1="48" y1="94" x2="250" y2="94" stroke="#333" stroke-width="1.2"/>' +
      '<line x1="48" y1="16" x2="48" y2="94" stroke="' +
      axisCol +
      '" stroke-width="1.3"/>' +
      '<text x="44" y="95" font-size="7.8" font-weight="bold" text-anchor="end" fill="' +
      axisCol +
      '">' +
      fmt(yMin) +
      "</text>" +
      '<text x="44" y="57" font-size="7.8" text-anchor="end" fill="' +
      axisCol +
      '">' +
      fmt(yMid) +
      "</text>" +
      '<text x="44" y="21" font-size="7.8" text-anchor="end" fill="' +
      axisCol +
      '">' +
      fmt(yMax) +
      "</text>" +
      '<rect x="86" y="' +
      yCtrl.toFixed(1) +
      '" width="44" height="' +
      hCtrl.toFixed(1) +
      '" fill="#64748b" rx="2"/>' +
      '<rect x="166" y="' +
      yDrug.toFixed(1) +
      '" width="44" height="' +
      hDrug.toFixed(1) +
      '" fill="' +
      drugCol +
      '" rx="2"/>' +
      '<text x="108" y="' +
      (yCtrl - 4).toFixed(1) +
      '" font-size="8.2" text-anchor="middle" fill="#334155">' +
      fmt(d.ctrlVal) +
      "</text>" +
      '<text x="188" y="' +
      (yDrug - 4).toFixed(1) +
      '" font-size="8.2" font-weight="bold" text-anchor="middle" fill="' +
      drugCol +
      '">' +
      fmt(d.drugVal) +
      (d.isTruncated ? " ***" : "") +
      "</text>" +
      '<text x="108" y="104" font-size="8.2" text-anchor="middle" fill="#444">Control</text>' +
      '<text x="188" y="104" font-size="8.2" text-anchor="middle" fill="#111">Treated</text>' +
      '<text x="140" y="116" font-size="8.8" text-anchor="middle" fill="#333">' +
      title +
      "</text></svg>"
    );
  }

  function drawOverexposedBlot(isVoid, en) {
    if (!isVoid) {
      return (
        '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
        '<rect x="26" y="16" width="228" height="72" rx="2" fill="#e2e8f0" stroke="#94a3b8"/>' +
        '<ellipse cx="64" cy="38" rx="16" ry="5" fill="#334155"/><ellipse cx="114" cy="37" rx="14" ry="4.5" fill="#475569"/>' +
        '<ellipse cx="166" cy="39" rx="15" ry="5.5" fill="#1e293b"/><ellipse cx="216" cy="38" rx="17" ry="6" fill="#0f172a"/>' +
        '<ellipse cx="64" cy="68" rx="15" ry="4.2" fill="#334155"/><ellipse cx="114" cy="68" rx="15" ry="4.4" fill="#334155"/>' +
        '<ellipse cx="166" cy="68" rx="15" ry="4.3" fill="#334155"/><ellipse cx="216" cy="68" rx="15" ry="4.5" fill="#334155"/>' +
        '<text x="20" y="41" font-size="7.5" text-anchor="end" fill="#333">Tgt</text>' +
        '<text x="20" y="71" font-size="7.5" text-anchor="end" fill="#333">Act</text>' +
        '<text x="140" y="106" font-size="9" text-anchor="middle" fill="#333">' +
        (en ? "Fig.18 Full-Membrane Linear Exposure Blot (kDa Labeled)" : "Fig.18 线性曝光完整电泳原胶（含分子量标尺）") +
        "</text></svg>"
      );
    }
    return (
      '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
      '<rect x="24" y="16" width="232" height="68" rx="2" fill="#09090b" stroke="#dc2626" stroke-width="1.6"/>' +
      '<text x="140" y="45" font-size="10" font-weight="bold" text-anchor="middle" fill="#f87171">' +
      (en ? "400% OVEREXPOSED SOLID BLACK VOID" : "400% 极限过曝纯黑砖块（条带全糊死）") +
      "</text>" +
      '<text x="140" y="63" font-size="8.4" text-anchor="middle" fill="#fca5a5">' +
      (en ? "\"Proves Ubiquitous High Expression Across All Lanes!\"" : "作者注解：“强有力证明全泳道普遍超高表达！”") +
      "</text>" +
      '<text x="140" y="106" font-size="9" text-anchor="middle" fill="#991b1b">Fig.18 Western Blot (Saturation 400%)</text>' +
      "</svg>"
    );
  }

  function drawBoxplotN2(isN2, en) {
    if (!isN2) {
      return (
        '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
        '<line x1="34" y1="94" x2="246" y2="94" stroke="#333" stroke-width="1.1"/>' +
        '<line x1="34" y1="18" x2="34" y2="94" stroke="#333" stroke-width="1.1"/>' +
        '<line x1="94" y1="44" x2="94" y2="86" stroke="#475569" stroke-width="1.4"/>' +
        '<rect x="74" y="56" width="40" height="22" fill="#cbd5e1" stroke="#334155" stroke-width="1.3"/>' +
        '<line x1="74" y1="68" x2="114" y2="68" stroke="#0f172a" stroke-width="2"/>' +
        '<line x1="186" y1="22" x2="186" y2="62" stroke="#0f766e" stroke-width="1.4"/>' +
        '<rect x="166" y="32" width="40" height="22" fill="#99f6e4" stroke="#0f766e" stroke-width="1.3"/>' +
        '<line x1="166" y1="43" x2="206" y2="43" stroke="#134e4a" stroke-width="2"/>' +
        '<text x="94" y="104" font-size="8.2" text-anchor="middle" fill="#444">Ctrl (n=24)</text>' +
        '<text x="186" y="104" font-size="8.2" text-anchor="middle" fill="#0f766e">Drug (n=24)</text>' +
        '<text x="140" y="116" font-size="8.8" text-anchor="middle" fill="#333">Fig.19 Boxplot with IQR &amp; Jitter (q = 0.002)</text>' +
        "</svg>"
      );
    }
    return (
      '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
      '<line x1="34" y1="94" x2="246" y2="94" stroke="#333" stroke-width="1.1"/>' +
      '<line x1="34" y1="18" x2="34" y2="94" stroke="#333" stroke-width="1.1"/>' +
      '<line x1="94" y1="36" x2="94" y2="86" stroke="#b91c1c" stroke-width="1.4"/>' +
      '<rect x="72" y="48" width="44" height="26" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>' +
      '<line x1="72" y1="61" x2="116" y2="61" stroke="#991b1b" stroke-width="2"/>' +
      '<circle cx="94" cy="48" r="3.4" fill="#111"/><circle cx="94" cy="74" r="3.4" fill="#111"/>' +
      '<line x1="186" y1="24" x2="186" y2="70" stroke="#b91c1c" stroke-width="1.4"/>' +
      '<rect x="164" y="34" width="44" height="24" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>' +
      '<line x1="164" y1="46" x2="208" y2="46" stroke="#991b1b" stroke-width="2"/>' +
      '<circle cx="186" cy="34" r="3.4" fill="#111"/><circle cx="186" cy="58" r="3.4" fill="#111"/>' +
      '<text x="142" y="15" font-size="8.2" font-weight="bold" text-anchor="middle" fill="#991b1b">' +
      (en ? "Full Quartiles + Whiskers Drawn on n = 2 Samples/Grp!" : "每组仅 n = 2 个点硬画四分位箱线图+上下须!") +
      "</text>" +
      '<text x="94" y="104" font-size="8.2" text-anchor="middle" fill="#991b1b">Ctrl (n=2)</text>' +
      '<text x="186" y="104" font-size="8.2" text-anchor="middle" fill="#991b1b">Drug (n=2)</text>' +
      '<text x="140" y="116" font-size="8.8" text-anchor="middle" fill="#333">Fig.19 \"Distribution\" Boxplot (n = 2)</text>' +
      "</svg>"
    );
  }

  function drawScatter2Pts(isTwoPts, en) {
    if (!isTwoPts) {
      return (
        '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
        '<line x1="34" y1="94" x2="248" y2="94" stroke="#333" stroke-width="1.1"/>' +
        '<line x1="34" y1="18" x2="34" y2="94" stroke="#333" stroke-width="1.1"/>' +
        '<line x1="44" y1="84" x2="238" y2="28" stroke="#0d9488" stroke-width="2"/>' +
        '<circle cx="52" cy="80" r="2.5" fill="#0f766e"/><circle cx="68" cy="78" r="2.5" fill="#0f766e"/>' +
        '<circle cx="84" cy="70" r="2.5" fill="#0f766e"/><circle cx="102" cy="69" r="2.5" fill="#0f766e"/>' +
        '<circle cx="122" cy="60" r="2.5" fill="#0f766e"/><circle cx="144" cy="56" r="2.5" fill="#0f766e"/>' +
        '<circle cx="164" cy="48" r="2.5" fill="#0f766e"/><circle cx="186" cy="44" r="2.5" fill="#0f766e"/>' +
        '<circle cx="206" cy="36" r="2.5" fill="#0f766e"/><circle cx="228" cy="32" r="2.5" fill="#0f766e"/>' +
        '<text x="240" y="84" font-size="8.4" text-anchor="end" fill="#0f766e">Spearman ρ = 0.81 (n=32, q=0.001)</text>' +
        '<text x="140" y="111" font-size="9" text-anchor="middle" fill="#333">Fig.20 Biomarker Validation Correlation</text>' +
        "</svg>"
      );
    }
    return (
      '<svg viewBox="0 0 280 120" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="280" height="120" rx="4" fill="#fbfaf6" stroke="#d6d0c4"/>' +
      '<line x1="34" y1="94" x2="248" y2="94" stroke="#333" stroke-width="1.1"/>' +
      '<line x1="34" y1="18" x2="34" y2="94" stroke="#333" stroke-width="1.1"/>' +
      '<line x1="68" y1="78" x2="216" y2="30" stroke="#dc2626" stroke-width="2.4"/>' +
      '<circle cx="68" cy="78" r="4.5" fill="#111"/><circle cx="216" cy="30" r="4.5" fill="#111"/>' +
      '<text x="142" y="16" font-size="8.4" font-weight="bold" text-anchor="middle" fill="#991b1b">' +
      (en ? "n = 2 Dots Connected by Straight Line: R² = 1.0000!" : "就 2 个散点拿直尺连成一线，狂吹 R² = 1.0000!") +
      "</text>" +
      '<text x="238" y="84" font-size="8.4" font-weight="bold" text-anchor="end" fill="#b91c1c">R² = 1.0000 (p = NaN)</text>' +
      '<text x="140" y="111" font-size="9" text-anchor="middle" fill="#333">Fig.20 Nobel-Tier Perfect Linear Law (n = 2)</text>' +
      "</svg>"
    );
  }

  /* 21. 柱状图手打大写字母 T 假装误差棒 vs 正常 ±SD 柱状图 */
  function drawCapitalTBar(isBad, en) {
    var bars = [
      { label: "Ctrl", h: 20, col: "#64748b", sd: 5 },
      { label: "Low", h: 30, col: "#3b82f6", sd: 6 },
      { label: "Med", h: 39, col: "#f59e0b", sd: 7 },
      { label: "High", h: 48, col: "#dc2626", sd: 8 }
    ];
    var parts = "";
    for (var i = 0; i < bars.length; i++) {
      var b = bars[i];
      var bx = 54 + i * 50;
      var by = 88 - b.h;
      parts +=
        '<rect x="' +
        bx +
        '" y="' +
        by +
        '" width="28" height="' +
        b.h +
        '" fill="' +
        b.col +
        '" opacity="0.86" rx="1"/>';
      parts +=
        '<text x="' +
        (bx + 14) +
        '" y="98" font-size="7.5" text-anchor="middle" fill="#444">' +
        b.label +
        "</text>";
      if (isBad) {
        var tilt = i === 1 ? -5 : i === 2 ? 4 : i === 3 ? -3 : 0;
        var floatGap = i === 2 ? -3 : -1;
        parts +=
          '<text x="' +
          (bx + 14) +
          '" y="' +
          (by + floatGap) +
          '" font-size="18" font-weight="bold" font-family="Georgia, Times New Roman, serif" text-anchor="middle" fill="#111" transform="rotate(' +
          tilt +
          " " +
          (bx + 14) +
          " " +
          (by + floatGap) +
          ')">T</text>';
      } else {
        var cx = bx + 14;
        parts +=
          '<line x1="' +
          cx +
          '" y1="' +
          (by - b.sd) +
          '" x2="' +
          cx +
          '" y2="' +
          (by + b.sd) +
          '" stroke="#111" stroke-width="1.3"/>' +
          '<line x1="' +
          (cx - 5) +
          '" y1="' +
          (by - b.sd) +
          '" x2="' +
          (cx + 5) +
          '" y2="' +
          (by - b.sd) +
          '" stroke="#111" stroke-width="1.3"/>' +
          '<line x1="' +
          (cx - 5) +
          '" y1="' +
          (by + b.sd) +
          '" x2="' +
          (cx + 5) +
          '" y2="' +
          (by + b.sd) +
          '" stroke="#111" stroke-width="1.3"/>';
        parts +=
          '<circle cx="' + (cx - 4) + '" cy="' + (by - 2) + '" r="1.7" fill="#fff" stroke="#111" stroke-width="0.9"/>' +
          '<circle cx="' + (cx + 4) + '" cy="' + (by + 3) + '" r="1.7" fill="#fff" stroke="#111" stroke-width="0.9"/>' +
          '<circle cx="' + (cx + 1) + '" cy="' + (by - 4) + '" r="1.7" fill="#fff" stroke="#111" stroke-width="0.9"/>';
      }
    }
    var banner = isBad
      ? '<rect x="38" y="4" width="218" height="14" rx="2" fill="#fee2e2" stroke="#dc2626" stroke-width="0.8"/>' +
        '<text x="147" y="13.5" font-size="7.6" font-weight="bold" text-anchor="middle" fill="#b91c1c">' +
        (en ? 'Typed serif capital letter "T" pasted as error bars!' : "直接手打加粗衬线大写字母 T 假装误差棒?!") +
        "</text>"
      : '<text x="254" y="14" font-size="7.5" text-anchor="end" fill="#15803d">Mean ± SD (n = 8 / arm)</text>';
    var cap = isBad
      ? en
        ? 'Fig.21 Biomarker Expression (Typed "T" Error Bars)'
        : 'Fig.21 标志物表达柱状图（手打字母 "T" 误差棒）'
      : "Fig.21 Biomarker Expression (Mean ± SD, n = 8)";
    return (
      '<svg class="svg-plot" viewBox="0 0 280 118" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="280" height="118" fill="#fdfcf9"/>' +
      '<line x1="36" y1="18" x2="36" y2="88" stroke="#333" stroke-width="1.3"/>' +
      '<line x1="36" y1="88" x2="258" y2="88" stroke="#333" stroke-width="1.3"/>' +
      '<text x="32" y="25" font-size="7" text-anchor="end" fill="#555">100</text>' +
      '<text x="32" y="57" font-size="7" text-anchor="end" fill="#555">50</text>' +
      '<text x="32" y="89" font-size="7" text-anchor="end" fill="#555">0</text>' +
      parts +
      banner +
      '<text x="140" y="112" font-size="8.8" text-anchor="middle" fill="#333">' +
      cap +
      "</text>" +
      "</svg>"
    );
  }

  /* 22. 带付费图库半透明水印的病理切片 vs 正常标定 H&E 切片 */
  function drawWatermarkMicroscopy(rng, isBad, en) {
    var cells = "";
    for (var i = 0; i < 34; i++) {
      var cx = 34 + rng() * 212;
      var cy = 18 + rng() * 68;
      var rx = 5 + rng() * 6;
      var ry = 4 + rng() * 4;
      cells +=
        '<ellipse cx="' +
        cx.toFixed(1) +
        '" cy="' +
        cy.toFixed(1) +
        '" rx="' +
        rx.toFixed(1) +
        '" ry="' +
        ry.toFixed(1) +
        '" fill="#f4b6c2" opacity="0.65" stroke="#d9899e" stroke-width="0.6"/>' +
        '<circle cx="' +
        (cx + (rng() - 0.5) * 2.5).toFixed(1) +
        '" cy="' +
        (cy + (rng() - 0.5) * 2).toFixed(1) +
        '" r="' +
        (1.6 + rng() * 1.4).toFixed(1) +
        '" fill="#5b21b6" opacity="0.82"/>';
    }
    var overlay = "";
    if (isBad) {
      overlay =
        '<g opacity="0.52">' +
        '<line x1="26" y1="10" x2="254" y2="92" stroke="#111" stroke-width="0.9" stroke-dasharray="4,3"/>' +
        '<line x1="254" y1="10" x2="26" y2="92" stroke="#111" stroke-width="0.9" stroke-dasharray="4,3"/>' +
        '<line x1="140" y1="10" x2="254" y2="52" stroke="#111" stroke-width="0.7" stroke-dasharray="3,3"/>' +
        '<line x1="26" y1="52" x2="140" y2="92" stroke="#111" stroke-width="0.7" stroke-dasharray="3,3"/>' +
        "</g>" +
        '<g transform="rotate(-16 140 52)" opacity="0.78">' +
        '<text x="140" y="34" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#1e293b" letter-spacing="1.2">STOCK PHOTO · PREVIEW</text>' +
        '<text x="140" y="56" font-size="12.5" font-weight="bold" text-anchor="middle" fill="#b91c1c" letter-spacing="1.4">© WATERMARK · PAY TO REMOVE</text>' +
        '<text x="140" y="76" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#1e293b" letter-spacing="1.2">SAMPLE IMAGE #88412</text>' +
        "</g>" +
        '<rect x="190" y="14" width="60" height="13" rx="2" fill="#fef08a" stroke="#b45309" stroke-width="0.8"/>' +
        '<text x="220" y="23" font-size="7.3" font-weight="bold" text-anchor="middle" fill="#92400e">$29 LICENSE</text>';
    } else {
      overlay =
        '<rect x="184" y="76" width="64" height="12" rx="1.5" fill="rgba(255,255,255,0.88)" stroke="#475569" stroke-width="0.6"/>' +
        '<line x1="190" y1="83.5" x2="214" y2="83.5" stroke="#111" stroke-width="1.8"/>' +
        '<text x="218" y="85" font-size="7.2" font-weight="bold" fill="#111">50 μm</text>' +
        '<rect x="30" y="14" width="68" height="12" rx="1.5" fill="rgba(255,255,255,0.86)"/>' +
        '<text x="34" y="22.5" font-size="7" fill="#334155">H&amp;E · 40× Raw TIFF</text>';
    }
    var cap = isBad
      ? en
        ? "Fig.22 Patient Tumor H&E Biopsy (Stock Watermark!)"
        : "Fig.22 患者肿瘤 H&E 病理切片（付费图库水印未去？！）"
      : "Fig.22 Patient Tumor H&E Biopsy (40×, Scale = 50 μm)";
    return (
      '<svg class="svg-plot" viewBox="0 0 280 118" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="280" height="118" fill="#fdfcf9"/>' +
      '<defs><clipPath id="heSlideClip"><rect x="26" y="10" width="228" height="82" rx="3"/></clipPath></defs>' +
      '<rect x="26" y="10" width="228" height="82" rx="3" fill="#fce7f3" stroke="#64748b" stroke-width="1.2"/>' +
      '<g clip-path="url(#heSlideClip)">' +
      cells +
      overlay +
      "</g>" +
      '<text x="140" y="110" font-size="8.8" text-anchor="middle" fill="#333">' +
      cap +
      "</text>" +
      "</svg>"
    );
  }

  /* 23. 表格 X/Y 两列各自单独排序伪造 r=0.998 vs 正常按样本ID配对散点图 */
  function drawSortedColumnsScatter(rngOrBad, isBadOrEn, maybeEn) {
    var isBad = typeof rngOrBad === "boolean" ? rngOrBad : isBadOrEn;
    var en = typeof rngOrBad === "boolean" ? isBadOrEn : maybeEn;
    var rng = typeof rngOrBad === "function" ? rngOrBad : mulberry32(7331);
    var dots = "";
    var linePart = "";
    if (isBad) {
      var pts = [];
      for (var i = 0; i < 18; i++) {
        var t = i / 17;
        var sx = 42 + t * 204;
        var sy = 86 - (Math.pow(t, 1.05) * 60 + Math.sin(t * 3.1) * 2.5);
        pts.push(sx.toFixed(1) + "," + sy.toFixed(1));
        dots += '<circle cx="' + sx.toFixed(1) + '" cy="' + sy.toFixed(1) + '" r="2.7" fill="#dc2626" opacity="0.88"/>';
      }
      linePart =
        '<polyline points="' + pts.join(" ") + '" fill="none" stroke="#991b1b" stroke-width="1.2" stroke-dasharray="3,2"/>' +
        '<rect x="44" y="8" width="128" height="23" rx="2.5" fill="#fee2e2" stroke="#dc2626" stroke-width="0.8"/>' +
        '<text x="108" y="18" font-size="7.1" font-weight="bold" text-anchor="middle" fill="#b91c1c">Col A ▲ &amp; Col B ▲ (Sorted Separately!)</text>' +
        '<text x="108" y="27.5" font-size="7" font-weight="bold" text-anchor="middle" fill="#991b1b">' +
        (en ? "r = 0.998 (All Patient IDs Unpaired!)" : "r = 0.998（两列各自升序拆散病人配对！）") +
        "</text>";
    } else {
      linePart =
        '<polygon points="44,82 244,44 244,24 44,68" fill="#bfdbfe" opacity="0.4"/>' +
        '<line x1="44" y1="75" x2="244" y2="34" stroke="#1d4ed8" stroke-width="1.6"/>' +
        '<text x="248" y="16" font-size="7.5" font-weight="bold" text-anchor="end" fill="#15803d">r = 0.64, p = 0.0021 (Paired IDs, n = 24)</text>';
      for (var j = 0; j < 24; j++) {
        var u = j / 23;
        var gx = 46 + u * 194 + (rng() - 0.5) * 6;
        var gy = 75 - u * 41 + (rng() - 0.5) * 20;
        if (gy < 20) gy = 20;
        if (gy > 86) gy = 86;
        dots += '<circle cx="' + gx.toFixed(1) + '" cy="' + gy.toFixed(1) + '" r="2.4" fill="#2563eb" opacity="0.82"/>';
      }
    }
    var cap = isBad
      ? en
        ? "Fig.23 Age vs Biomarker (Independently Sorted Columns!)"
        : "Fig.23 年龄 vs 标志物（两列各自单独排序！）"
      : "Fig.23 Age vs Biomarker (Matched Patient-ID Scatter)";
    return (
      '<svg class="svg-plot" viewBox="0 0 280 118" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="280" height="118" fill="#fdfcf9"/>' +
      '<line x1="36" y1="16" x2="36" y2="88" stroke="#333" stroke-width="1.3"/>' +
      '<line x1="36" y1="88" x2="254" y2="88" stroke="#333" stroke-width="1.3"/>' +
      '<text x="145" y="99" font-size="7.2" text-anchor="middle" fill="#555">Patient Age (yrs) →</text>' +
      '<text x="14" y="54" font-size="7.2" text-anchor="middle" fill="#555" transform="rotate(-90 14 54)">Biomarker</text>' +
      linePart +
      dots +
      '<text x="140" y="112" font-size="8.6" text-anchor="middle" fill="#333">' +
      cap +
      "</text>" +
      "</svg>"
    );
  }

  /* 24. 不做序列比对强行建进化树把人类和香蕉聚成亲姐妹 vs 正常 MAFFT+IQ-TREE 进化树 */
  function drawPhyloTree(isBad, en) {
    var tree = "";
    var banner = "";
    if (isBad) {
      tree =
        '<path d="M 32 54 L 62 54 M 62 28 L 62 80 M 62 28 L 118 28 M 118 18 L 118 38 M 118 18 L 178 18 M 118 38 L 178 38 M 62 80 L 106 80 M 106 60 L 106 90 M 106 60 L 146 60 M 146 52 L 146 68 M 146 52 L 178 52 M 146 68 L 178 68 M 106 90 L 178 90" fill="none" stroke="#991b1b" stroke-width="1.6"/>' +
        '<rect x="176" y="10" width="96" height="34" rx="3" fill="#fee2e2" stroke="#dc2626" stroke-width="0.9" stroke-dasharray="3,2"/>' +
        '<text x="183" y="21" font-size="8" font-weight="bold" fill="#b91c1c">' + (en ? "Human (Homo sapiens)" : "人类 (Homo sapiens)") + "</text>" +
        '<text x="183" y="40" font-size="8" font-weight="bold" fill="#b91c1c">' + (en ? "Banana (Musa acuminata)" : "香蕉 (Musa acuminata)") + "</text>" +
        '<text x="183" y="55" font-size="7.6" fill="#334155">' + (en ? "Mouse (Mus musculus)" : "小鼠 (Mus musculus)") + "</text>" +
        '<text x="183" y="71" font-size="7.6" fill="#334155">E. coli (Bacteria)</text>' +
        '<text x="183" y="93" font-size="7.6" fill="#334155">' + (en ? "Chimpanzee (Outgroup?!)" : "黑猩猩（外群?!）") + "</text>" +
        '<text x="108" y="25" font-size="7" font-weight="bold" text-anchor="end" fill="#dc2626">99%</text>';
      banner =
        '<rect x="28" y="2" width="144" height="12" rx="2" fill="#fef3c7" stroke="#d97706" stroke-width="0.7"/>' +
        '<text x="100" y="10.5" font-size="6.8" font-weight="bold" text-anchor="middle" fill="#92400e">' +
        (en ? "Skipped MSA! Built on raw byte order" : "跳过多序列比对！人类与香蕉成亲姐妹") +
        "</text>";
    } else {
      tree =
        '<path d="M 32 58 L 60 58 M 60 36 L 60 88 M 60 88 L 178 88 M 60 36 L 94 36 M 94 26 L 94 66 M 94 66 L 178 66 M 94 26 L 130 26 M 130 18 L 130 48 M 130 48 L 178 48 M 130 18 L 154 18 M 154 14 L 154 32 M 154 14 L 178 14 M 154 32 L 178 32" fill="none" stroke="#1e3a8a" stroke-width="1.6"/>' +
        '<text x="183" y="17" font-size="7.8" font-weight="bold" fill="#1e293b">Human</text>' +
        '<text x="183" y="35" font-size="7.8" font-weight="bold" fill="#1e293b">Chimpanzee</text>' +
        '<text x="183" y="51" font-size="7.6" fill="#334155">Mouse</text>' +
        '<text x="183" y="69" font-size="7.6" fill="#334155">Zebrafish</text>' +
        '<text x="183" y="91" font-size="7.6" fill="#475569">E. coli (Outgroup)</text>' +
        '<text x="148" y="15" font-size="6.8" text-anchor="end" fill="#15803d">100</text>' +
        '<text x="124" y="24" font-size="6.8" text-anchor="end" fill="#15803d">99</text>' +
        '<text x="88" y="34" font-size="6.8" text-anchor="end" fill="#15803d">98</text>';
      banner =
        '<text x="272" y="12" font-size="7" text-anchor="end" fill="#15803d">MAFFT + IQ-TREE (1000 UFBoot)</text>';
    }
    var cap = isBad
      ? en
        ? "Fig.24 Whole-Proteome Phylogeny (Human = Banana Sister Clade!)"
        : "Fig.24 进化树（未做比对：人类与香蕉聚成亲姐妹！）"
      : "Fig.24 Rooted ML Phylogeny (Aligned Orthologs, 1000 Boot)";
    return (
      '<svg class="svg-plot" viewBox="0 0 280 118" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="280" height="118" fill="#fdfcf9"/>' +
      tree +
      banner +
      '<text x="140" y="112" font-size="8.6" text-anchor="middle" fill="#333">' +
      cap +
      "</text>" +
      "</svg>"
    );
  }

  window.PapersGame.Plots = {
    renderPlot: renderPlot
  };
})();
