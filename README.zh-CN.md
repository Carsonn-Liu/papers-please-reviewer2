<div align="center">

# 请出示论文 · Papers, Please! (Reviewer #2 Edition)

<p><em>荣耀归于同行评审。另外，你的 <code>p = 0.058</code> 不叫“边缘显著”。</em></p>

<p>
  <a href="./README.md"><img src="https://img.shields.io/badge/English-e5e7eb?style=flat-square" alt="English" /></a>
  <a href="./README.zh-CN.md"><img src="https://img.shields.io/badge/%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-b91c1c?style=flat-square" alt="简体中文" /></a>
</p>

<p>
  <a href="https://reviewer2.xcliu.me/"><img src="https://img.shields.io/badge/%E5%9C%A8%E7%BA%BF%E8%AF%95%E7%8E%A9-reviewer2.xcliu.me-16a34a?style=flat-square" alt="在线试玩" /></a>
  <a href="https://carsonn-liu.itch.io/papers-please-reviewer2"><img src="https://img.shields.io/badge/itch.io-%E6%B5%8F%E8%A7%88%E5%99%A8%E7%9B%B4%E7%8E%A9-fa5c5c?style=flat-square" alt="itch.io 浏览器直玩" /></a>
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
| **AI 审稿（$6）** | 花 $6 请 `PeerLLM-70B` 帮忙预审；多数时候挺靠谱，但偶尔会一本正经产生幻觉、夸镜像火山图“对称优雅”，或者被 1 号白字直接 Prompt 注入。 |

## 审稿桌上的学术奇观

- **取材真实的科研与生信黑色幽默**：覆盖 AI 翻车、钓鱼执法、生信代码惨案、湿实验灾难、统计编码谬误与出版灰产——包括 `01-Mar` 日历基因、吃蝙蝠怪钓鱼稿（及被综述当真引用）、XML 元数据幽灵引用、终审前作者大换血、矩阵误转置、0-based 差 1 位偏移、`370 °C` 烤箱烤细胞、六颗星 `****** p < 0.09` 通货膨胀，以及倒扫加密 PDF 基因表。
- **动态 SVG 图表与作图奇观**：正常合规图表与离谱造假图交错出现——包括左右镜像火山图、表格两列各自升序伪造 `r = 0.998`、跳过比对把人类和香蕉聚成亲姐妹的进化树、手打衬线大写字母 `"T"` 误差棒、带付费图库水印的病理切片、截断 Y 轴珠峰柱图、微波炉双 Y 轴、400% 过曝黑砖块 Western Blot，以及 `100 km` 比例尺克隆细胞图。
- **R1 返修稿与跨栏逻辑打架**：既要分辨 `[R1 返修]` 作者是真的老实补了数据还是只换了字体/把白字缩成 `0.5pt`，也要揪出单看每段像模像样、上下栏却互相打脸的缝合怪稿件。
- **主线剧情、反驳对线与多结局**：在逐步上涨的房租、人情压力、蝴蝶效应与愤怒作者的 Rebuttal 申诉之间做取舍——从橘猫二作、博七延毕生、携律师函反扑的学阀，到终局审到自家主编的匿名水文，配合工位装备构筑走出属于你的结局。
- **程序化无尽加班模式**：主线通关后可带全套存款与装备无缝进入无尽模式，面对动态生成的数值/基因组/时间线审计题、每期轮换的**编辑部硬性条令**、危机特刊词条、期刊段位晋升与期中补给。
- **多端自适应审稿台**：电脑宽屏（`>= 900px`）自动切为左右双栏工作台并支持全键盘快捷键，平板与手机竖屏自动切换舒适单列布局。
- **Reviewer #2 战绩鉴定卡**：通过 Canvas 一键导出高清 PNG 战绩海报（兼容 iOS Safari 原生保存相册），方便截图晒出你的拒稿战绩。

## 欢迎贡献新梗

遇到过更离谱的真实科研/生信审稿奇观？欢迎直接提 Issue 或 PR 一起往图鉴里添砖加瓦（记得做好人物、期刊与商业品牌脱敏）。

## 本地运行

直接访问 [reviewer2.xcliu.me](https://reviewer2.xcliu.me/) 或在 [itch.io](https://carsonn-liu.itch.io/papers-please-reviewer2) 开玩，或者零依赖本地启动：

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
