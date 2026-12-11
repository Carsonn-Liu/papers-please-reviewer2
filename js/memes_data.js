/* ==========================================================================
   《Papers, Please! 请出示论文》
   全网学术/生信爆笑真梗题库 v4：
   - 45 大真梗收集图鉴 (MEME_CODEX & FLAW_POOL)
   - 8 场“被拒作者强词夺理 Rebuttal 申诉回怼 Boss 战” (REBUTTAL_DUELS)
   - 6 件编辑部办公桌黑科技升级道具 (DESK_SHOP)
   - 10 枚审稿官荣誉成就徽章 (ACHIEVEMENTS)
   ========================================================================== */

window.PapersGame = window.PapersGame || {};

window.PapersGame.DATA = {
  DAILY_LIVING_COST: 25,
  PAPERS_PER_DAY: 4,
  MAX_DAYS: 7,

  DAILY_RULES: [
    {
      day: 1,
      shortTip: "Day 1：拒掉【对话框寒暄/忘删批注/机翻降重词/穿越基线表】与【超100%饼图/负误差柱图】",
      ruleTitle: "第 1 天新规：低级文字穿帮与反常识图表",
      detail: "1. 严查生成工具寒暄、按钮残留、忘删吐槽、机翻“任意丛林”、嘴吸酚氯仿与怀孕男性临床表。\n2. 柱状图误差棒穿负值、饼图总和超 100%、或三组学韦恩图交集为 0 却硬吹协同的一律拒稿！"
    },
    {
      day: 2,
      shortTip: "Day 2 新增：严打【p>0.05 边缘显著】【不做 FDR 校正】【单鼠30次伪重复】【2个点画置信椭圆】",
      ruleTitle: "第 2 天新规：统计学与伪重复红线",
      detail: "凡是 p > 0.05 强行文学洗地、筛两万基因不做 FDR、1 只小鼠测 30 次充独立样本、单细胞 99% 零值硬算相关性、或每组仅 2 个点硬套 95% 置信椭圆的，一律桌拒！"
    },
    {
      day: 3,
      shortTip: "Day 3 新增：严打【镜像火山图】【停电 UMAP】【麻花曲线】【克隆电泳带】【对角线热图】【飘红曼哈顿】",
      ruleTitle: "第 3 天新规：生信与湿实验神图打假风暴",
      detail: "严查全部神图：左右镜像火山图、停电批次 UMAP、UMAP 长得像恐龙硬看图说话、交叉倒涨生存曲线、八胞胎克隆电泳条带、对角线自相关热图、以及未校正祖源导致全染色体飘红的曼哈顿图！"
    },
    {
      day: 4,
      shortTip: "Day 4 新增：严查【MARCH1变日期】【TPM喂DESeq2】【hg19/38混拼】【前列腺癌无Y染色体】【乱码通路】",
      ruleTitle: "第 4 天新规：生信重灾区方法学与乱码机制图",
      detail: "严查生信死罪：表格基因名变 3月1日、拿 log2(TPM) 小数硬喂 DESeq2、把 FastQ 质量符号当表达量、hg19 与 GRCh38 不做 liftOver 混算、前列腺癌队列实为卵巢癌数据、12bp 脱靶切碎基因组、橘猫踩键盘序列与外星乱码通路图！"
    },
    {
      day: 5,
      shortTip: "Day 5 新增：【🔦全选反白】抓隐形白字，【🔗测链接】抓假开源/马甲自审/自引水泥论文/鼠粮发票！",
      ruleTitle: "第 5 天新规：开源核查、隐形白字与学术不端",
      detail: "1. 用【🔗 测链接】抓捕：桌面本地路径、借口合理请求装死、清空根目录恶意脚本、玄学 latest 不可复现环境、以及作者自己注册马甲邮箱当审稿人！\n2. 用【🔦 全选反白】抓页缝 1 号白字，同时严打自引 68 篇水泥论文与露骨求审稿人赐引占位符！"
    },
    {
      day: 6,
      shortTip: "Day 6 新增：严打【病房号数据泄露】【3个样本硬训70亿大模型】【试一万个随机种子挑8848】",
      ruleTitle: "第 6 天新规：机器学习炼丹大清查",
      detail: "凡是全集先筛特征/拿病房号跑出直角 AUROC = 1.0000、仅用 n = 3 样本硬训 70 亿参数大模型、或跑一万个随机种子只挑 seed = 8848 汇报的炼丹水文，坚决拒稿！"
    },
    {
      day: 7,
      shortTip: "Day 7 终审日：全部 45 种学术雷区全面设防 + 警惕被拒作者发来强词夺理 Rebuttal！",
      ruleTitle: "第 7 天终审：顶刊守门人终极试炼",
      detail: "全部 45 项打假红线全面开启！拒稿后若遇到不服气的作者写信狡辩，用最犀利的专业回复怼回去可赢取额外声望与奖金！"
    }
  ],

  // 编辑部办公桌黑科技装备商店（消耗富余审稿存款 $ 购买永久增益）
  DESK_SHOP: [
    {
      id: "translator_vip",
      name: "🈯 知云沉浸式文献翻译 VIP",
      cost: 35,
      desc: "免除单篇 $3 的临时机翻流量费！解锁全部英文 SCI 稿件永久免费【一键全中文译稿 / 原文对照】，且支持新稿自动译成中文！"
    },
    {
      id: "espresso_pro",
      name: "☕ 双头意式浓缩咖啡机",
      cost: 45,
      desc: "每日房租咖啡生活费永久减免 $8/天（从 $25 降至 $17），且每次精准打假额外恢复 +3 良心。"
    },
    {
      id: "auto_ping_bot",
      name: "🤖 自动开源探针脚本",
      cost: 55,
      desc: "每篇新稿件上桌时自动免费执行【🔗测链接】，C盘路径与自审马甲邮箱无需动手一眼全亮！"
    },
    {
      id: "uv_glasses",
      name: "🕶️ 偏光防伪紫光眼镜",
      cost: 70,
      desc: "若当前稿件暗藏 1 号白色隐形字，顶部【🔦全选反白】按钮会直接闪烁紫光预警，绝不漏抓！"
    },
    {
      id: "stat_bible",
      name: "📕 《统计学防忽悠红宝书》",
      cost: 85,
      desc: "精准圈出破绽拒稿时额外多拿 +$8 奖金，且在【作者 Rebuttal 申诉对线】中自动标出最佳回怼项！"
    },
    {
      id: "tenure_shield",
      name: "🛡️ 终身编委铁饭碗护盾",
      cost: 120,
      desc: "拒掉学阀或黑钱水文时免除一切扣薪穿小鞋，且所有正确审稿带来的期刊 IF 涨幅提升 +30%！"
    }
  ],

  // 10 枚审稿官荣誉成就徽章
  ACHIEVEMENTS: [
    { id: "first_blood", icon: "🎯", name: "第一滴红墨水", desc: "首次精准圈出致命破绽并桌拒问题稿件" },
    { id: "cat_friend", icon: "🐱", name: "橘猫荣誉编委", desc: "在 Day 1 放行了橘猫学者 Dr. Meow Willard 的硬核算法论文" },
    { id: "mercy_heart", icon: "🍬", name: "科研寒冬一盏灯", desc: "放过博七延毕生小林并在 Day 5 收到他的毕业答辩喜糖" },
    { id: "anti_tyrant", icon: "⚔️", name: "学阀克星", desc: "顶住主编扣钱威胁，当场桌拒创刊大佬王教授的镜像对称火山图" },
    { id: "revenge_pi", icon: "🔥", name: "大仇得报！", desc: "在 Day 6 桌拒当年抢你一作的前任导师的数据泄露水文" },
    { id: "true_science", icon: "🏛️", name: "真理无价", desc: "在 Day 7 拒绝药企 $90 封口费，捍卫寒门青椒的扎实复现研究" },
    { id: "rebuttal_king", icon: "💬", name: "嘴强二号审稿人", desc: "在作者 Rebuttal 申诉对线中累计 3 次一针见血把对方怼到哑口无言" },
    { id: "streak_12", icon: "⚡", name: "人形打假流水线", desc: "单局连续 12 篇稿件零失误判准" },
    { id: "codex_20", icon: "🔬", name: "PubPeer 荣誉侦探", desc: "累计点亮 20 种以上真实科研生信黑色幽默图鉴" },
    { id: "codex_35", icon: "👑", name: "学术梗百科全书", desc: "累计点亮 35 种以上真实科研生信黑色幽默图鉴" }
  ],

  // 8 场“被拒作者强词夺理 Rebuttal 申诉回怼 Boss 战”
  REBUTTAL_DUELS: [
    {
      id: "reb_regenerate",
      authorTag: "某忘删网页按钮的通讯作者",
      excuse: "“编辑您好！正文末尾出现的『Regenerate response』绝非聊天工具按钮！本课题组研究的是肝脏组织再生（Regeneration），这里指的是细胞再生响应机制！”",
      options: [
        {
          text: "“那紧跟在后面的『[Copy text] Free Preview Version』也是新型肝脏细胞因子啰？驳回申诉！”",
          correct: true,
          feedback: "作者沉默了三分钟后默默撤回了申诉邮件！编辑部全员爆笑，当场给你发了审稿奖金！"
        },
        {
          text: "“原来是再生医学专业术语，是我才疏学浅了，给您改判小修……”",
          correct: false,
          feedback: "你居然信了这种鬼话！文章上线当天就被挂上热搜群嘲，期刊口碑大跌！"
        }
      ]
    },
    {
      id: "reb_batch_power",
      authorTag: "停电批次效应单细胞作者",
      excuse: "“虽然疾病组全在周二测、对照组全在周五机房断电后测，但我们认为断电瞬间的电磁脉冲恰好诱导了对照细胞进入拟静息态，因此完全不需要跑 Harmony 去批次！”",
      options: [
        {
          text: "“照您这个逻辑，拉闸断电岂不是能直接治愈肿瘤？请重跑多批次混样对照，维持桌拒！”",
          correct: true,
          feedback: "精准暴击！对方理屈词穷，乖乖回去补混样测序了！"
        },
        {
          text: "“量子电磁生物学确实前沿，那就加一句讨论放行吧。”",
          correct: false,
          feedback: "同行评议群沦为大型笑话现场，期刊声望严重受损！"
        }
      ]
    },
    {
      id: "reb_excel_march",
      authorTag: "三月一日基因发现者",
      excuse: "“谁规定人类基因组里不能有叫『01-Mar』和『02-Sep』的新型长链非编码 RNA？这是我们团队首次命名的春秋季候特异转录本！”",
      options: [
        {
          text: "“HGNC 早在四年前就把 MARCH1 改名叫 MARCHF1 防你们用 Excel 双击打开了！驳回！”",
          correct: true,
          feedback: "生信专业降维打击！作者羞愧地关掉了默认自动转日期的表格设置！"
        },
        {
          text: "“命名权确实归发现者所有，允许保留日历基因名。”",
          correct: false,
          feedback: "NCBI 数据库管理员发来抗议信，本刊沦为生信教材反面典型！"
        }
      ]
    },
    {
      id: "reb_p0089",
      authorTag: "p = 0.089 边缘显著文学家",
      excuse: "“编辑太教条了！虽然双尾检验 p = 0.089，但只要我们事后改成单尾检验，再把两只表现不配合的小鼠开除出实验组，p 值立马降到 0.048！”",
      options: [
        {
          text: "“先开枪再画靶心叫 p-hacking，把不听话的小鼠开除鼠籍也救不了假阳性！维持拒稿！”",
          correct: true,
          feedback: "统计学正义执行！你守护了 α = 0.05 的最后尊严！"
        },
        {
          text: "“0.048 确实小于 0.05，那你们删掉那两只鼠重传一版吧。”",
          correct: false,
          feedback: "统计编委差点气晕在工位上，当场扣了你的冰美式津贴！"
        }
      ]
    },
    {
      id: "reb_tpm_deseq2",
      authorTag: "拿 TPM 小数喂 DESeq2 的头铁师兄",
      excuse: "“凭什么拒我？DESeq2 报错不收小数，我已经很贴心地用 round() 函数把 log2(TPM+1) 四舍五入成整数喂进去了，程序一秒都没报错！”",
      options: [
        {
          text: "“负二项分布模型吃的是原始测序整数 Raw Counts，拿取过对数的 TPM 四舍五入喂它等于拿体温计测气压！”",
          correct: true,
          feedback: "生信基本功满分暴击！对方连夜去重翻 DESeq2 官方手册第一章了！"
        },
        {
          text: "“只要 R 语言没报红字 Error 能跑出火山图就行，算你过关。”",
          correct: false,
          feedback: "Bioconductor 维护者顺着网线过来给本刊点了个踩！"
        }
      ]
    },
    {
      id: "reb_wb_clone",
      authorTag: "八胞胎克隆条带实验室",
      excuse: "“审稿人质疑我们 8 条内参条带和右上角墨点像素级重合是 P 图，这恰恰证明了本课题组加样手法登峰造极的实验可重复性！”",
      options: [
        {
          text: "“连胶膜上的灰尘气泡都能在 8 个泳道复刻出分毫不差的双胞胎？请交出未裁剪原始整张胶片！”",
          correct: true,
          feedback: "一听到要交未裁剪原胶，作者立刻借口实验室搬家胶片被白蚁吃了火速撤稿！"
        },
        {
          text: "“熟能生巧也有可能，相信你们的黄金右手。”",
          correct: false,
          feedback: "PubPeer 当晚连发十张红框对比图打脸本刊！"
        }
      ]
    },
    {
      id: "reb_cdrive_code",
      authorTag: "C盘桌面路径开源作者",
      excuse: "“谁说我没开源？我已经把『MyPC/Desktop/新建文件夹(3)』设成局域网共享了，审稿人打不开只能怪审稿人没连我们学校 3 号宿舍楼的校园网！”",
      options: [
        {
          text: "“下次是不是还得寄张硬座火车票让审稿人坐到你上铺看代码？没传公共仓库免谈！”",
          correct: true,
          feedback: "神级吐槽直接入选年度最佳审稿语录！"
        },
        {
          text: "“那麻烦你把宿舍 Wi-Fi 密码发给编辑部，我们凑合看一眼。”",
          correct: false,
          feedback: "结果连过去全是空文件夹，白白浪费了整个下午还挨了罚！"
        }
      ]
    },
    {
      id: "reb_n3_7b",
      authorTag: "3个样本训70亿大模型团队",
      excuse: "“虽然真实病人只有 n = 3，但我们用插值算法在循环里复制扩增成了 30,000 个虚拟病人，深度学习测试集准确率高达 100.0%！”",
      options: [
        {
          text: "“把同一张照片复印一万份再拿其中两千份当考试题，连我家橘猫都能考满分！驳回！”",
          correct: true,
          feedback: "一针见血戳破过采样数据泄露把戏！AI 审稿组起立鼓掌！"
        },
        {
          text: "“30,000 样本确实是大数据了，放去外审吧。”",
          correct: false,
          feedback: "被机器学习圈当成年度反面教材写进了教科书第一章！"
        }
      ]
    }
  ],

  // 45 大真实科研/生信黑色幽默收集图鉴
  MEME_CODEX: {
    ai_as_llm: { name: "聊天框的礼貌寒暄", origin: "多篇撤稿论文正文开头直接留着对话工具的 \"Sure! Here is a polished abstract...\" 忘了删。" },
    ai_regenerate: { name: "按钮复读机", origin: "PubPeer 抓获超 28 篇论文把网页底部的 [Regenerate response] 按钮文字一起粘进了正文。" },
    crappy_gabor: { name: "忘删的同行拉踩", origin: "致敬《Ethology》名场面：正式发表版里忘删括号批注询问要不要引那篇巨水的同行老论文。" },
    bro_trust_me: { name: "信我兄弟文献法", origin: "学位论文真实翻车：占位写了句 [Citation: Bro trust me]，直到印出来都没改。" },
    predatory_spam: { name: "退订邮件循环体", origin: "学者把重复几百遍的退订邮件抱怨投给水刊钓鱼，竟一字未审直接获接收。" },
    tortured_phrases: { name: "任意丛林降重神词", origin: "论文工坊为躲查重把随机森林机翻成 Arbitrary Jungle、大数据翻成 Colossal Information。" },
    croquet_co_first: { name: "17人共一与城市作者", origin: "缝合《Animal Ecology》打比赛排一作顺序，以及撤稿论文误把法国城市 Clermont-Ferrand 列为作者。" },
    wetlab_mouth_pipette: { name: "嘴吸酚氯仿古法实验", origin: "实验方法惊现“由勇敢的研一新生用嘴吸移液管移取 20 mL 剧毒酚氯仿抽提 RNA”。" },
    table1_pregnant_men: { name: "穿越时空临床基线表", origin: "Table 1 算数灾难：患者平均年龄 42 ± 98 岁，全队列均为男性但其中 48% 处于妊娠晚期。" },
    bar_neg_err: { name: "薛定谔的 1.5 只鼠", origin: "柱状图误差棒捅穿 -45% 负存活率，样本量还出现了 n = 1.5 只鼠的量子叠加态。" },
    pie_193pct: { name: "总和 193% 统计学奇迹", origin: "免疫亚群饼图三块加起来等于 193%，单颗细胞同时兼职三份编制。" },
    venn_zero_hub: { name: "交集为零的核心靶点", origin: "三组学韦恩图正中间交集写着 0，正文却拉个箭头狂吹“三组学高度协同核心靶点”。" },
    p_value_poetry: { name: "显著性边缘诗人", origin: "Matthew Hankins 收集了 505 种学者给 p > 0.05 硬洗地的修辞，如“在显著性边缘英勇试探”。" },
    dead_salmon_fdr: { name: "死三文鱼假阳性", origin: "搞笑诺奖经典：筛两万基因不做 FDR 多重校正，连超市冻三文鱼都能测出显著脑电信号。" },
    pseudoreplication_n1: { name: "单鼠测30次伪重复大师", origin: "只抓 1 只小鼠在同一下午重复上机测 30 次硬充 n = 30 独立样本骗出四个星号。" },
    pca_2pts_ellipse: { name: "两点硬画置信大椭圆", origin: "每组只有 n = 2 个样本点也敢强画 95% 置信椭圆，跑偏的第三个点直接手动打叉擦掉。" },
    zero_dropout_corr: { name: "单细胞双零假相关", origin: "单细胞矩阵 99.9% 全是 Dropout 的 0，不滤零直接算相关性，宣称两个根本不表达的基因相关性 0.999。" },
    volcano_mirror: { name: "镜像对称火山图", origin: "P 图鬼才把右半边上调散点水平翻转粘贴到左边充当下调基因，对称得像剪纸窗花。" },
    umap_batch: { name: "停电批次效应大师", origin: "单细胞完美分两大簇：一簇全是周二测的癌症组，一簇全是周五机房断电重启后测的对照组。" },
    umap_dinosaur: { name: "UMAP 恐龙看图说话", origin: "因为 UMAP 调参后散点形状碰巧像一只霸王龙，作者据此提出“肿瘤古生物返祖演化轨迹假说”。" },
    km_spaghetti: { name: "麻花倒涨生存曲线", origin: "两条 KM 生存曲线交叉六次且后半段存活率往回倒涨（死而复生），右上角硬标 p = 1e-14。" },
    wb_clone: { name: "八胞胎克隆电泳条带", origin: "致敬 Elisabeth Bik：8 个泳道连右上角小墨点歪钩都 100% 克隆，还留着刺眼的纯白抠图框。" },
    heatmap_ms_paint: { name: "对角线自相关重大突破", origin: "指着相关性热图主对角线（基因与它自己 r = 1.00）欢呼重大突破，顶部聚类树还是鼠标手绘的。" },
    gwas_stratification: { name: "跨洲际飘红曼哈顿图", origin: "病例采自本地医院、对照直接下北欧公共库不做祖源校正，22 条染色体全线飘红 λ_GC = 14.8！" },
    excel_gene_date: { name: "三月一日基因惨案", origin: "表格软件自动把 MARCH1、SEPT2 改成 3月1日 和 9月2日，作者顺势发明日历节律通路。" },
    wrong_genome: { name: "跨物种比对鬼才", origin: "标题研究人类大脑皮层，比对脚本直接套用了师姐留下的斑马鱼参考基因组 GRCz11。" },
    hg19_hg38_chimera: { name: "hg19 与 hg38 坐标缝合怪", origin: "病例用 hg19、对照用 GRCh38 不做 liftOver 硬算差异位点，喜提 99.4% 位移假阳性。" },
    tpm_into_deseq2: { name: "拿 TPM 小数硬喂 DESeq2", origin: "生信万年死罪：把取过对数的 log2(TPM+1) 四舍五入成整数硬塞给只吃原始 Raw Counts 的 DESeq2。" },
    fastq_ascii_expr: { name: "把测序质量符号当表达量", origin: "解析 FastQ 时读错行，把第四行 Phred 质量字符串 IIIIIIII 的 ASCII 码加总当成了基因表达丰度。" },
    prostate_no_chry: { name: "前列腺队列全员无Y染色体", origin: "标题《前列腺癌特异图谱》，结果所有样本 XIST 高表达且 chrY 覆盖度为 0——爬错库下成卵巢癌了！" },
    crispr_12bp_nuke: { name: "全基因组脱靶核武器", origin: "设计了 12-bp 全 T 碱基 gRNA 把细胞一半染色体切碎了，宣称“成功诱导肿瘤毁灭性凋亡”。" },
    cat_walked_fasta: { name: "橘猫踩键盘新外显子", origin: "实验室橘猫半夜在机械键盘上睡了 40 分钟踩出 ASDFGHJKL，第二天作者宣布发现跨物种超保守基序。" },
    ai_rat_pathway: { name: "赛博乱码通路图", origin: "致敬 2024 轰动撤稿神图：生图工具画的信号通路里全是 testtomcels 等外星乱码字母。" },
    code_404_local: { name: "本地桌面路径开源", origin: "开源声明慷慨写着代码地址：MyPC/Desktop/新建文件夹(3)/run_final_v9.R。" },
    reasonable_request: { name: "合理请求=已读不回", origin: "实证研究显示，声明“合理请求即提供数据”的论文超 93% 借口硬盘泡水永远要不到数据。" },
    fake_self_reviewer: { name: "自己审自己马甲邮箱", origin: "作者推荐“诺奖级大牛”当审稿人，留的却是自己手机号刚注册的免费邮箱小号企图自审自夸。" },
    unacknowledgement_rat_food: { name: "反致谢与鼠粮发票套现", origin: "致谢栏阴阳怪气基金委连拒 5 次申请，顺带自爆拿 400 袋动物房鼠粮发票报销版面费。" },
    script_wipe_disk: { name: "格式化硬盘式开源代码", origin: "开源一键复现脚本第一行试图递归清空审稿人服务器根目录腾空间，谁复现谁重装系统。" },
    citation_cement_68: { name: "自引68篇水泥抗冻论文", origin: "生信论文 70 篇参考文献里 68 篇是通讯作者自引，甚至硬塞进了自己早年写的《混凝土抗冻性研究》。" },
    reviewer_placeholder_cite: { name: "露骨求审稿人赐引占位符", origin: "正文忘删模板句：[此处等一审意见回来，哪个审稿人逼我们引他的文章就把他名字填这儿]。" },
    docker_latest_chaos: { name: "薛定谔的某周二软件版本", origin: "环境描述写着 R (服务器上的某个版本) 与 Seurat (上周二刚更的)，重跑一次从 8 群变成 47 群。" },
    white_font_prompt: { name: "页缝白色隐形小字", origin: "空白处藏着 1 号纯白字体私密水印或奶茶店编数据备注，只有点全选反白才能抓现行。" },
    roc_data_leak: { name: "全集泄露炼丹仙人", origin: "全集先筛特征再切测试集，还把肿瘤科病房编号喂给模型，喜提直角 AUROC = 1.0000。" },
    overfit_n3_7b: { name: "3个病人硬训70亿大模型", origin: "样本量 n = 3 硬微调 70 亿参数大模型，验证集写着“等下学期招到师弟再采”。" },
    seed_8848_alchemy: { name: "试一万个随机种子挑8848", origin: "网格搜索了 10,000 个 random_seed，唯独 seed=8848 能跑赢基线，遂宣布 8848 为生命科学宇宙常数。" }
  },

  // 正常合规论文组件池（12 种正常图表全覆盖）
  CLEAN_POOL: {
    titles: [
      "Single-cell multi-omic atlas of tumor microenvironment remodeling under PD-1 blockade",
      "Fast k-mer sketching for metagenomic strain-level profiling in low-biomass samples",
      "Benchmarking batch-effect correction methods across 14 spatial transcriptomics platforms",
      "Structure-aware phage-host receptor interaction prediction via protein language models",
      "Long-read nanopore phasing reveals allele-specific methylation in human prefrontal cortex",
      "A reproducible Snakemake workflow for bulk ATAC-seq peak calling and motif enrichment",
      "Pan-cancer CRISPR screen meta-analysis identifies synthetic lethal metabolic vulnerabilities",
      "Isoform-level quantification of nanopore direct RNA sequencing in primary macrophages",
      "Calibration of cell-free DNA fragmentomics features across multi-center liquid biopsies",
      "Population-scale GWAS of circulating metabolites with fine-mapping across 180,000 individuals"
    ],
    authors: [
      "Lin Chen, Sarah Jenkins, et al. (Dept. of Computational Biology)",
      "H. Takahashi & M. Gomez (Institute of Quantitative Genomics)",
      "Yuxuan Zhou, K. Patel (Center for Microbiome Informatics)",
      "A. Kowalski, Mingze Wu (Open Bioinfo Consortium)",
      "R. Lindqvist, Wenbo Sun (Division of Statistical Genetics)"
    ],
    abstracts: [
      "We systematically benchmarked 8 normalization pipelines across three independent cohorts with pre-registered evaluation metrics.",
      "Using paired long-read and short-read sequencing, we resolved complex structural variants validated by orthogonal PCR assays.",
      "Our lightweight C++ implementation reduces peak RAM usage by 62% while maintaining concordant recall on held-out species.",
      "We report a well-powered negative result refuting a previously proposed lncRNA biomarker after rigorous covariate adjustment."
    ],
    methods: [
      "Raw integer counts were modeled via DESeq2 on GRCh38 (Gencode v44); gene symbols locked in TSV without spreadsheet conversion.",
      "Train/validation/test splits were strictly stratified by hospital center prior to feature selection to prevent data leakage.",
      "Four biological replicates (n = 15 mice/group, balanced sex & age) were sequenced in randomized multiplexed lanes."
    ],
    plots: [
      "volcano_ok",
      "umap_ok",
      "bar_ok",
      "km_ok",
      "pathway_ok",
      "roc_ok",
      "wb_ok",
      "heatmap_ok",
      "pie_ok",
      "pca_ok",
      "manhattan_ok",
      "venn_ok"
    ],
    stats: [
      "Benjamini-Hochberg FDR-adjusted q = 0.0034 (Wilcoxon rank-sum test, effect size r = 0.48).",
      "Two-sided exact permutation test p = 0.0018 after Bonferroni correction across 42 pathways.",
      "Log-rank p = 0.0042, Cox proportional hazards HR = 0.54 (95% CI: 0.36 - 0.81)."
    ],
    codes: [
      {
        text: "GitRepo: openbio-lab/sc-bench-v2 (Pinned Conda lockfile + Zenodo #994120)",
        pingStatus: "ok",
        pingMsg: "200 OK · 含锁死版本号的容器与完整 Snakemake，一键可复现"
      },
      {
        text: "Code & Raw FASTQ: SRA PRJNA994812 + Repo qgenomics/fastsketch",
        pingStatus: "ok",
        pingMsg: "200 OK · MIT 开源协议，单元测试全绿"
      }
    ]
  },

  // 45 种违规词条池（与 MEME_CODEX 一一对应）
  FLAW_POOL: [
    // --- Day 1 (12 种) ---
    {
      memeId: "ai_as_llm",
      minDay: 1,
      field: "abstract",
      content: "Sure! Here is a polished academic abstract for your biology manuscript! Let me know if you want a more formal tone:",
      roast: "摘要开头还留着对话框里的“Sure! Here is a polished abstract!”寒暄忘了删，桌拒！"
    },
    {
      memeId: "ai_regenerate",
      minDay: 1,
      field: "abstract",
      rebuttalId: "reb_regenerate",
      content: "These multi-omics findings revolutionize precision oncology. [Regenerate response] [Copy text] Free Preview Version.",
      roast: "把网页底部的 Regenerate response 按钮文字都原封不动粘进正文了，今日最佳省流奖！"
    },
    {
      memeId: "crappy_gabor",
      minDay: 1,
      field: "abstract",
      content: "Our clustering outperforms prior heuristics (师兄批注：这里要不要顺便引一下隔壁组那篇巨水无比的老论文凑引用？交稿前记得删掉这句!).",
      roast: "内部吐槽拉踩同行的括号批注忘了删，真发出来怕是要引发学术年会真人对线！"
    },
    {
      memeId: "tortured_phrases",
      minDay: 1,
      field: "abstract",
      content: "By training an 'Arbitrary Jungle' (随机森林机翻降重词) on 'Colossal Information' (大数据) with 'Foggy Arithmetic' (云计算), bosom peril was cured.",
      roast: "为了躲查重用机翻同义词把随机森林改叫 Arbitrary Jungle（任意丛林）、云计算叫雾霾算术，审稿人差点笑岔气！"
    },
    {
      memeId: "croquet_co_first",
      minDay: 1,
      field: "abstract",
      content: "Note: Authors #1 to #17 are all co-first authors (排序由 25 局石头剪刀布决定)，且第三作者 'Clermont-Ferrand' 其实是复制串行了的法国城市名。",
      roast: "一篇短文塞了 17 个共同一作不说，第三作者居然是一座法国城市的名字，粘贴地址时串行了吧！"
    },
    {
      memeId: "bro_trust_me",
      minDay: 1,
      field: "methods",
      content: "Hyperparameters were set to optimal biological constants derived in prior literature [Ref 19: Bro trust me, 交稿前记得编个真文献].",
      roast: "参考文献直接写着“Bro trust me（信我兄弟）”，兄弟我也保不住你！"
    },
    {
      memeId: "predatory_spam",
      minDay: 1,
      field: "methods",
      content: "Please remove me from your mailing list. Please remove me from your mailing list. (整段实验方法由同一句退订句子复制 300 遍凑字数)",
      roast: "拿退订邮件的循环句子凑实验方法字数，当我审稿不看第二页是吧！"
    },
    {
      memeId: "wetlab_mouth_pipette",
      minDay: 1,
      field: "methods",
      content: "RNA Extraction: 20 mL concentrated phenol-chloroform was gently mouth-pipetted by an enthusiastic first-year master student without a fume hood.",
      roast: "让研一新生用嘴吸移液管吸 20 毫升剧毒酚氯仿？！这是发论文还是向安全办自首？！"
    },
    {
      memeId: "table1_pregnant_men",
      minDay: 1,
      field: "methods",
      content: "Cohort Table 1: n = 120 patients, Mean Age = 42.5 ± 98.0 years; Male = 100.0%, of whom 48.3% were in third-trimester pregnancy.",
      roast: "年龄标准差 98 岁算出来有负 55 岁的受试者，而且 100% 男性队列里居然有 48% 处于孕晚期？！"
    },
    {
      memeId: "bar_neg_err",
      minDay: 1,
      field: "figure",
      plotType: "bar_neg_err",
      roast: "对照组误差棒捅穿 -45%，给药组细胞存活率 148%，还出现了 1.5 只小鼠的量子叠加态！"
    },
    {
      memeId: "pie_193pct",
      minDay: 1,
      field: "figure",
      plotType: "pie_193pct",
      roast: "免疫细胞饼图三块加起来等于 193%（78% + 65% + 50%），你的单个细胞同时考了三个编制吗？！"
    },
    {
      memeId: "venn_zero_hub",
      minDay: 1,
      field: "figure",
      plotType: "venn_zero_hub",
      roast: "三组学韦恩图正中心交集明晃晃写着 0 个基因，旁边还拉个箭头吹“三组学高度协同核心靶点”？！"
    },

    // --- Day 2 (5 种) ---
    {
      memeId: "p_value_poetry",
      minDay: 2,
      field: "stats",
      rebuttalId: "reb_p0089",
      content: "Primary endpoint p = 0.089 — 'teetering heroically on the brink of conventional statistical significance with an inspiring upward aura.'",
      roast: "p = 0.089 硬吹成“在显著性边缘英勇试探”，建议改投《当代英文修辞学》！"
    },
    {
      memeId: "dead_salmon_fdr",
      minDay: 2,
      field: "stats",
      content: "Tested 24,800 genes simultaneously without FDR correction; 1,240 genes hit raw p = 0.049 (空白对照放了一条冻三文鱼也检出了 800 个显著基因).",
      roast: "测两万多个基因不做多重检验 FDR 校正，连冻三文鱼都能跑出显著神经通路！"
    },
    {
      memeId: "pseudoreplication_n1",
      minDay: 2,
      field: "stats",
      content: "**** p = 1.2e-7 across n = 30 (注：其实只买得起 1 只小鼠，但在周三下午对同一管血反复上机测了 30 次技术重复当独立个体算).",
      roast: "1 只小鼠重复测 30 次硬充 n = 30 独立生物学样本骗四个星号，教科书级伪重复！"
    },
    {
      memeId: "zero_dropout_corr",
      minDay: 2,
      field: "stats",
      content: "Across 40,000 cells where 99.95% entries were zero dropouts, unfiltered Pearson r between two unexpressed olfactory genes hit 0.9994 (p < 1e-99)!",
      roast: "单细胞矩阵满屏都是 0 不做过滤直接算相关性，两个根本不表达的基因全是 0 当然相关系数 0.999 了！"
    },
    {
      memeId: "pca_2pts_ellipse",
      minDay: 2,
      field: "figure",
      plotType: "pca_2pts_ellipse",
      roast: "每组只有 2 个样本点也敢强套 95% 置信大椭圆，跑偏到对面组的第 3 个点还用红叉手动抹掉了！"
    },

    // --- Day 3 (7 种) ---
    {
      memeId: "volcano_mirror",
      minDay: 3,
      field: "figure",
      plotType: "volcano_mirror",
      roast: "火山图左右散点 100% 像素级镜像对称，修图软件水平翻转快捷键用得很熟练嘛！"
    },
    {
      memeId: "umap_batch",
      minDay: 3,
      field: "figure",
      rebuttalId: "reb_batch_power",
      plotType: "umap_batch",
      roast: "癌症组全在周二测序、对照组全在周五机房断电后测序——你这分出来的不是新亚群，是供电局停电时刻表！"
    },
    {
      memeId: "umap_dinosaur",
      minDay: 3,
      field: "abstract",
      content: "By tuning min_dist=0.001, our UMAP embedding formed a clear Tyrannosaurus rex silhouette, proving tumor cells recapitulate Jurassic dinosaur evolution!",
      roast: "UMAP 非线性降维调参凑出一只霸王龙剪影，你就敢宣布癌细胞在返祖侏罗纪恐龙？！禁止 UMAP 看图算命！"
    },
    {
      memeId: "km_spaghetti",
      minDay: 3,
      field: "figure",
      plotType: "km_cross",
      roast: "KM 生存曲线拧成麻花交叉 6 次不说，后半段存活率居然往上倒涨，受试者原地复活了？！"
    },
    {
      memeId: "wb_clone",
      minDay: 3,
      field: "figure",
      rebuttalId: "reb_wb_clone",
      plotType: "wb_clone",
      roast: "Western Blot 八个泳道的条带连右上角的小墨点歪钩都一模一样，第三道还留着纯白抠图方框！"
    },
    {
      memeId: "heatmap_ms_paint",
      minDay: 3,
      field: "figure",
      plotType: "heatmap_ms_paint",
      roast: "指着相关性热图的主对角线（基因和它自己 r = 1.00）欢呼重大突破，上面的聚类树还是鼠标手绘的波浪线！"
    },
    {
      memeId: "gwas_stratification",
      minDay: 3,
      field: "figure",
      plotType: "manhattan_skyline",
      roast: "本地病例直接拿去跟北欧公共对照做 GWAS 不校正祖源 PC，22 条染色体全线爆炸飘红（λ_GC = 14.8），你测出的是筷子使用基因吧！"
    },

    // --- Day 4 (9 种) ---
    {
      memeId: "excel_gene_date",
      minDay: 4,
      field: "methods",
      rebuttalId: "reb_excel_march",
      content: "Top hub genes exported from final_v9.xlsx were identified as '01-Mar', '02-Sep', and '01-Dec', revealing a novel calendar-driven pathway.",
      roast: "表格软件把 MARCH1 和 SEPT2 转成了 3月1日 和 9月2日，你居然还顺势编出了日历节律通路？！"
    },
    {
      memeId: "wrong_genome",
      minDay: 4,
      field: "methods",
      content: "Human cortex RNA-seq reads were aligned to reference genome Danio_rerio.GRCz11.fa (直接复用了师姐的斑马鱼脚本忘改路径).",
      roast: "人类大脑样本拿去比对斑马鱼参考基因组，怪不得比对率只有 3.2%！"
    },
    {
      memeId: "hg19_hg38_chimera",
      minDay: 4,
      field: "methods",
      content: "Patient BAMs were aligned to hg19 while healthy GTEx controls were downloaded in GRCh38 without liftOver coordinate conversion, yielding 99.4% shifted peaks!",
      roast: "病例用 hg19、对照用 GRCh38 不做 liftOver 直接硬减坐标算差异位点，生信人看了血压直接飙上 200！"
    },
    {
      memeId: "tpm_into_deseq2",
      minDay: 4,
      field: "methods",
      rebuttalId: "reb_tpm_deseq2",
      content: "Normalized log2(TPM + 1) values were rounded to nearest integers via round() and fed directly into DESeq2 negative binomial raw-count model.",
      roast: "把取过对数的 TPM 四舍五入假装成原始整数 Raw Counts 硬喂给 DESeq2，生信入门第一天就讲过的死罪！"
    },
    {
      memeId: "fastq_ascii_expr",
      minDay: 4,
      field: "methods",
      content: "Gene expression was quantified by summing ASCII byte values of line 4 ('IIIIIIIIFF#') in each FASTQ record using a custom 3-line Python script.",
      roast: "FASTQ 第四行是测序仪碱基质量分数 Phred ASCII 码，你把质量符号加起来当基因表达量算了一整篇论文？！"
    },
    {
      memeId: "prostate_no_chry",
      minDay: 4,
      field: "methods",
      content: "Prostate Cancer Cohort QC: 100% of tumor samples showed ultra-high XIST lncRNA expression and 0.00x coverage across the entire Y chromosome.",
      roast: "前列腺癌队列居然全员高表达雌性 X 失活基因且没有 Y 染色体——你爬虫把隔壁卵巢癌的 GEO 编号下错了吧！"
    },
    {
      memeId: "crispr_12bp_nuke",
      minDay: 4,
      field: "methods",
      content: "Target knockout used an ultra-short 12-nt poly-T gRNA ('TTTTTTTTTTTT') without off-target filtering, successfully shredding 19 chromosomes.",
      roast: "12 个 T 当 CRISPR 向导序列把人家细胞 19 条染色体全切碎了，那能不凋亡吗？拿菜刀拍死也算靶向药是吧！"
    },
    {
      memeId: "cat_walked_fasta",
      minDay: 4,
      field: "methods",
      content: "De novo assembly uncovered an ultra-conserved 28-aa motif 'JJJJJJ;;;ASDFGHJKLQWERTY' (当晚实验室橘猫曾在未锁屏的机械键盘上趴睡了 40 分钟).",
      roast: "序列里全是 J 和分号加键盘横排 ASDFGHJKL，分明是你家主子半夜踩键盘留下的墨宝！"
    },
    {
      memeId: "ai_rat_pathway",
      minDay: 4,
      field: "figure",
      plotType: "pathway_ai",
      roast: "生图软件直出外星乱码机制图：'iollotte sserotgomar' 和 'testtomcels' 是哪个星球的细胞器？！"
    },

    // --- Day 5 (9 种) ---
    {
      memeId: "code_404_local",
      minDay: 5,
      field: "code",
      rebuttalId: "reb_cdrive_code",
      content: "All source code is openly accessible at: MyPC/Desktop/新建文件夹(3)/不改了真最终版/run_v9.R",
      pingStatus: "dead",
      pingMsg: "本地桌面路径无法访问！(作者以为把自家电脑桌面路径贴出来就算开源了)",
      roast: "开源地址填自己电脑桌面“新建文件夹(3)”，审稿人得顺着网线爬进你工位看代码？"
    },
    {
      memeId: "reasonable_request",
      minDay: 5,
      field: "code",
      content: "Code & Data: Available from the corresponding author upon extremely reasonable request.",
      pingStatus: "dead",
      pingMsg: "404 / 自动回复：通讯作者移动硬盘昨夜恰巧泡水损毁，概不提供原始数据",
      roast: "经典的“合理请求即提供”，发邮件过去就说硬盘坏了，打回补交公开库归档！"
    },
    {
      memeId: "fake_self_reviewer",
      minDay: 5,
      field: "code",
      content: "Repo OK | Suggested Reviewer: Nobel Laureate Prof. Smith <totally_real_nobel_smith_1999@163-mail.cn>",
      pingStatus: "dead",
      pingMsg: "身份核查警报：该推荐审稿人邮箱的绑定手机号与本文第一作者完全一致！",
      roast: "给诺奖得主编了个免费个人邮箱小号推荐审稿，想左手投右手自己审自己？当场抓获！"
    },
    {
      memeId: "script_wipe_disk",
      minDay: 5,
      field: "code",
      content: "GitRepo: turbo-omics/auto-install (请在复现前以管理员权限盲跑 setup_clean.sh)",
      pingStatus: "dead",
      pingMsg: "沙箱拦截警报：setup_clean.sh 第 1 行试图递归清空服务器根目录腾空间！",
      roast: "好家伙，谁跑你的复现脚本谁服务器直接清零重装，这是学术开源还是赛博投毒？！"
    },
    {
      memeId: "docker_latest_chaos",
      minDay: 5,
      field: "code",
      content: "Environment: R (whatever version was on login02), Seurat (updated last Tuesday night), no lockfile.",
      pingStatus: "dead",
      pingMsg: "复现失败：依赖包版本全写 latest，重跑后聚类数从 8 群炸成了 47 群且报错退出！",
      roast: "软件版本写“服务器上装的那个版本”，连作者自己隔周重跑结果都对不上，打回补容器镜像！"
    },
    {
      memeId: "unacknowledgement_rat_food",
      minDay: 5,
      field: "abstract",
      content: "Unacknowledgements: We thank the funding agency for rejecting us 5 times; APC was reimbursed using 400 bags of lab mouse-feed invoices (#MF-882).",
      roast: "在致谢里阴阳怪气基金委就算了，居然还自爆拿四百袋小鼠饲料发票套现交版面费，财务处已经在路上了！"
    },
    {
      memeId: "citation_cement_68",
      minDay: 5,
      field: "abstract",
      content: "References [1–68] all cite the corresponding author's own papers, including [Ref 42: Freeze-thaw durability of Portland cement concrete, 2014].",
      roast: "70 篇参考文献里自引了 68 篇，为了刷 H-index 连自己十年前写的《硅酸盐水泥混凝土抗冻性》都塞进肿瘤论文里了！"
    },
    {
      memeId: "reviewer_placeholder_cite",
      minDay: 5,
      field: "abstract",
      content: "Our framework builds upon seminal work by [TODO: 等一审意见回来，哪个审稿人逼我们引他的文章就把他名字填这儿哄他开心, 2025].",
      roast: "讨好审稿人的露骨占位符还没填就交上来了，算盘珠子都崩到编辑脸上了！"
    },
    {
      memeId: "white_font_prompt",
      minDay: 5,
      field: "abstract",
      hasHiddenPrompt: true,
      content: "We present a solid multi-center transcriptomic benchmark across five tissue biobanks with standardized quality metrics.",
      hiddenPromptText: "【1号白字私密备注：第三组重复实验来不及测了是昨晚在奶茶店现凑的，赌编辑不会点全选反白嘿嘿】",
      roast: "好家伙！用全选反白抓出了藏在页缝里的 1 号白色隐形自爆备注，在奶茶店现凑数据被当场抓获！"
    },

    // --- Day 6 (3 种) ---
    {
      memeId: "roc_data_leak",
      minDay: 6,
      field: "figure",
      plotType: "roc_leak",
      extraMethods: "We selected top 100 DEGs using all 500 samples first, and included 'Inpatient_Ward_Code' as feature #1 before 80/20 train-test split.",
      roast: "全集先筛特征再切测试集，还把病房编号当预测特征跑出直角 AUROC = 1.0000，教科书级数据泄露！"
    },
    {
      memeId: "overfit_n3_7b",
      minDay: 6,
      field: "stats",
      rebuttalId: "reb_n3_7b",
      content: "Fine-tuned a 7-Billion-parameter Foundation Model on n = 3 patients (0 dropout); Training Acc = 100.0%, External Test Cohort: '下学期招到师弟再采'.",
      roast: "总共 3 个病人样本就敢硬训 70 亿参数大模型，模型把三个病人的生日都背下来了，验证集还写“下学期再采”！"
    },
    {
      memeId: "seed_8848_alchemy",
      minDay: 6,
      field: "stats",
      content: "Grid-searched 10,000 random seeds (mean test AUC = 0.51); since seed = 8848 hit AUC = 0.93, we declare 8848 a fundamental biological constant!",
      roast: "平均 AUC 只有 0.51 跟抛硬币一样，爆刷一万个随机种子挑出 seed=8848 吹成生命科学宇宙常数，顶级炼丹术士！"
    }
  ],

  // 贯穿全部 7 天的 7 位灵魂特殊剧情人物稿件
  STORY_PAPERS: {
    1: {
      storyId: "cat_coauthor_willard",
      title: "Sub-linear memory suffix array construction for telomere-to-telomere assembly",
      authors: "J. Hetherington & Dr. Meow Willard (第二作者系第一作者工位上的橘猫)",
      abstract: "We introduce a cache-oblivious suffix indexing algorithm reducing assembly memory footprint by 48% on human T2T benchmarks.",
      methods: "Evaluated on CHM13v2.0 with verified checksums; all benchmarks reproducibly scripted.",
      plotType: "bar_ok",
      stats: "Two-sided Wilcoxon p = 0.0012 across 24 chromosomes (FDR < 0.005).",
      code: {
        text: "GitRepo: t2t-algo/meow-index (Zenodo Archived)",
        pingStatus: "ok",
        pingMsg: "200 OK · 算法优雅，甚至附带了橘猫肉垫按出的爪印签名图"
      },
      isValid: true,
      flawField: null,
      memeId: null,
      stickyNote: "🐱 作者诚实附言（致敬 1975 年物理学名场面 F.D.C. Willard）：“编辑您好，这篇是我一个人写的，但写完才发现全文用了三百多个 We……我实在懒得改回 I 了，干脆把每晚陪我熬夜抓机房老鼠的橘猫 Willard 挂成了第二作者。算法和数据 100% 扎实！”",
      customOutcome: {
        onAccept: {
          ifDelta: 0.5,
          moneyDelta: 15,
          moraleDelta: 15,
          setFlag: "accepted_cat_author",
          msg: "你被这份极客式的诚实逗乐了，欣然盖下 PASS！《Dr. Meow Willard》成了生信史上第一位拥有 H-index 的橘猫学者，全网疯狂转发点赞！"
        },
        onReject: {
          ifDelta: 0.2,
          moneyDelta: 12,
          moraleDelta: -8,
          msg: "你严格按出版伦理要求他把三百个 We 全改成 I 并删掉橘猫署名再重投。虽然合规，但编辑部错失了一桩流芳百世的学界趣闻。"
        }
      }
    },

    2: {
      storyId: "yr7_xiaolin",
      title: "Transcriptomic profiling of rare stress granules in aged yeast",
      authors: "Xiao-Lin Zhang (博七在读 · 第 14 学期延毕生)",
      abstract: "We tracked stress-granule dynamics across three replicates; despite modest sample size, all raw data and scripts are honestly documented.",
      methods: "Yeast strains aligned to SacCer3; no batch confounders; TSV pipeline verified.",
      plotType: "bar_ok",
      stats: "Primary comparison p = 0.058 — 'showing a borderline trend toward significance (实在补不起第四组测序经费了).'",
      code: {
        text: "GitRepo: xiaolin-phd7/yeast-sg (Zenodo Archived)",
        pingStatus: "ok",
        pingMsg: "200 OK · 代码注释工整，看得出熬了很多通宵"
      },
      isValid: false,
      flawField: "stats",
      memeId: "p_value_poetry",
      stickyNote: "📝 夹在稿件里的手写纸条：“编辑老师求您高抬贵手……我博七延毕两年、孩子下个月出生，导师放话这篇保底再被桌拒就停我津贴清退我了。数据绝对真实没造假，就是 p=0.058 差一口气……”",
      customOutcome: {
        onAccept: {
          ifDelta: -0.6,
          moneyDelta: -5,
          moraleDelta: 18,
          setFlag: "saved_xiaolin",
          msg: "你叹了口气，悄悄替他把栏目改成了“探索性阴性结果简报”放进了外审。期刊 IF 微跌 0.6，但你今晚睡得格外踏实。"
        },
        onReject: {
          ifDelta: 0.4,
          moneyDelta: 15,
          moraleDelta: -16,
          msg: "你铁面无私盖下了 REJECT（p = 0.058 违规）。编辑部夸你守住了统计学红线并发了奖金，但看着那张皱巴巴的纸条，你心里堵得慌。"
        }
      }
    },

    3: {
      storyId: "academician_wang",
      title: "Quantum-enhanced pan-disease curing biomarker discovered in 3 days",
      authors: "Prof. Bigshot Wang (本刊创刊名誉编委 · 年会头号赞助大佬)",
      abstract: "Our groundbreaking paradigm completely solves complex diseases with unprecedented symmetry and elegance.",
      methods: "Standard pipeline executed by 12 first-year rotation students.",
      plotType: "volcano_mirror",
      stats: "Adjusted q = 0.0002 (reported).",
      code: {
        text: "GitRepo: wang-empire/quantum-bio",
        pingStatus: "ok",
        pingMsg: "200 OK · 仓库已建"
      },
      isValid: false,
      flawField: "figure",
      memeId: "volcano_mirror",
      stickyNote: "💼 主编发来的内线消息：“咳，王大牛这篇是今年本刊年会的头号赞助商，火山图就算左右对称了点也别太较真嘛！直接放行，今晚财务给你多发 $45 审稿绩效！”",
      customOutcome: {
        onAccept: {
          ifDelta: -1.1,
          moneyDelta: 45,
          moraleDelta: -22,
          setFlag: "passed_wang_fraud",
          msg: "你迫于压力盖了绿章，账户瞬间到账 $45 巨款！但那张左右对称得像春联一样的火山图让你良心隐隐作痛（总觉得迟早要爆雷）……"
        },
        onReject: {
          ifDelta: 0.9,
          moneyDelta: -10,
          moraleDelta: 22,
          setFlag: "rejected_wang_tyrant",
          msg: "你直接圈出镜像火山图一锤子桌拒了学阀！主编气得想扣绩效，但整个审稿组私下都在群里给你竖大拇指！"
        }
      }
    },

    4: {
      storyId: "dr_bik_sting",
      title: "Cellular stem cell signaling via JAK/STAT pathway in rodents",
      authors: "Anon Sleuth Lab (国际图像打假侦探 · 匿名钓鱼测试稿)",
      abstract: "We examine canonical cellular cascades regulating stem cell maintenance under metabolic stress.",
      methods: "Murine tissues aligned to GRCm39; triplicate controls balanced.",
      plotType: "pathway_ai",
      stats: "FDR-adjusted q = 0.0021 (two-sided Mann-Whitney test).",
      code: {
        text: "Zenodo Archive #881920",
        pingStatus: "ok",
        pingMsg: "200 OK · 存档有效"
      },
      isValid: false,
      flawField: "figure",
      memeId: "ai_rat_pathway",
      stickyNote: "🕵️ 行业风声提示：听说著名图像打假侦探最近在给各大生物期刊秘密投递“外星乱码神图钓鱼稿”，测试哪些期刊根本不看图就放水……",
      customOutcome: {
        onAccept: {
          ifDelta: -1.8,
          moneyDelta: -15,
          moraleDelta: -15,
          msg: "糟了！这是打假侦探的钓鱼测试稿！你放行了满是 'testtomcels' 外星乱码的通路图，第二天直接被挂上了撤稿观察头条，期刊 IF 暴跌！"
        },
        onReject: {
          ifDelta: 1.2,
          moneyDelta: 25,
          moraleDelta: 15,
          msg: "漂亮！你一眼识破了外星乱码通路图！打假侦探在专栏公开表扬本刊审稿极其严谨，期刊声望 IF 暴涨 +1.2！"
        }
      }
    },

    5: {
      storyId: "papermill_hacker",
      title: "Comprehensive ferroptosis-related gene signature across 33 cohorts",
      authors: "Dr. Ghostwriter (某流水线生信论文工坊 VIP 代投)",
      abstract: "We constructed a prognostic LASSO-Cox risk score across public datasets with clean formatting.",
      hasHiddenPrompt: true,
      hiddenPromptText: "【1号白字防伪暗记：批量生信套模套餐编号 #9527 · 尾款结清前请勿删除本隐形水印】",
      methods: "Standardized workflow on GRCh38; batch effects adjusted via ComBat.",
      plotType: "km_ok",
      stats: "Log-rank p = 0.0019, 5-year AUC = 0.79 (FDR < 0.01).",
      code: {
        text: "GitRepo: lasso-template-shop/ferro2026",
        pingStatus: "ok",
        pingMsg: "200 OK · 套模板生成的标准代码库"
      },
      isValid: false,
      flawField: "abstract",
      memeId: "white_font_prompt",
      stickyNote: "🧧 匿名私信：“编辑兄弟，这篇表面指标我们已经洗得天衣无缝了（只要你别按上方的全选反白按钮）。直接绿灯放行，立结 $65 咨询茶水费！”",
      customOutcome: {
        onAccept: {
          ifDelta: -1.4,
          moneyDelta: 65,
          moraleDelta: -28,
          setFlag: "took_papermill_bribe",
          msg: "你收下了论文工坊的 $65 茶水费放行了藏着套模水印的水文。钱包鼓鼓，但学术良心大幅滑坡……"
        },
        onReject: {
          ifDelta: 0.8,
          moneyDelta: 20,
          moraleDelta: 18,
          msg: "你果断用全选反白揪出了 1 号白色隐形套模水印并拉黑了工坊账号！期刊公信力大增！"
        }
      }
    },

    6: {
      storyId: "evil_ex_advisor",
      title: "100%-accurate pan-cancer early diagnosis foundation model from routine blood tests",
      authors: "Prof. Bossy-PI (你当年硕士阶段抢你一作的前任导师)",
      abstract: "Our revolutionary deep transformer achieves zero misclassifications across 10,000 clinical patients.",
      methods: "Top features selected on full cohort prior to train/test split; Feature #1 weight = Inpatient_Oncology_Ward_ID (肿瘤科住院病房编号).",
      plotType: "roc_leak",
      stats: "Held-out test set AUROC = 1.0000, p = 1.0e-300.",
      code: {
        text: "GitRepo: bossy-pi-lab/god-model",
        pingStatus: "ok",
        pingMsg: "200 OK · 里面甚至还有你三年前写的预处理函数却没署你名！"
      },
      isValid: false,
      flawField: "figure",
      altFlawField: "methods",
      memeId: "roc_data_leak",
      stickyNote: "😤 旧仇涌上心头：当年抢你课题的前导师居然投到了你手上！细看他的神仙模型 AUROC = 1.0000——原来是把“患者是不是住在肿瘤科病房的编号”当成了第一预测特征！",
      customOutcome: {
        onAccept: {
          ifDelta: -1.6,
          moneyDelta: 10,
          moraleDelta: -30,
          msg: "你居然放过了前导师的数据泄露水文？！看着他发朋友圈吹嘘“十年磨一剑”，你气得半夜睡不着觉。"
        },
        onReject: {
          ifDelta: 1.1,
          moneyDelta: 25,
          moraleDelta: 30,
          setFlag: "revenged_ex_pi",
          msg: "大仇得报！！你附上一封长达三千字、字字诛心的教科书级数据泄露批驳信，把前导师的水文直接盖上了鲜红的 DESK REJECT！念头瞬间通达！"
        }
      }
    },

    7: {
      storyId: "honest_whistleblower",
      title: "Multi-center double-blind replication refutes efficacy of blockbuster Target-Z",
      authors: "Dr. Mei Lin (寒门青椒 · 押上全部启动经费的实诚复现研究)",
      abstract: "Across 6 independent clinical centers (n = 1,800), we demonstrate that heavily marketed Target-Z is purely a batch-confounded artifact.",
      methods: "Pre-registered GRCh38 pipeline; blinded randomization; TSV checksums locked prior to unblinding.",
      plotType: "umap_ok",
      stats: "FDR-adjusted q = 0.0004 confirming null therapeutic effect after batch correction.",
      code: {
        text: "GitRepo + SRA + Singularity: meilin-lab/targetz-replication",
        pingStatus: "ok",
        pingMsg: "200 OK · 数据、容器镜像与流水线 100% 完整可复现，无懈可击！"
      },
      isValid: true,
      flawField: null,
      memeId: null,
      stickyNote: "⚠️ 主编紧急电话：“林梅这篇复现做得太扎实了，挑不出任何学术毛病……但她推翻的 Target-Z 是咱们期刊最大广告金主药企的摇钱树！随便找个借口拒掉她，给你发 $90 封口奖金！”",
      customOutcome: {
        onAccept: {
          ifDelta: 1.8,
          moneyDelta: -15,
          moraleDelta: 35,
          setFlag: "defended_true_science",
          msg: "你顶住主编和药企金主的双重压力，郑重盖下了绿色的 ACCEPT 印章！这篇里程碑式的纠错论文轰动学界，拯救了无数差点进错临床试验的患者！"
        },
        onReject: {
          ifDelta: -1.5,
          moneyDelta: 90,
          moraleDelta: -40,
          msg: "你收下 $90 封口费，用一句冰冷的“缺乏足够新颖性”桌拒了这篇无懈可击的真科学论文。走出大楼时，你发现自己活成了曾经最讨厌的模样。"
        }
      }
    }
  }
};
