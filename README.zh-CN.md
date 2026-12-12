<div align="center">

# 请出示论文 · Papers, Please! (Reviewer #2 Edition)

<p><em>荣耀归于同行评审。另外，你的 <code>p = 0.058</code> 不叫“边缘显著”。</em></p>

<p>
  <a href="./README.md"><img src="https://img.shields.io/badge/English-e5e7eb?style=flat-square" alt="English" /></a>
  <a href="./README.zh-CN.md"><img src="https://img.shields.io/badge/%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-b91c1c?style=flat-square" alt="简体中文" /></a>
</p>

<p>
  <a href="https://reviewer2.xcliu.me/"><img src="https://img.shields.io/badge/%E5%9C%A8%E7%BA%BF%E8%AF%95%E7%8E%A9-reviewer2.xcliu.me-16a34a?style=flat-square" alt="在线试玩" /></a>
  <img src="https://img.shields.io/badge/Conda_%E7%8E%AF%E5%A2%83-%E4%B8%8D%E9%9C%80%E8%A6%81-3b82f6?style=flat-square" alt="不需要 Conda 环境" />
  <a href="https://github.com/Carsonn-Liu/papers-please-reviewer2/stargazers"><img src="https://img.shields.io/github/stars/Carsonn-Liu/papers-please-reviewer2?style=flat-square&color=f59e0b" alt="GitHub Stars" /></a>
</p>

</div>

一款致敬《Papers, Please》的生物信息学与学术审稿小游戏。你将坐上传说中的 **二号审稿人（Reviewer #2）** 工位，一边靠审稿费交房租、续冰美式，一边在成堆的投稿里揪出生信造假、统计翻车和各种离谱学术乌龙。

纯 HTML/CSS/JS 实现，零依赖，适配手机和电脑浏览器，至少本项目不像那些写着 *"Code available upon reasonable request"* 的论文，是真的能直接跑起来。

## 今天的工作流程

每篇投稿分为五个区域：**摘要**、**方法**、**图表**、**统计检验**、**开源声明**。

1. **找茬取证**：点中藏雷的段落或图表，锁定实锤证据拿精准打假奖金。
2. **盖章发落**：按下 **DESK REJECT（桌拒）** 或 **PASS（放行）**。放过水文，一小时后就会被 PubPeer 逐帧打假；错杀好文章，隔天就在竞争对手期刊上喜提封面。
3. **活着下班**：扣完每日房租和咖啡钱，保住期刊影响因子，顺便在人情世故和学术底线之间做选择。

稿件默认是原装英文 SCI。顶栏的 `UI: 中 / EN` 只切界面语言，真要查稿件底细，得靠桌上的四件小工具：

| 工具 | 专治什么 |
| :--- | :--- |
| **翻译（$3 / VIP）** | 把英文原稿连带 SVG 图表标注一起翻成中文；去商店买个翻译 VIP 就能省下每篇 $3 的翻译费。 |
| **查隐字** | 一键全选高亮，把作者藏在页缝里的 1 号白色隐形字照出来。 |
| **验链接** | 顺着代码链接和推荐审稿人邮箱摸过去，专抓 `Desktop/新建文件夹(3)`、404 空仓库、清盘脚本和自审马甲号。 |
| **AI 审稿（$4）** | 花 $4 请 `PeerLLM-70B` 帮忙预审；多数时候挺靠谱，但偶尔会一本正经产生幻觉、夸镜像火山图“对称优雅”，或者被 1 号白字直接 Prompt 注入。 |

## 审稿桌上的学术奇观

- **65 个真实科研/生信梗**：表格软件把 `MARCH1` 改成“3 月 1 日”、把缺失值 `NA` 当成金属钠跑富集、把线粒体 88% 的死细胞命名成“高能干细胞”、拿 `log2(TPM)` 硬喂 DESeq2、`hg19`/`GRCh38` 混拼、转投忘改上家刊名、三年前的“录用后上传”空仓库，以及大模型编造的 2028 年幽灵 DOI。
- **36 组动态 SVG 图表**：18 张正常合规图 + 18 张画风清奇的造假图，包括左右镜像火山图、99.1%–99.3% 截断 Y 轴珠峰柱图、基因表达 vs 微波炉使用次数双 Y 轴、6 点五次多项式过拟合心电图（`R² = 1.0000`）、上下倒置存活率 Y 轴、3D 畸变爆炸饼图，以及带 `100 km` 比例尺的六胞胎 Ctrl+V 荧光细胞图。
- **R1 返修稿 & 跨栏逻辑打架**：进入第二周及无尽模式后，既要分辨 `[R1 返修]` 作者是真的老实补了数据还是只换了字体/把白字缩成 `0.5pt`，也要揪出单看每段像模像样、上下栏却互相打脸的缝合怪稿件（比如摘要吹 25 万神经元，方法栏写芯片堵了只剩 `n = 11` 个细胞）。
- **10 日主线战役 & 无尽季度加班模式**：10 天串联 10 位灵魂特殊投稿人（含橘猫二作、博七延毕生、前任导师、AI 套娃教父与亿万抗衰财团），配 18 枚勋章、9 件永久工位装备与 18 场作者 Rebuttal 申诉对线。通关第 10 天后，可携带全部存款与装备无缝晋升**无尽季度模式**——每 6 篇一期结算、6 种特刊危机词条轮换、期刊段位晋升（预警刊 → Q4 → Q1 → 学术灯塔）、3 种可重复期中补给品、4 篇无尽突发事件及本地最高纪录。
- **Reviewer #2 战绩鉴定卡**：通过 Canvas 一键导出高清 PNG 战绩海报（兼容 iOS Safari 原生保存相册），方便截图晒出你的拒稿战绩。

## 本地运行

直接访问 [reviewer2.xcliu.me](https://reviewer2.xcliu.me/) 开玩，或者零依赖本地启动：

- 直接用浏览器打开 `index.html`，或者
- 起一个本地静态服务（方便同一 Wi-Fi 下用手机访问）：

```bash
git clone https://github.com/Carsonn-Liu/papers-please-reviewer2.git
cd papers-please-reviewer2
./start.sh
```

启动后访问 `http://localhost:8765`（手机访问 `http://<电脑局域网IP>:8765`）。

## 说明

本项目为非商业开源同人小游戏，玩法致敬 Lucas Pope 的《Papers, Please》。如果图鉴里的槽点恰好撞上了你桌上正在审的那篇稿子，祝你好运。
