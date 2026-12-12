<div align="center">

# Papers, Please! (Reviewer #2 Edition)

<p><em>Glory to Peer Review. Your <code>p = 0.058</code> is not "trending toward significance."</em></p>

<p>
  <a href="./README.md"><img src="https://img.shields.io/badge/English-b91c1c?style=flat-square" alt="English" /></a>
  <a href="./README.zh-CN.md"><img src="https://img.shields.io/badge/%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-e5e7eb?style=flat-square" alt="简体中文" /></a>
</p>

<p>
  <a href="https://reviewer2.xcliu.me/"><img src="https://img.shields.io/badge/Play_Live-reviewer2.xcliu.me-16a34a?style=flat-square" alt="Play Live" /></a>
  <a href="https://carsonn-liu.itch.io/papers-please-reviewer2"><img src="https://img.shields.io/badge/itch.io-Play_in_Browser-fa5c5c?style=flat-square" alt="Play on itch.io" /></a>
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
| **AI Review (`AI $6`)** | Calls `PeerLLM-70B` for a quick pre-review. Helpful most of the time, until it hallucinates a fake 2099 citation, praises a mirrored volcano plot, or falls for hidden white-text prompt injections. |

## What's Inside the Pile

- **Real-world academic & bioinfo bloopers**: Spreadsheet software turning `MARCH1` into `01-Mar`, cartoon-bat zero-review stings (and reviews citing them as Ref #9), invisible "Sneaked References" smuggled into XML metadata, mid-review authorship-for-sale swaps, transposed `.T` matrix clustering, 0-based vs 1-based off-by-one bugs, `370 °C` cell incubators, six-star `****** p < 0.09` footnotes, and upside-down scanned PDF gene tables.
- **Procedural SVG figures & visualization crimes**: Legitimate plots mixed with pixel-mirrored volcano plots, independently sorted spreadsheet columns faking `r = 0.998`, unaligned phylogenies grouping `Human` with `Banana`, typed capital-letter `"T"` error bars, stock-photo watermarked tumor biopsies, truncated Y-axis Everest bars, gene-vs-microwave dual axes, 400%-overexposed pitch-black Western blots, and cloned microscopy cells with a `100 km` scale bar.
- **R1 Resubmissions & Cross-Section Contradictions**: Verify whether `[R1 REV]` authors actually fixed their flaws or just swapped fonts and shrank white text to `0.5pt`—and catch Franken-papers where Abstract boasts 250,000 cells while Methods quietly admits `n = 11` survived sorting.
- **Story Campaign, Rebuttal Duels & Multiple Endings**: Navigate rising daily rent, office politics, angry author appeals, desk upgrades, Butterfly Effects, and moral dilemmas—from a tabby cat co-author to a returning bigwig with lawyers and your own Editor-in-Chief's secret submission.
- **Procedural Endless Mode**: Carry your cash and gear into infinite issues with dynamic statistical & genomics audits, shifting **Editorial Issue Mandates**, rotating crisis modifiers, Journal Tier promotions, and repeatable supplies.
- **Responsive Desktop & Mobile UI**: Adapts into a *Papers, Please*-style 2-column horizontal desk with keyboard shortcuts on desktop (`>= 900px`) and a single-screen layout on phones.
- **Reviewer #2 Verdict Card**: Exports a shareable HD PNG summary card via Canvas (with iOS Safari native Save Image support) so you can brag about your rejection rate.

## Contributing

Encountered an even wilder real-world academic or bioinformatics blooper? Issues and PRs adding new memes, SVG plots, or rebuttal duels are warmly welcome—just keep all names, journals, and brands anonymized!

## Run Locally

Play immediately at [reviewer2.xcliu.me](https://reviewer2.xcliu.me/) or on [itch.io](https://carsonn-liu.itch.io/papers-please-reviewer2), or run it locally without installing a single package:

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
