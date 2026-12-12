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

- **45 个真实科研/生信梗**：Excel 把 `MARCH1` 改成“3 月 1 日”、拿 `log2(TPM)` 小数硬喂 DESeq2、`hg19` 和 `GRCh38` 不做 liftOver 直接混拼、3 个样本硬训 70 亿大模型、跑一万个随机种子单挑 `seed = 8848`，以及连 Y 染色体都没有的前列腺癌队列。
- **24 组动态 SVG 图表**：12 张正常合规图 + 12 张画风清奇的造假图，包括左右像素级镜像火山图、周二/周五停电批次 UMAP、带负误差棒的 `n = 1.5` 只小鼠柱状图、交叉倒涨的 KM 生存曲线、八胞胎 Western Blot，以及靠病房号数据泄露跑出的直角 `AUROC = 1.0000`。
- **7 日战役 & 无尽模式**：10 枚审稿勋章、6 件工位升级装备（从双头意式咖啡机到终身编委铁饭碗护盾），还有 8 场不服气的作者 Rebuttal 申诉，等你亲自回信过招。
- **人情世故与 5 种结局**：7 天里会轮流遇到 7 位特殊投稿人，比如合著论文的橘猫、靠 `p = 0.058` 苦苦哀求毕业的博七延毕生、试图花钱买通的论文工坊，以及当年抢过你一作的前任导师。
- **Reviewer #2 战绩鉴定卡**：通过 Canvas 一键导出高清 PNG 战绩海报，方便截图晒出你的拒稿战绩。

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
