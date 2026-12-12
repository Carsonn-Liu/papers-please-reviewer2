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

- **45 real academic & bioinfo bloopers**: Excel turning `MARCH1` into `01-Mar`, feeding `log2(TPM)` into DESeq2, mixing `hg19` and `GRCh38` without liftOver, training a 7B model on `n = 3`, cherry-picking `seed = 8848` out of 10,000 runs, and prostate cancer cohorts missing a Y chromosome.
- **24 procedural SVG figures**: 12 legitimate plots and 12 crimes against visualization, including pixel-mirrored volcano plots, Tuesday-vs-Friday blackout UMAPs, negative error bars (`n = 1.5` mice), upward-crossing Kaplan-Meier curves, 8-clone Western blots, and Ward-ID leakage `AUROC = 1.0000` ROC curves.
- **7-day campaign & endless mode**: 10 badges, 6 desk upgrades (from an espresso machine to a Tenure Shield), and 8 furious author Rebuttal appeals where you get to deliver the final clapback.
- **Moral dilemmas & 5 endings**: 7 recurring visitors across Days 1 to 7, including a tabby cat co-author, a desperate Year-7 PhD clinging to `p = 0.058`, a paper-mill bribe, and your former PI who stole your first authorship.
- **Reviewer #2 Verdict Card**: Exports a shareable PNG summary card via Canvas so you can brag about your rejection rate.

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
