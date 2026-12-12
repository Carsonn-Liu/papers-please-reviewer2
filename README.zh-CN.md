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

- **100 个跨门类真实科研/生信黑色幽默梗**：覆盖 AI 翻车、钓鱼执法、生信代码惨案、湿实验灾难、统计编码谬误与出版地下黑产——包括 `01-Mar` 日历基因、吃蝙蝠怪钓鱼稿（及被综述当真引用）、XML 元数据偷渡 214 条幽灵引用、终审前作者 100% 买卖大换血、矩阵误转置把 TP53 和 7 号病人聚成一团、0-based 差 1 位量子左移、370℃ 烤箱烤细胞 + 100% 纯 DMSO 对照、5 分制问卷报 11 位小数、血型 1/2/3/4 跑连续回归，以及崩溃作者忘删骂二号审稿人的原话。
- **50 组动态 SVG 图表 + 无限参数化图表**：25 张正常合规图 + 25 张画风清奇的造假图，包括左右镜像火山图、表格两列各自升序拆散配对伪造 `r = 0.998`、跳过比对把人类和香蕉聚成 99% 亲姐妹进化树、手打衬线大写字母 `"T"` 误差棒、带 `$29` 付费图库水印的病理切片、截断 Y 轴珠峰柱图、微波炉双 Y 轴、400% 过曝黑砖块 Western Blot、`n = 2` 箱线图，以及 `100 km` 比例尺克隆细胞图。
- **R1 返修稿 & 跨栏逻辑打架**：进入第二周后，既要分辨 `[R1 返修]` 作者是真的老实补了数据还是只换了字体/把白字缩成 `0.5pt`，也要揪出单看每段像模像样、上下栏却互相打脸的缝合怪稿件。
- **14 日两周主线、6 重蝴蝶效应 & 6 种结局**：14 位灵魂剧情人物贯穿两周（含橘猫二作、博七延毕生、前任导师、带律师函二投反扑的学阀、院长亲戚挂一作、十二实验室互引黑帮，以及第 14 天终局审到自家主编的匿名水文！），配 26 枚勋章、9 件永久工位装备与 30 场作者 Rebuttal 申诉对线。
- **真·程序化无尽加班模式**：通关第 14 天可带全部存款与装备无缝进入**程序化无尽模式**——6 套动态查错生成器（动态 `q < p` 与 95% CI 悖论、样本加总、36 种物种×基因组矩阵、动态饼图/柱图、伦理时间线）叠加每期轮换的**编辑部硬性条令**（大样本令 `n ≥ 40` / 强制容器+归档 / 预注册盲法令）、6 种特刊词条、期刊段位晋升、可重复补给与本地最高纪录。
- **多端自适应审稿台**：电脑宽屏（`>= 900px`）自动切为左右双栏工作台并支持全键盘快捷键，平板与手机竖屏自动切换舒适单列布局。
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
