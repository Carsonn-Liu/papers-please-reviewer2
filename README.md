<div align="center">

# Papers, Please! (Reviewer #2 Edition)

<p><em>Glory to Peer Review. Your <code>p = 0.058</code> is not "trending toward significance."</em></p>

<p>
  <a href="./README.md"><img src="https://img.shields.io/badge/English-b91c1c?style=flat-square" alt="English" /></a>
  <a href="./README.zh-CN.md"><img src="https://img.shields.io/badge/%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-e5e7eb?style=flat-square" alt="简体中文" /></a>
</p>

<p>
  <a href="https://reviewer2.xcliu.me/"><img src="https://img.shields.io/badge/Play_Live-reviewer2.xcliu.me-16a34a?style=flat-square" alt="Play Live" /></a>
  <img src="https://img.shields.io/badge/Conda_Env-Not_Required-3b82f6?style=flat-square" alt="Conda Env Not Required" />
  <a href="https://github.com/Carsonn-Liu/papers-please-reviewer2/stargazers"><img src="https://img.shields.io/github/stars/Carsonn-Liu/papers-please-reviewer2?style=flat-square&color=f59e0b" alt="GitHub Stars" /></a>
</p>

</div>

A bioinformatics and academic peer-review satire game inspired by *Papers, Please*. You sit behind the desk as Reviewer #2, trying to pay rent and fund your triple iced Americanos while deciding which manuscripts deserve publication and which belong straight in the shredder.

Built in plain HTML, CSS, and JavaScript. Works on mobile and desktop browsers, and actually runs on the first try (unlike most repositories marked *"code available upon reasonable request"*).

## Your Shift at the Desk

Each incoming manuscript has five inspectable sections: **Abstract**, **Methods**, **Figure**, **Statistics**, and **Code & Data**.

1. **Spot the crime**: Tap the suspicious section or plot to lock hard evidence and collect a Sharp Reject bonus.
2. **Slam the stamp**: Hit **DESK REJECT** or **PASS**. Publish junk science and PubPeer sleuths will tear you apart within the hour; desk-reject a solid paper and your rival journal puts it on the cover.
3. **Survive the night**: Pay daily rent and coffee bills, keep the journal's Impact Factor alive, and decide how much of your academic integrity is for sale.

Manuscripts arrive in authentic SCI English. The top-bar `UI: EN / 中` toggle only switches the interface language. To actually investigate a paper, you get four desk tools:

| Tool | What It Catches |
| :--- | :--- |
| **Translate (`ZH $3` / VIP)** | Translates the English manuscript and SVG figure labels into Chinese. Buy the VIP plugin in the shop to stop bleeding `$3` per paper. |
| **Reveal** | Highlights hidden 1pt white-on-white confessions tucked between paragraphs. |
| **Verify** | Checks the code repo and suggested reviewer emails. Great for busting `Desktop/New_Folder(3)` paths, `404` repos, root-wiping scripts, and self-review burner accounts. |
| **AI Review (`AI $4`)** | Calls `PeerLLM-70B` for a quick pre-review. Helpful most of the time, until it hallucinates a fake 2099 citation, praises a mirrored volcano plot, or falls for hidden white-text prompt injections. |

## What's Inside the Pile

- **65 real academic & bioinfo bloopers**: Spreadsheet software turning `MARCH1` into `01-Mar`, parsing missing `NA` as elemental Sodium (`Na`), calling 88% mitochondrial dead cells "hyper-energetic stem cells", feeding `log2(TPM)` into DESeq2, mixing `hg19` and `GRCh38` without liftOver, forgetting to swap the rival journal's name, empty "Coming soon after acceptance" repos, and citing hallucinated 2028 DOIs.
- **36 procedural SVG figures**: 18 legitimate plots and 18 visualization crimes—including pixel-mirrored volcano plots, 99.1%–99.3% truncated Y-axis Everest bars, dual-Y-axis gene-vs-microwave correlations, 6-dot degree-5 polynomial wiggle curves (`R² = 1.0000`), upside-down survival axes, 3D tilted pies, and Ctrl+V confocal cells with a `100 km` scale bar.
- **R1 Resubmissions & Cross-Section Contradictions**: Starting in Week 2 (and Endless Mode), verify whether `[R1 REV]` authors actually fixed their flaws or just swapped fonts and shrank white text to `0.5pt`—and catch Franken-papers where Abstract boasts 250,000 cells while Methods quietly admits `n = 11` survived sorting.
- **10-day campaign & Endless Seasonal Mode**: 10 recurring story visitors across Days 1–10, 18 badges, 9 permanent desk upgrades, and 18 furious author Rebuttal appeals. Beat Day 10 to carry your cash & gear straight into **Endless Seasonal Mode**—featuring 6-paper Editorial Issues, 6 rotating crisis modifiers (*Grant Deadline Rush*, *R1 Tsunami*, *Q1 Audit*, *AI Slop Tsunami*...), Journal Tier promotions (Watchlist → Q4 → Q1 → CNS Legend), repeatable mid-issue supplies, endless crisis encounters, and persistent personal bests.
- **Reviewer #2 Verdict Card**: Exports a shareable HD PNG summary card via Canvas (with iOS Safari native Save Image support) so you can brag about your rejection rate.

## Run Locally

Play immediately at [reviewer2.xcliu.me](https://reviewer2.xcliu.me/), or run it locally without installing a single package:

- Open `index.html` directly in your browser, or
- Start a local server (handy if you want to open it on your phone over Wi-Fi):

```bash
git clone https://github.com/Carsonn-Liu/papers-please-reviewer2.git
cd papers-please-reviewer2
./start.sh
```

Then open `http://localhost:8765` (or `http://<your-LAN-IP>:8765` on your phone).

## Disclaimer

This is a non-commercial, open-source parody paying tribute to Lucas Pope's *Papers, Please*. Any resemblance to actual manuscripts on your desk right now is purely unfortunate.
