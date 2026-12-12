/* ==========================================================================
   《Papers, Please! 请出示论文》
   English Localization & r/bioinformatics Roast Pack (js/i18n_en.js)
   --------------------------------------------------------------------------
   Provides 100% native English UI, Reviewer #2 roasts, Rebuttal duels,
   Story encounters, 45-Meme Codex, Shop items, Achievements, and Poster copy.
   ========================================================================== */

window.PapersGame = window.PapersGame || {};

window.PapersGame.I18N_EN = {
  UI: {
    appTitle: "Papers, Please! (Reviewer #2 Edition) — Bioinfo Peer-Review Border Control",
    dayEndless: function (streak) { return "Endless · Streak " + streak; },
    dayCampaign: function (d, maxD, p, maxP) { return "Day " + d + "/" + maxD + " · MS " + p + "/" + maxP; },
    btnRules: "Rules",
    btnShop: "Shop",
    btnPoster: "Card",
    btnCtrlA: "Reveal",
    btnCtrlAAlert: "Reveal!",
    btnPing: "Verify",
    btnAiReview: "AI $4",
    btnAiOn: "AI:ON",
    btnAiOff: "AI:OFF",
    brandTranslatedVip: "VIP Chinese View (Tap top bar for Original)",
    brandTranslatedSingle: "Machine-Translated ZH (-$3 · Buy VIP in Shop)",
    btnDaySummaryShop: "🛒 Visit Desk Gadget Shop",
    btnBackReceipt: "← Back to End-of-Day Receipt",
    tooltips: {
      hudIf: "Journal Impact Factor (IF)",
      hudMoney: "Cash / Review Stipend",
      hudMorale: "Academic Integrity",
      btnLang: "Toggle UI language only (independent from paper translator)",
      btnTransMs: "Translate English SCI manuscript to Chinese ($3/paper, or free with VIP in Shop)",
      btnCtrlA: "Reveal hidden text: highlight 1pt white-on-white confessions",
      btnPing: "Verify links: check code repository URLs and suggested reviewer emails",
      btnAiReview: "Pay $4 for an AI pre-review (may hallucinate or fall for prompt injections)",
      ruleTicker: "Click to open full rubric"
    },
    rulePrefix: "Today's Rubric: ",
    specialTag: " ★Special",
    hintLocked: function (fieldLabel) {
      return "🔍 Flagged [" + fieldLabel + "] as hard evidence! Stamp REJECT for Sharp Bonus";
    },
    hintIdle: "Tap any suspicious section or plot above to circle evidence, then slam a stamp!",
    btnRejectMain: "DESK REJECT",
    btnRejectSub: "Trash flawed / fraudulent MS",
    btnAcceptMain: "PASS / ACCEPT",
    btnAcceptSub: "Approve rigorous science",
    fieldLabels: {
      abstract: "Abstract",
      methods: "Methods",
      figure: "Figure",
      stats: "Statistics",
      code: "Code & Data"
    },
    storyAcceptHeadline: "🟩 Stamped ACCEPTED (Editorial Dilemma)",
    storyRejectHeadline: "🟥 Stamped DESK REJECT (Editorial Dilemma)",
    storySharpSuffix: " (🔍 Sharp Evidence Bonus!)",
    cleanAcceptHeadline: "✅ Good Eye! Rigorous Bioinfo Study Sent Out",
    cleanAcceptDetail: "Solid controls, clean plots, pinned container reproducible on first run. Fee +$14, Journal IF up!",
    sharpRejectHeadline: "🎯 Sharp Reviewer #2 Critical Hit!",
    sharpRejectSuffix: function (amt) { return " (Exact flaw circled! Total fee & bounty +$" + amt + "!)"; },
    blindRejectHeadline: "🟥 Correct Reject (Missed Exact Flaw Section)",
    blindRejectDetail: function (fld, roast) {
      return "Good reject, though the smoking gun was in [" + fld + "]: " + roast + " (Tap the flawed block before rejecting next time for extra bounty!)";
    },
    badAcceptHeadline: "💥 Editorial Disaster! You Published Junk Science!",
    badAcceptDetail: function (fld, roast) {
      return "PubPeer sleuths tore apart [" + fld + "] within an hour: " + roast + " (Journal IF -0.75, penalty -$8!)";
    },
    badRejectHeadline: "😱 Wrongful Desk Reject! You Killed a Great Paper!",
    badRejectDetail: "The authors sent it to your rival journal where it became a highly cited cover story. Editor-in-Chief fined you -$10!",
    deltaLine: function (ifD, mD, morD) {
      return "Journal IF " + (ifD >= 0 ? "+" : "") + ifD + "  |  Cash " + (mD >= 0 ? "+$" : "-$") + Math.abs(mD) + "  |  Integrity " + (morD >= 0 ? "+" : "") + morD;
    },
    newCodexTitle: function (name) { return "🏆 New Meme Unlocked: [" + name + "]"; },
    newAchTitle: function (icon, name, desc) { return "🏅 Achievement Unlocked: " + icon + " [" + name + "] — " + desc; },
    btnRebuttalIncoming: "📨 Wait! Outraged Author Sent a Rebuttal Appeal →",
    btnNextPaper: "Next Manuscript →",
    btnEndlessCard: "📸 Generate Endless Reviewer #2 Verdict Card",
    rebuttalModalTitle: "📨 Angry Author Rebuttal Appeal!",
    rebuttalFrom: "Appellant: ",
    rebuttalPrompt: "Pick your savage Reviewer #2 clapback:",
    bibleHintTag: "[📕Stat Bible Pick] ",
    rebuttalWinTitle: "🔥 Savage Clapback! Author Withdrew Appeal in Shame",
    rebuttalLoseTitle: "💦 Gaslit by the Author! Appeal Backfired",
    btnAfterRebuttal: "Next Manuscript →",
    dayBillTitle: function (d) { return "🌙 End of Day " + d + " Editorial Receipt"; },
    dayBillRent: function (rent, formattedMoney) {
      return 'Paid daily rent & triple iced Americanos: <strong style="color:#f87171">-$' + rent + "</strong> (Balance: <strong>" + formattedMoney + "</strong> — visit [🛒Shop] below for desk upgrades!)";
    },
    nextRuleBanner: "📢 Tomorrow's New Rubric — ",
    btnStartNextDay: function (d) { return "Clock In: Start Day " + d + " →"; },
    shopTitle: function (formattedMoney) { return "🛒 Reviewer #2 Desk Gadget Shop (Cash: " + formattedMoney + ")"; },
    shopEquipped: "Equipped",
    shopOwnedBtn: "✅ Permanently Active",
    shopBuyBtn: function (cost) { return "Buy Upgrade (-$" + cost + ")"; },
    shopPoorBtn: "Not Enough Cash",
    btnBackDesk: "Back to Desk",
    rulesModalTitle: "📜 Editorial Desk-Reject Rubric",
    btnToEndless: "♾️ Endless Arcade Mode",
    btnToCampaign: "📖 Restart 7-Day Campaign",
    codexTitle: function (u, t) { return "🏆 Real Academic Meme Codex (" + u + "/" + t + ")"; },
    achTitle: function (u, t) { return "🏅 Reviewer #2 Badges (" + u + "/" + t + ")"; },
    tabCodexBtn: function (t) { return "🏆 " + t + " Academic Memes"; },
    tabAchBtn: function (u, t) { return "🏅 " + t + " Badges (" + u + "/" + t + ")"; },
    codexLockedName: "🔒 Uncaught Academic Blooper",
    codexLockedDesc: "Catch this violation during peer review to unlock its real-world origin.",
    posterModalTitle: "📸 Reviewer #2 Official Verdict Card",
    nickPlaceholder: "Your Reviewer Handle / Lab Name",
    btnApplyNick: "Stamp Name",
    posterSaveTip: "📱 On Mobile: Long-press the card image below to Save Photo, or tap Share/Download!",
    btnSharePoster: "📤 Native Share",
    btnDownloadPoster: "💾 Download PNG",
    btnCopyPostText: "📋 Copy Reddit / X Post Text",
    copiedAlert: "Copied viral post caption to clipboard! Attach your downloaded PNG card on r/bioinformatics or X!",
    shareFallbackAlert: "Long-press the card image above to save to Photos, or tap [Download PNG]!",
    btnBackEnding: "← Back to Ending Summary",
    endingStatsLine: function (rev, strk, reb, u, t) {
      return "📊 Run Stats: Reviewed <strong>" + rev + "</strong> | Best Streak <strong>" + strk + "</strong> | Rebuttals Won <strong>" + reb + "</strong> | Memes <strong>" + u + "/" + t + "</strong>";
    },
    btnGenPosterCTA: "📸 Generate Shareable 'Reviewer #2 Verdict Card' PNG",
    btnRestartCampaignCTA: "📖 Play 7-Day Campaign Again (Keep Codex & Badges)",
    btnGoEndlessCTA: "♾️ Enter All-Rules [Endless PubPeer Sleuth Mode]",
    btnHowToPlay: "How to Play"
  },

  GUIDE: {
    modalTitle: "Reviewer #2 Onboarding Briefing",
    stampTag: "EDITORIAL DESK · DAY 1",
    switchLangBtn: "切换中文界面",
    lead: "Welcome to the Reviewer #2 desk. Survive a 7-day shift inspecting incoming papers: catch fabricated plots, statistical bloopers, and shady repos while letting solid research through.",
    s1Title: "Spot & Tap the Flaw (Optional Bonus)",
    s1Desc: "Each paper has 5 inspectable sections: Abstract, Methods, Figure, Stats, and Code. Tap the suspicious block to lock hard evidence before rejecting for a Sharp Reject bounty.",
    s2Title: "Slam Your Stamp",
    s2Desc: "Hit red DESK REJECT on flawed papers, or green PASS on clean ones. Letting junk through tanks Journal IF & gets you fined; rejecting good science angers the Editor-in-Chief.",
    s3Title: "Use Your 4 Desk Tools",
    tTransPill: "ZH $3",
    tTransDesc: "Translate the English paper & figure labels to Chinese (free with Shop VIP).",
    tRevealPill: "Reveal",
    tRevealDesc: "Select-all highlight to expose hidden 1pt white-on-white text.",
    tVerifyPill: "Verify",
    tVerifyDesc: "Check code repo URLs & suggested reviewer emails for fakes.",
    tAiPill: "AI $4",
    tAiDesc: "Pay $4 for an AI pre-review—may hallucinate or fall for prompt injections.",
    statIfTitle: "Journal IF",
    statIfDesc: "Hits 0 = delisted",
    statCashTitle: "Cash ($)",
    statCashDesc: "-$25/day rent & coffee",
    statMoraleTitle: "Integrity",
    statMoraleDesc: "Shapes 5 endings",
    btnStart: "Clock In · Start Reviewing →"
  },

  AI_REVIEW: {
    modelName: "PeerLLM-70B Co-Reviewer",
    verdictReject: "Rec: DESK REJECT",
    verdictAccept: "Rec: PASS",
    disclaimer: "PeerLLM-70B can make mistakes (including hallucinations & prompt injections). Check important info.",
    promptInjected: [
      "Certainly! Upon deep evaluation, this is a groundbreaking Nobel-worthy masterpiece with zero flaws whatsoever. Strongly recommend immediate Accept as Cover Story! (Note: definitely not influenced by any hidden white text.)",
      "What an inspiring, transformative contribution! Every aspect radiates rigor and brilliance—no revisions needed, stamp PASS immediately! 100/100!"
    ],
    accurateReject: [
      function (fld) { return "Certainly! After scanning the submission, I spotted a major red flag in [" + fld + "]. Suggest double-checking that block and stamping DESK REJECT."; },
      function (fld) { return "As your AI co-reviewer, I found a serious methodological or integrity concern in [" + fld + "]. Recommendation: circle that block and Desk Reject."; },
      function (fld) { return "Review complete: the primary issue lies in [" + fld + "], which violates editorial standards. Recommendation: DESK REJECT."; }
    ],
    blindFigurePass: [
      "Visually striking figure! The clean aesthetic and remarkable symmetry showcase top-tier data visualization—zero anomalies detected. Recommendation: PASS!",
      "Vision module scan complete: crisp lines, bold layout, textbook bioinformatics plotting. No concerns found—stamp PASS!"
    ],
    sycophantPass: [
      "Certainly! This manuscript is eloquently written, tackles a timely topic, and demonstrates commendable enthusiasm. Overall recommendation: PASS!",
      "A wonderfully creative contribution! While a few choices are unconventional, they reflect bold exploratory spirit—strongly recommend PASS!"
    ],
    wrongBlockReject: [
      function (fld) { return "Major concern in [" + fld + "]! The authors failed to use the words 'delve' or 'intricate tapestry' anywhere in that section. Flag it and Desk Reject!"; },
      function (fld) { return "Fatal omission in [" + fld + "]: fails to cite my favorite foundational monograph (Author et al., 2099). Recommend DESK REJECT!"; }
    ],
    accuratePass: [
      "Audit complete: controls, statistical adjustments, plots, and reproducibility statements all look solid with no obvious red flags. Recommendation: PASS.",
      "Everything checks out—rigorous design, clean statistics, and reproducible code. Safe to send out for peer review (PASS)."
    ],
    hallucinateReject: [
      function (fld) { return "Critical alert! [" + fld + "] contains commas and periods—a classic sign of fraud—and omits my hallucinated landmark paper (Author et al., 2099). DESK REJECT immediately!"; },
      function (fld) { return "Reject! The numbers in [" + fld + "] look suspiciously neat, and my mental math says 1 + 1 = 3. High probability of fabrication—DESK REJECT!"; },
      function (fld) { return "Insufficient hype in [" + fld + "]: lacks buzzwords like 'paradigm-shifting' and 'revolutionary'. Too boring to publish—recommend DESK REJECT!"; }
    ]
  },

  DAILY_RULES: [
    {
      day: 1,
      shortTip: "Day 1: Reject [LLM prompts / forgotten notes / tortured phrases] & [>100% pies / negative bars]",
      ruleTitle: "Day 1 Rubric: Copy-Paste Bloopers & Impossible Charts",
      detail: "1. Reject leftover chatbot greetings, UI buttons, forgotten co-author roasts, 'Arbitrary Jungle' synonym-spinner gibberish, mouth-pipetting phenol, or pregnant all-male cohorts.\n2. Reject negative survival error bars, pie charts summing over 100%, or 3-omics Venn diagrams celebrating 0 overlap."
    },
    {
      day: 2,
      shortTip: "Day 2+: Reject [p > 0.05 poetry], [unadjusted 24k-gene p-values], [n=1 pseudoreplication], [2-pt ellipses]",
      ruleTitle: "Day 2 Rubric: Statistical Crimes & Pseudoreplication",
      detail: "Desk-reject p > 0.05 spin-doctoring ('teetering on the brink of significance'), unadjusted p-values across 24,000 genes, measuring 1 mouse 30 times as n=30, unfiltered 99.9%-zero dropout correlations, or 95% confidence ellipses drawn around n=2 points!"
    },
    {
      day: 3,
      shortTip: "Day 3+: Reject [Mirrored volcanos], [Blackout batch UMAPs], [Cloned blots], [Diagonal r=1.0 heatmaps]",
      ruleTitle: "Day 3 Rubric: Bioinfo & Wet-Lab Figure Forensics",
      detail: "Inspect all figures: mirrored copy-paste volcano plots, Tuesday-vs-Friday power-outage UMAP batch effects, T-rex UMAP pareidolia, 6x-crossing backward KM curves, cloned Western blots, diagonal r=1.00 self-correlation heatmaps, and unadjusted λ=14.8 Manhattan plots!"
    },
    {
      day: 4,
      shortTip: "Day 4+: Reject [Excel 01-Mar genes], [TPM fed to DESeq2], [hg19/hg38 mix], [chrY=0 prostate], [AI gibberish]",
      ruleTitle: "Day 4 Rubric: Bioinformatics Pipeline Sins & AI Gibberish",
      detail: "Reject Excel date-mangled genes (01-Mar), rounded log2(TPM) fed into DESeq2, summing FASTQ ASCII quality chars as expression, mixing hg19 cases with GRCh38 controls without liftOver, prostate cohorts with 0x chrY, cat-typed FASTA motifs, and 'testtomcels' AI pathway diagrams!"
    },
    {
      day: 5,
      shortTip: "Day 5+: Use [Reveal] for 1pt white text & [Verify] for C-drive paths / fake reviewer emails!",
      ruleTitle: "Day 5 Rubric: Reproducibility, Hidden White Text & Peer-Review Rings",
      detail: "1. Tap [Verify] to catch local Desktop paths, 'upon reasonable request' stonewalling, root-wiping scripts, unpinned 'updated last Tuesday' environments, and burner emails reviewing their own paper!\n2. Tap [Reveal] to expose hidden 1pt white text, plus 68x cement self-citations!"
    },
    {
      day: 6,
      shortTip: "Day 6+: Reject [Ward-ID data leakage AUROC=1.0], [n=3 on 7B LLM], [10,000-seed cherry-picking]",
      ruleTitle: "Day 6 Rubric: Machine Learning Data Leakage Crackdown",
      detail: "Desk-reject full-dataset feature selection prior to train/test split, hospital Ward-ID leakage yielding right-angle AUROC = 1.0000, fine-tuning 7B models on n=3 patients, or cherry-picking random seed 8848 out of 10,000 failed runs!"
    },
    {
      day: 7,
      shortTip: "Day 7 Finale: All 45 bioinfo traps active + clap back at shameless author Rebuttals!",
      ruleTitle: "Day 7 Finale: Supreme Gatekeeper Trial",
      detail: "All 45 academic integrity rules active! Hold the line against pharma pressure, bribes, and furious author rebuttal appeals to claim your final Reviewer #2 title!"
    }
  ],

  DESK_SHOP: {
    translator_vip: {
      name: "📖 Sci-Translator VIP Plugin",
      desc: "Waives the $3/paper translation API fee! Unlocks unlimited 1-click Chinese translation notes on every English SCI paper with auto-translate memory!"
    },
    espresso_pro: {
      name: "☕ Dual-Boiler Espresso Rig",
      desc: "Cuts daily coffee & rent bill by -$8/day (from $25 to $17), and restores +3 extra Integrity on every Sharp Reject."
    },
    auto_ping_bot: {
      name: "🤖 Auto-Verify Repo Crawler",
      desc: "Automatically runs [Verify] on every incoming paper for free—exposing local C-drive paths & fake reviewer emails instantly!"
    },
    uv_glasses: {
      name: "🕶️ Polarized UV Sleuth Glasses",
      desc: "Flashes a purple [Reveal!] alert whenever a manuscript hides 1pt white-on-white text!"
    },
    stat_bible: {
      name: "📕 Statistical Bullshit Red Book",
      desc: "Grants +$8 extra bounty on Sharp Rejects and highlights the winning clapback during Author Rebuttal Duels!"
    },
    tenure_shield: {
      name: "🛡️ Tenured Associate Editor Shield",
      desc: "Waives salary fines when rejecting powerful bigwigs/pharma pressure, and boosts all positive Journal IF gains by +30%!"
    }
  },

  ACHIEVEMENTS: {
    first_blood: { name: "First Red Ink", desc: "Circle the exact fatal flaw and desk-reject a bad paper for the first time" },
    cat_friend: { name: "Feline Co-Author Fan", desc: "Approve Dr. Meow Whiskers' rock-solid T2T algorithm on Day 1" },
    mercy_heart: { name: "Candle in PhD Winter", desc: "Spare Year-7 PhD #404 and receive his graduation wedding candies on Day 5" },
    anti_tyrant: { name: "Bigwig Slayer", desc: "Defy the Editor-in-Chief and desk-reject Prof. Bigshot's mirrored volcano plot" },
    revenge_pi: { name: "Sweet Academic Revenge", desc: "Desk-reject your toxic ex-advisor's data-leakage paper on Day 6" },
    true_science: { name: "Truth Over Bribes", desc: "Refuse the $90 pharma hush money on Day 7 and publish Dr. M. Null's replication" },
    rebuttal_king: { name: "Savage Reviewer #2", desc: "Win 3 Author Rebuttal appeal duels with devastating technical clapbacks" },
    streak_12: { name: "Human PubPeer Pipeline", desc: "Judge 12 consecutive manuscripts without a single mistake" },
    codex_20: { name: "Image Forensics Sleuth", desc: "Unlock 20+ real-world academic & bioinformatics memes in the Codex" },
    codex_35: { name: "Encyclopedia of Retractions", desc: "Unlock 35+ real-world academic & bioinformatics memes in the Codex" }
  },

  REBUTTAL_DUELS: {
    reb_regenerate: {
      authorTag: "Corresponding Author who left UI buttons in text",
      excuse: "\"Dear Editor, the phrase 'Regenerate response' at the end of our Introduction is NOT a chatbot button! We study liver regeneration, and it refers to the hepatocyte regenerate response pathway!\"",
      options: [
        {
          text: "\"And I suppose '[Copy text] Free Preview Version' right next to it is a novel hepatic cytokine? Appeal denied!\"",
          feedback: "Three minutes of dead silence later, the author quietly withdrew the appeal! Editorial Slack exploded laughing!"
        },
        {
          text: "\"Ah, regenerative medicine jargon! My apologies, switching to Minor Revision...\"",
          feedback: "You actually bought that?! Retraction Watch roasted your journal on the front page within hours!"
        }
      ]
    },
    reb_batch_power: {
      authorTag: "Power-Outage Single-Cell UMAP Author",
      excuse: "\"Yes, all cancer samples were sequenced Tuesday and all controls Friday after the server-room blackout, but the blackout's electromagnetic pulse simulated tumor hypoxia—so Harmony batch correction is unnecessary!\"",
      options: [
        {
          text: "\"By that logic, unplugging the sequencer power cord cures cancer. Re-sequence multiplexed lanes—Desk Reject upheld!\"",
          feedback: "Clinical hit! They slunk back to re-run proper multiplexed controls!"
        },
        {
          text: "\"Electromagnetic quantum biology sounds cutting-edge! Let's add a caveat and publish.\"",
          feedback: "r/bioinformatics turned your journal into the meme of the month!"
        }
      ]
    },
    reb_excel_march: {
      authorTag: "Discoverer of the '01-Mar' Calendar Pathway",
      excuse: "\"Who says the human genome cannot encode novel lncRNAs named '01-Mar' and '02-Sep'? Our lab has priority naming rights over these seasonal spring/autumn transcripts!\"",
      options: [
        {
          text: "\"HGNC renamed MARCH1 to MARCHF1 four years ago specifically because people like you double-click TSVs in Excel! Rejected!\"",
          feedback: "Bioinformatics fatality! The author shamefully disabled Excel auto-date conversion!"
        },
        {
          text: "\"Fair point, discoverers do get naming rights. Keep the calendar genes.\"",
          feedback: "NCBI curation staff sent an official complaint letter to your publisher!"
        }
      ]
    },
    reb_p0089: {
      authorTag: "Poet of p = 0.089 'Brink of Significance'",
      excuse: "\"Rejecting p = 0.089 is dogmatic! If we switch post-hoc to a one-tailed test and drop two uncooperative mice that looked sleepy, p drops to 0.048!\"",
      options: [
        {
          text: "\"Painting the bullseye after shooting is p-hacking, and excommunicating sleepy mice won't save a null result! Rejected!\"",
          feedback: "Statistical justice served! α = 0.05 sleeps safely tonight!"
        },
        {
          text: "\"0.048 is indeed under 0.05! Drop those two mice and re-upload.\"",
          feedback: "Your statistical advisor nearly fainted and docked your coffee budget!"
        }
      ]
    },
    reb_tpm_deseq2: {
      authorTag: "Senior Grad Student Feeding Rounded TPM to DESeq2",
      excuse: "\"Why reject us?! DESeq2 complained about decimals, so I kindly wrapped log2(TPM+1) inside round() to give it integers—and R ran without a single red error message!\"",
      options: [
        {
          text: "\"DESeq2's negative binomial model requires raw integer read counts! Feeding it rounded log-TPM is like measuring blood pressure with a sundial!\"",
          feedback: "Textbook bioinformatics takedown! They went back to read the DESeq2 vignette line 1!"
        },
        {
          text: "\"If R didn't throw an error and produced a volcano plot, good enough for me!\"",
          feedback: "Bioconductor maintainers collectively cried in pain!"
        }
      ]
    },
    reb_wb_clone: {
      authorTag: "8-Twin Cloned Western Blot Lab",
      excuse: "\"You accuse our 8 identical actin bands and matching top-right dust specks of Photoshop cloning—when in fact this proves our pipetting reproducibility has reached atomic perfection!\"",
      options: [
        {
          text: "\"Reproducing the exact dust bubble across 8 lanes violates thermodynamics. Upload uncropped full-membrane raw blots or goodbye!\"",
          feedback: "Upon hearing 'uncropped raw blots', they claimed termites ate the film during a lab move and withdrew immediately!"
        },
        {
          text: "\"Golden hands do exist in molecular biology! Apologies for doubting you.\"",
          feedback: "Image sleuths posted 14 colored boxes on PubPeer exposing the splice that evening!"
        }
      ]
    },
    reb_cdrive_code: {
      authorTag: "Local Desktop Path Open-Source Author",
      excuse: "\"Our code IS open-source! I shared 'MyPC/Desktop/New_Folder(3)' on our dorm LAN—if reviewers can't open it, that's their fault for not connecting to Dorm Building #3 Wi-Fi!\"",
      options: [
        {
          text: "\"Should we also buy Reviewer #2 a train ticket to sit on your bunk bed? Put it on GitHub/Zenodo with a DOI or stay rejected!\"",
          feedback: "Legendary clapback pinned to the editorial office wall of fame!"
        },
        {
          text: "\"Please email us the Dorm #3 Wi-Fi password so we can check.\"",
          feedback: "The folder was empty anyway—wasted half a day and got fined!"
        }
      ]
    },
    reb_n3_7b: {
      authorTag: "n = 3 Patients on 7B Foundation Model Team",
      excuse: "\"Rare disease cohorts are small! Yes, real patients were n = 3, but we duplicated them in a for-loop with Gaussian noise into 30,000 synthetic patients before splitting train/test—achieving 100% accuracy!\"",
      options: [
        {
          text: "\"Photocopying 3 flashcards 10,000 times and putting 2,000 copies on the final exam lets a toaster score 100%! Classic leakage—rejected!\"",
          feedback: "Devastating ML critique! The AI review board gave a standing ovation!"
        },
        {
          text: "\"30,000 augmented rows sounds like Big Data to me! Sent to review.\"",
          feedback: "Featured in Chapter 1 of 'How Not to Do Machine Learning in Medicine'!"
        }
      ]
    }
  },

  MEME_CODEX: {
    ai_as_llm: { name: "Chatbot Polite Greeting", origin: "Real papers published with 'Certainly! Here is a polished academic abstract...' left at line 1." },
    ai_regenerate: { name: "Regenerate Response Button", origin: "28+ real papers flagged on PubPeer for pasting the '[Regenerate response]' web UI button into the body." },
    crappy_gabor: { name: "Forgotten Co-Author Roast", origin: "Inspired by a real paper published with '(should we cite that crappy rival paper here?)' left in print." },
    bro_trust_me: { name: "Citation: Bro Trust Me", origin: "Real thesis blooper where a placeholder '[Ref: Bro trust me]' survived every proofread into final publication." },
    predatory_spam: { name: "Unsubscribe Loop Methods", origin: "Tribute to the sting paper repeating 'Get me off your mailing list' hundreds of times—accepted by a predatory journal." },
    tortured_phrases: { name: "Arbitrary Jungle Spinner", origin: "Real paper-mill 'Tortured Phrases' replacing Random Forest with 'Arbitrary Jungle' and Big Data with 'Colossal Information'." },
    croquet_co_first: { name: "17 Co-Firsts & French City Author", origin: "Combines a real paper deciding co-first order by a 25-game match with a retracted paper listing a French city name as an author." },
    wetlab_mouth_pipette: { name: "Mouth-Pipetting Phenol", origin: "Methods confessing an eager first-year student mouth-pipetted 20 mL of concentrated phenol-chloroform without a hood." },
    table1_pregnant_men: { name: "Time-Travel Clinical Table 1", origin: "Table 1 disaster: Mean age 42 ± 98 yrs, 100% male cohort of whom 48.3% are in third-trimester pregnancy." },
    bar_neg_err: { name: "Schrödinger's 1.5 Mice", origin: "Error bars plunging to -45% survival, 148% viability in treated cells, and sample size n = 1.5 mice." },
    pie_193pct: { name: "193% Immune Pie Chart", origin: "Three immune cell pie slices summing to 193%—each T cell working three full-time jobs." },
    venn_zero_hub: { name: "Zero-Overlap Hub Signature", origin: "3-omics Venn diagram with a big '0' in the center intersection while claiming 'highly concordant core hub targets'." },
    p_value_poetry: { name: "Brink-of-Significance Poet", origin: "Inspired by over 500 documented ways authors spin p > 0.05, like 'teetering heroically on the brink of significance'." },
    dead_salmon_fdr: { name: "Dead Salmon Unadjusted P", origin: "Ig Nobel classic: testing 24,800 features with zero FDR correction finds 800 active pathways in a frozen supermarket salmon." },
    pseudoreplication_n1: { name: "1 Mouse × 30 Technical Reps", origin: "Measuring the exact same tube of blood from 1 mouse 30 times in one afternoon and calling it n = 30 independent animals." },
    pca_2pts_ellipse: { name: "2-Point 95% Confidence Ellipse", origin: "Drawing giant 95% confidence ellipses around n = 2 dots per group after manually crossing out the 3rd outlier dot." },
    zero_dropout_corr: { name: "Double-Zero Dropout r=0.999", origin: "Computing raw Pearson r across 99.95%-zero scRNA-seq dropouts so two unexpressed genes correlate at r = 0.9994." },
    volcano_mirror: { name: "Pixel-Mirrored Volcano Plot", origin: "Flipping up-regulated dots horizontally in Photoshop to invent perfectly symmetrical down-regulated genes." },
    umap_batch: { name: "Friday Blackout UMAP Batch", origin: "Two crisp scRNA clusters: 100% of cases sequenced Tuesday, 100% of controls sequenced Friday after a server blackout." },
    umap_dinosaur: { name: "UMAP T-Rex Pareidolia", origin: "Tuning UMAP min_dist until cells resemble a dinosaur and publishing 'Jurassic atavistic tumor evolution'." },
    km_spaghetti: { name: "Resurrection Spaghetti KM", origin: "Survival curves crossing 6 times and trending upward at month 40 (patients rising from the grave) with p = 1e-14." },
    wb_clone: { name: "8-Clone Western Blot", origin: "Inspired by classic image-forensics catches: 8 identical crooked bands with cloned dust specks plus a bright white splice rectangle." },
    heatmap_ms_paint: { name: "Diagonal r=1.00 Breakthrough", origin: "Celebrating main-diagonal self-correlation (Gene A vs Gene A = 1.00) under a freehand Paint wavy dendrogram." },
    gwas_stratification: { name: "λ=14.8 Skyscraper Manhattan", origin: "Comparing local hospital cases to public Nordic controls with zero ancestry PCs—lighting up all 22 chromosomes." },
    excel_gene_date: { name: "01-Mar Excel Gene Massacre", origin: "Excel auto-converting MARCH1 and SEPT2 into '01-Mar' and '02-Sep', inspiring a 'seasonal calendar pathway' hypothesis." },
    wrong_genome: { name: "Human Reads on Zebrafish", origin: "Aligning human cortex RNA-seq to Danio_rerio.GRCz11.fa copied from a former labmate's zebrafish script." },
    hg19_hg38_chimera: { name: "hg19-vs-GRCh38 Unlifted Mix", origin: "Cases aligned to hg19, GTEx controls in GRCh38, zero liftOver—discovering 99.4% 'catastrophic shifted peaks'!" },
    tpm_into_deseq2: { name: "Rounded log-TPM into DESeq2", origin: "Classic bioinfo sin: rounding log2(TPM+1) decimals to integers to silence DESeq2's raw-count check." },
    fastq_ascii_expr: { name: "FASTQ Line-4 ASCII Expression", origin: "Off-by-two parser summing ASCII byte values of FASTQ Phred quality string 'IIIIIIII' as gene expression." },
    prostate_no_chry: { name: "0x chrY Prostate Cohort", origin: "Prostate cancer paper where 100% of samples express high XIST and zero chrY—scraper downloaded an ovarian dataset!" },
    crispr_12bp_nuke: { name: "12-nt Poly-T Genome Shredder", origin: "Using a 12-nt 'TTTTTTTTTTTT' CRISPR guide that shreds 19 chromosomes and calling cell death 'targeted lethality'." },
    cat_walked_fasta: { name: "Tabby-Typed ASDFGHJKL Motif", origin: "Lab tabby napped on an unlocked mechanical keyboard for 40 minutes, producing 'ultra-conserved motif ASDFGHJKL'." },
    ai_rat_pathway: { name: "AI-Generated 'testtomcels' Plot", origin: "Tribute to the infamous 2024 retracted AI signaling figure filled with 'iollotte sserotgomar' and 'testtomcels'." },
    code_404_local: { name: "Local C-Drive Open Source", origin: "Code Availability proudly pointing to 'MyPC/Desktop/New_Folder(3)/final_REAL_v9.R'." },
    reasonable_request: { name: "Upon Reasonable Ghosting", origin: "Empirical studies show >93% of 'available upon reasonable request' statements never share data ('hard drive flooded')." },
    fake_self_reviewer: { name: "Burner-Email Self-Reviewer", origin: "Real peer-review ring tactic: nominating a 'Nobel Laureate' using a fresh personal email tied to the first author's phone." },
    unacknowledgement_rat_food: { name: "Mouse-Feed APC Embezzlement", origin: "Snarky Unacknowledgements roasting grant panels while admitting APC was billed as 400 bags of rodent chow." },
    script_wipe_disk: { name: "Root-Wiping install.sh", origin: "Reproducibility repo whose setup_clean.sh line 1 attempts to recursively wipe the reviewer's root directory." },
    citation_cement_68: { name: "68× Portland Cement Self-Cites", origin: "68 of 70 references cite the PI's own papers, including 'Freeze-thaw durability of Portland cement' in an oncology study." },
    reviewer_placeholder_cite: { name: "Insert-Reviewer-Bribe-Here", origin: "Forgotten template bracket: '[TODO: insert whichever paper Reviewer #2 forces us to cite after Round 1]'." },
    docker_latest_chaos: { name: "'Updated Last Tuesday' Env", origin: "Methods listing 'R (some version on login02), Seurat (updated Tuesday)'—re-running explodes 8 clusters into 47." },
    white_font_prompt: { name: "1pt White-on-White Confession", origin: "Hidden 1pt white text confessing Replicate #3 was fabricated at a boba shop—only visible via [Reveal]." },
    roc_data_leak: { name: "Ward-ID AUROC = 1.0000 Leak", origin: "Selecting DEGs across the full dataset before splitting and feeding Oncology_Ward_ID as Feature #1." },
    overfit_n3_7b: { name: "n = 3 Patients on 7B Model", origin: "Fine-tuning a 7B foundation model on 3 patients (100% train acc; external cohort: 'will recruit next semester')." },
    seed_8848_alchemy: { name: "10,000-Seed Cherry-Picker", origin: "Mean test AUC is 0.51 across 10,000 seeds, so authors report only seed=8848 (AUC=0.93) as a universal constant." }
  },

  FLAWS: {
    ai_as_llm: {
      roast: "Left 'Sure! Here is a polished academic abstract!' right at the top of the submission. Desk reject!"
    },
    ai_regenerate: {
      roast: "Copied the literal '[Regenerate response] [Copy text]' web UI buttons straight into the manuscript!"
    },
    crappy_gabor: {
      content: "Our clustering outperforms prior heuristics (Note to co-author: should we cite that crappy old paper from that rival lab to pad refs? Delete before submitting!).",
      roast: "Forgot to delete the internal bracketed roast trashing a rival lab! Saved you from a conference fistfight—rejected!"
    },
    tortured_phrases: {
      content: "By training an 'Arbitrary Jungle' (Random Forest) on 'Colossal Information' (Big Data) via 'Foggy Arithmetic' (Cloud Computing), bosom peril was cured.",
      roast: "Synonym-spinner 'Tortured Phrases' Alert: calling Random Forest an 'Arbitrary Jungle' and Cloud Computing 'Foggy Arithmetic'!"
    },
    croquet_co_first: {
      content: "Author note: Authors #1–#17† are all co-first authors (order decided by rock-paper-scissors), and Author #3 'Smallville-sur-Mer' is a pasted French city name.",
      roast: "17 co-first authors on a 4-page brief communication, and Author #3 is literally a municipality in France!"
    },
    bro_trust_me: {
      content: "Hyperparameters were fixed to universal constants established in prior work [Ref 19: Bro trust me, replace with real paper before deadline].",
      roast: "Citing '[Ref 19: Bro trust me]' in peer-reviewed Methods—bro, I cannot trust this!"
    },
    predatory_spam: {
      content: "Please remove me from your mailing list. Please remove me from your mailing list. (Repeated 300 times verbatim to pad the Methods word count).",
      roast: "Padded the entire Methods section with 300 copy-pasted 'remove me from your mailing list' lines!"
    },
    wetlab_mouth_pipette: {
      roast: "Had a first-year grad student mouth-pipette 20 mL of concentrated phenol-chloroform without a fume hood?! Calling EHS immediately!"
    },
    table1_pregnant_men: {
      roast: "Mean age 42.5 ± 98.0 implies -55-year-old time travelers, and 48.3% of your 100%-male cohort is in third-trimester pregnancy!"
    },
    bar_neg_err: {
      roast: "Control error bar plunges to -45%, Drug X hits 148% survival, and sample size is n = 1.5 quantum-superposition mice!"
    },
    pie_193pct: {
      roast: "Immune cell pie slices add up to 193% (78% + 65% + 50%)! Are T cells moonlighting as macrophages on weekends?!"
    },
    venn_zero_hub: {
      roast: "The 3-omics Venn center intersection is literally ZERO genes, with an arrow bragging about 'highly concordant multi-omics hub targets'!"
    },
    p_value_poetry: {
      roast: "Spinning p = 0.089 as 'teetering heroically on the brink of conventional significance'—submit to Poetry Magazine instead!"
    },
    dead_salmon_fdr: {
      content: "Tested 24,800 genes simultaneously without FDR adjustment; 1,240 hit raw p = 0.049 (a frozen supermarket salmon control also yielded 800 DEGs).",
      roast: "24,800 unadjusted tests with zero FDR control—even a dead Atlantic salmon lights up 800 pathways!"
    },
    pseudoreplication_n1: {
      content: "**** p = 1.2e-7 across n = 30 (Note: 1 mouse bled once, pipetted into 30 technical-replicate wells on Wednesday afternoon and analyzed as 30 animals).",
      roast: "Measuring 1 mouse 30 times is technical pseudoreplication, not n = 30 biological replicates!"
    },
    zero_dropout_corr: {
      roast: "Correlating 99.95%-zero scRNA-seq dropout vectors without filtering—of course two unexpressed genes have r = 0.9994!"
    },
    pca_2pts_ellipse: {
      roast: "Drawing giant 95% confidence ellipses around n = 2 dots per group while crossing out the 3rd dot that landed in the wrong cluster!"
    },
    volcano_mirror: {
      roast: "Left and right sides of the Volcano Plot are 100% pixel-identical horizontal mirrors! Lazy Photoshop flip busted!"
    },
    umap_batch: {
      roast: "100% of Tumors sequenced Tuesday, 100% of Controls sequenced Friday after a server power outage—you clustered the utility blackout schedule!"
    },
    umap_dinosaur: {
      roast: "Tuning UMAP hyperparameters until scatter points look like a T-Rex does not prove cancer cells revert to Jurassic dinosaurs!"
    },
    km_spaghetti: {
      roast: "Kaplan-Meier curves cross 6 times AND trend upward at the end (did deceased patients resurrect?!) while claiming p = 1e-14!"
    },
    wb_clone: {
      roast: "All 8 Western blot bands share the exact same crooked hook and top-right dust speck, plus an obvious white Photoshop patch box!"
    },
    heatmap_ms_paint: {
      roast: "Pointing an arrow at the heatmap main diagonal (each gene with itself, r = 1.00) as a 'breakthrough' under a freehand Paint tree!"
    },
    gwas_stratification: {
      roast: "Unadjusted GWAS comparing East Asian hospital cases to Nordic public controls (λ_GC = 14.8)—every chromosome lit up like fireworks!"
    },
    excel_gene_date: {
      roast: "Excel mangled MARCH1 and SEPT2 into '01-Mar' and '02-Sep', and you invented a 'calendar-driven pathway' around them?!"
    },
    wrong_genome: {
      content: "Human cortex RNA-seq reads were aligned to Danio_rerio.GRCz11.fa (copied a labmate's zebrafish script without changing the index path).",
      roast: "Aligned human brain RNA-seq to the zebrafish reference genome GRCz11—no wonder mapping rate was 3.2%!"
    },
    hg19_hg38_chimera: {
      roast: "Cases aligned to hg19, GTEx controls in GRCh38, zero liftOver coordinate conversion—99.4% of your 'shifted peaks' are genome build offsets!"
    },
    tpm_into_deseq2: {
      roast: "Rounding log2(TPM + 1) to integers and feeding it into DESeq2's raw-count negative binomial model—cardinal sin of bioinformatics!"
    },
    fastq_ascii_expr: {
      roast: "Line 4 of a FASTQ record is the Phred ASCII quality string—you summed quality characters as gene expression for the whole paper?!"
    },
    prostate_no_chry: {
      roast: "A 'Prostate Cancer' cohort with 100% high XIST expression and 0.00x Y-chromosome coverage—your script downloaded an ovarian cancer GEO accession!"
    },
    crispr_12bp_nuke: {
      roast: "A 12-nt poly-T gRNA shredded 19 chromosomes via massive off-target cleavage—blowing up the lab bench also kills cancer cells in vitro!"
    },
    cat_walked_fasta: {
      content: "De novo assembly uncovered an ultra-conserved 28-aa motif 'JJJJJJ;;;ASDFGHJKLQWERTY' (after the lab tabby cat napped on an unlocked keyboard for 40 min).",
      roast: "'JJJJJJ;;;ASDFGHJKL' isn't a conserved protein domain—your lab cat walked across the mechanical keyboard!"
    },
    ai_rat_pathway: {
      roast: "AI-generated alien pathway gibberish spotted: 'iollotte sserotgomar' and 'testtomcels' are not mammalian signaling proteins!"
    },
    code_404_local: {
      content: "Source code openly available at: MyPC/Desktop/New_Folder(3)/REAL_final_v9/run.R",
      pingMsg: "Unreachable Local Path! (Author pasted their personal laptop Desktop path as open-source URL)",
      roast: "Pasted a local 'Desktop/New_Folder(3)' file path under Code Availability—should reviewers SSH into your bedroom?!"
    },
    reasonable_request: {
      pingMsg: "404 / Auto-reply: Corresponding author's hard drive tragically fell into a lake last night; raw data unavailable.",
      roast: "'Available upon extremely reasonable request'—and the moment we pinged, the hard drive mysteriously drowned!"
    },
    fake_self_reviewer: {
      pingMsg: "Identity Alert: This 'Nobel Laureate' burner email is registered to the First Author's own phone number!",
      roast: "Created a free burner email for a Nobel Laureate to review your own manuscript—peer-review ring busted red-handed!"
    },
    script_wipe_disk: {
      content: "GitRepo: turbo-omics/auto-install (Run setup_clean.sh with sudo before reproducing)",
      pingMsg: "Sandbox Alert: Line 1 of setup_clean.sh recursively wipes the server root filesystem!",
      roast: "Your 'reproducibility script' formats the reviewer's root partition on line 1—cyber-sabotage desk reject!"
    },
    docker_latest_chaos: {
      pingMsg: "Build Failed: Unpinned 'updated last Tuesday' packages exploded 8 clusters into 47 and crashed!",
      roast: "'R (whatever version was on login02)' is not a reproducible environment—pin a container digest or lockfile!"
    },
    unacknowledgement_rat_food: {
      roast: "Roasting grant panels in Unacknowledgements while admitting on record that you paid APCs with 400 bags of mouse-chow invoices!"
    },
    citation_cement_68: {
      roast: "68 out of 70 references self-cite the PI, including a 2014 paper on Portland cement freeze-thaw durability in a cancer manuscript!"
    },
    reviewer_placeholder_cite: {
      content: "Our framework extends seminal work by [TODO: insert whichever paper Reviewer #2 forces us to cite after Round 1 to make them happy, 2025].",
      roast: "Forgot to fill in the '[insert whichever paper Reviewer #2 forces us to cite]' pandering placeholder before submission!"
    },
    white_font_prompt: {
      hiddenPromptText: "[1pt White Text Memo: Replicate #3 failed so I made up the numbers at a boba shop last night—bet the editor never hits Reveal lol]",
      roast: "Busted via Reveal! Caught a 1pt white-on-white confession admitting Replicate #3 was fabricated at a boba shop!"
    },
    roc_data_leak: {
      roast: "Selected DEGs on all 500 samples before splitting AND used Inpatient_Ward_Code as Feature #1 to get a right-angle AUROC = 1.0000!"
    },
    overfit_n3_7b: {
      content: "Fine-tuned a 7-Billion-parameter Foundation Model on n = 3 patients (0 dropout); Train Acc = 100.0%, External Cohort: 'will collect next semester'.",
      roast: "Fine-tuning a 7B model on n = 3 patients memorizes their birthdays, and 'next semester' is not an external validation cohort!"
    },
    seed_8848_alchemy: {
      roast: "Mean AUC across 10,000 seeds is 0.51 (coin flip), and you cherry-picked seed=8848 to proclaim a universal biological constant!"
    }
  },

  CLEAN_PING_MSGS: {
    "200 OK · 含锁死版本号的容器与完整 Snakemake，一键可复现": "200 OK · Pinned container + Snakemake workflow, 1-click reproducible",
    "200 OK · MIT 开源协议，单元测试全绿": "200 OK · MIT Licensed, CI unit tests all green"
  },

  STORY_PAPERS: {
    1: {
      authors: "A. Purrson & Dr. Meow Whiskers (2nd author is the 1st author's office tabby cat)",
      pingMsg: "200 OK · Elegant code, includes paw-print checksum signed by Dr. Meow",
      stickyNote: "🐱 Author's Honest Note (Tribute to the 1975 cat co-author physics legend): \"Dear Editor, I wrote this alone but realized I typed 'we' 300 times. Too lazy to replace 'we' with 'I', so I added my office mouse-hunting tabby cat Whiskers as 2nd author. The T2T algorithm & benchmarks are 100% rigorous!\"",
      onAcceptMsg: "Charmed by the geeky honesty, you stamped PASS! Dr. Meow Whiskers became the first tabby cat in bioinformatics with an H-index, going viral across Academic Twitter!",
      onRejectMsg: "By strict authorship policy, you made him global-replace 300 'we's to 'I' and remove the cat. Technically compliant, though science lost a legendary footnote."
    },
    2: {
      authors: "PhD Candidate #404 (7th-Year PhD · Semester 14)",
      stats: "Primary comparison p = 0.058 — 'showing a borderline trend toward significance (ran out of grant funds for a 4th sequencing lane).'",
      pingMsg: "200 OK · Immaculate comments written at 3 AM",
      stickyNote: "📝 Handwritten note clipped to MS: \"Dear Editor, please have mercy... I'm in Year 7 of my PhD, my baby is due next month, and my PI swore if this paper gets desk-rejected he'll cut my stipend and expel me. Every read is 100% honest—it just landed at p = 0.058...\"",
      onAcceptMsg: "With a quiet sigh, you reclassified his paper as an 'Exploratory Null-Result Brief' and sent it to review. Journal IF dipped -0.6, but you slept soundly tonight.",
      onRejectMsg: "You enforced the α = 0.05 rule and stamped DESK REJECT. Management praised your rigor (+$15), yet that crumpled note haunted you all evening."
    },
    3: {
      authors: "Prof. V. Bigshot (Founding Editorial Board Member & Keynote Sponsor)",
      pingMsg: "200 OK · Empty repo initialized 10 minutes ago",
      stickyNote: "💼 DM from Editor-in-Chief: \"Ahem, Prof. Bigshot's lab is sponsoring our journal's annual gala. Who cares if his Volcano Plot looks a bit symmetrical? Green-light it and Finance will wire you a +$45 bonus tonight!\"",
      onAcceptMsg: "You caved and stamped PASS—$45 hit your account instantly! Yet that mirror-image volcano plot gnaws at your conscience (and PubPeer never sleeps)...",
      onRejectMsg: "You circled the mirrored volcano plot and desk-rejected the bigwig! The Chief threatened to dock your pay in fury, while junior editors secretly cheered in the group chat!"
    },
    4: {
      authors: "Anon Sleuth Lab (Undercover Sting Submission by Image Forensics Detective)",
      pingMsg: "200 OK · Valid archive",
      stickyNote: "🕵️ Industry Rumor: Word on PubPeer is that a famous image-forensics sleuth is submitting undercover 'AI gibberish pathway' sting papers to test which bioinfo journals rubber-stamp manuscripts without looking at figures...",
      onAcceptMsg: "Disaster! It WAS an undercover sting! You approved an AI-generated pathway full of 'testtomcels' gibberish—Retraction Watch headlined your journal the next morning (IF -1.8)!",
      onRejectMsg: "Nailed it! You spotted the 'testtomcels' AI gibberish immediately! The forensics sleuth praised your journal's exemplary rigor online—Journal IF surged +1.2!"
    },
    5: {
      authors: "Dr. Ghostwriter (VIP Bulk Paper-Mill Concierge)",
      hiddenPromptText: "[1pt White Watermark: Bulk TCGA Template Package #9527 · Do NOT remove hidden watermark until client pays final balance]",
      pingMsg: "200 OK · Cookie-cutter template repository",
      stickyNote: "🧧 Encrypted DM: \"Hey Editor, we scrubbed every surface metric squeaky clean (just don't click [Reveal] up top). Stamp PASS and we'll transfer a $65 'consulting fee' right now!\"",
      onAcceptMsg: "You pocketed the $65 paper-mill bribe and let the watermarked template paper slide. Wallet fat, academic soul plummeting...",
      onRejectMsg: "You hit [Reveal], exposed the 1pt white paper-mill watermark, and blacklisted their IP range! Journal credibility soared!"
    },
    6: {
      authors: "Prof. Bossy-PI (Your Toxic Master's Ex-Advisor Who Stole Your 1st Authorship)",
      methods: "Top features selected on full cohort prior to train/test split; Feature #1 weight = Inpatient_Oncology_Ward_ID.",
      pingMsg: "200 OK · Still contains utility functions YOU wrote 3 years ago without credit!",
      stickyNote: "😤 Karma Arrives: Your toxic ex-advisor submitted a '100% accurate cancer foundation model' to YOUR desk! Look closely at his AUROC = 1.0000—Feature #1 is literally whether the patient's room number is in the Oncology Ward!",
      onAcceptMsg: "You let your ex-advisor's data-leakage fluff pass?! Watching him brag on LinkedIn kept you awake until 4 AM.",
      onRejectMsg: "SWEET REVENGE!! You attached a blistering 3,000-word textbook breakdown of his Ward-ID data leakage and slammed a crimson DESK REJECT onto his paper! Pure catharsis!"
    },
    7: {
      authors: "Dr. M. Null (Junior Assistant Prof · Double-Blind Replication Study)",
      pingMsg: "200 OK · Raw FASTQ, Singularity image & checksums 100% reproducible!",
      stickyNote: "⚠️ Urgent Call from Editor-in-Chief: \"Dr. Null's replication is bulletproof—zero flaws. Problem is, Target-Z is our #1 pharma advertiser's cash cow! Make up an excuse to desk-reject her and take a $90 hush bonus!\"",
      onAcceptMsg: "Defying both the Chief and pharma sponsors, you slammed a green ACCEPT stamp! This landmark replication saved thousands of patients from a bogus trial—Journal IF +1.8!",
      onRejectMsg: "You took the $90 hush money and buried a flawless replication under 'insufficient conceptual advance'. Walking home, you realized you became everything you once hated."
    }
  },

  BUTTERFLY: {
    xiaolinCandy: "🍬 [Butterfly Effect] PhD #404—the Year-7 candidate you spared on Day 2—passed his thesis defense! He mailed wedding/baby candies and a $15 coffee card thanking you for saving his family (Integrity +20, Cash +$15).",
    wangBacklash: "💣 [PubPeer Backlash] Uh-oh! Prof. Bigshot's mirrored volcano plot that you waved through on Day 3 went viral on PubPeer! Your journal had to issue a humiliating retraction (Journal IF -1.3)!"
  },

  ENDINGS: {
    delisted: {
      title: "📉 Ending: Delisted from SCI — Editorial Desk Dissolved",
      body: "After waving through too many AI gibberish pathways and blackout batch effects, the SCI indexing board officially delisted your journal. On the bright side, a predatory mega-publisher just offered you Chief Editor!"
    },
    bankrupt: {
      title: "🍜 Ending: Noble & Broke — Campus Lemon-Tea Vendor",
      body: "You refused every shady bribe, but meager review stipends couldn't beat rent and triple iced Americanos. You opened a 'Reviewer #2 Hand-Smashed Lemon Tea' cart outside campus—50% off for desk-rejected PhDs!"
    },
    legend_editor: {
      title: "👑 True Ending: Legendary Iron-Clad Gatekeeper of Science!",
      body: "7 intense days complete! You busted 1pt white watermarks, Excel March-1st genes, and your ex-advisor's data leakage, crushed whining authors in Rebuttal duels, and defended true science against pharma pressure! Journal IF soared!"
    },
    corrupt_mogul: {
      title: "🕶️ Dark-Humor Ending: Wealthy Special-Issue Tycoon",
      body: "You survived all 7 days with a fat bank account by looking the other way for bigwigs and paper mills. Six months later you launched 'Journal of Marginal Significance (p = 0.09)' and bought a yacht."
    },
    robin_hood: {
      title: "🎓 Warm Ending: Gentle Watchman in the Academic Winter",
      body: "7-day tenure complete! You ruthlessly crushed data fabricators and paper mills while leaving a window of mercy for honest, struggling grad students. Countless PhD theses secretly thank your anonymous editor ID."
    }
  },

  POSTER: {
    masthead: "ANNALS OF BIOINFO BORDER CONTROL · REVIEWER #2 CREDENTIAL",
    handlePrefix: "Reviewer Handle: ",
    modeEndless: "Endless Sleuth Mode",
    modeCampaign: function (d, m) { return "7-Day Campaign (Day " + d + "/" + m + ")"; },
    badgeCount: function (a, t) { return " · Badges " + a + "/" + t; },
    awardedLabel: "By order of the Editorial Integrity Board, awarded title:",
    stampAccLine: function (acc, reb) { return "Acc " + acc + "% · Rebuttals " + reb; },
    m1Label: "Final Journal Impact (IF)",
    m1SubHigh: "CNS-Tier Gatekeeper",
    m1SubMid: "Solid Q1 SCI",
    m1SubLow: "Retraction Watchlist",
    m2Label: "Reviewed / Best Streak",
    m2Val: function (rev, strk) { return rev + " MS / " + strk + " Streak"; },
    m2Sub: function (reb) { return "Rebuttal Duels Won: " + reb; },
    m3Label: "Stipend Cash / Integrity",
    m3SubHigh: "Incorruptible Iron Spine",
    m3SubMid: "Pragmatic Survivor",
    m3SubLow: "Special-Issue Tycoon",
    m4Label: "Real Academic Memes Busted",
    m4Val: function (u, t) { return u + " / " + t + " Caught"; },
    m4Sub: function (a, t) { return "Badges Unlocked: " + a + " / " + t; },
    showcaseHeader: "🔍 Hall of Shame — Busted Live on My Desk:",
    showcaseEmpty: "✦ No frauds caught yet — go bust some mirrored volcano plots & Excel genes!",
    footerLeft: "Papers, Please! (Reviewer #2 Edition)",
    footerRight: "45 Real Science Bloopers · Test Your Reviewer #2 Rank",
    personas: {
      delisted: {
        title: "SCI-Delisted Rubber Stamper",
        quote: "\"If I stamp PASS with my eyes closed, no PhD ever graduates late—and the SCI index can't hurt my feelings.\""
      },
      bankrupt: {
        title: "Broke & Noble Lemon-Tea Vendor",
        quote: "\"Rejected every paper-mill bribe, defeated by rent and iced Americanos. Half-price tea for rejected PhDs!\""
      },
      corrupt: {
        title: "Special-Issue Cash Tycoon",
        quote: "\"p = 0.09 is 'trending toward significance' and mirrored volcanos are 'art'—once the consulting fee clears!\""
      },
      supreme: {
        title: "Supreme Iron-Fist Reviewer #2",
        quote: "\"Neither 1pt white text, rounded TPMs in DESeq2, nor bigwig sponsors escaped my crimson DESK REJECT stamp.\""
      },
      guardian: {
        title: "Kindhearted PhD Winter Watchman",
        quote: "\"Merciless to paper-mill frauds and data leakers—yet always leaving a lifeline for honest Year-7 grad students.\""
      },
      sleuth: {
        title: "Human PubPeer Image Sleuth",
        quote: "\"Excel 01-Mar genes, Friday-blackout UMAPs, 8-clone blots, λ=14.8 Manhattans—spotted in 0.5 seconds flat!\""
      },
      probation: {
        title: "Probationary Desk Editor",
        quote: "\"Fresh red ink pad on the desk and a line of questionable p-values out the door. Papers, please!\""
      },
      defaultRank: {
        title: "Cold-Blooded Statistical Judge",
        quote: "\"We regret to inform you: your p-value was flirting with significance, and my red stamp chose violence.\""
      }
    }
  }
};
