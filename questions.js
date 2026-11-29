// TOEIC Part 5 语法闯关题库（10 大核心语法点 × 20 题 = 200 题）
window.TOEIC_STAGES = [
  {
    id: 'pos',
    num: 1,
    shortName: '词性辨析',
    title: '词性辨析 (Parts of Speech)',
    desc: '观察空格前后的冠词、形容词、动词或介词，精准判断名词、动词、形容词、副词位置。',
    questions: [
      {
        id: 'pos-1',
        q: 'The marketing team presented a _______ proposal for the upcoming product launch.',
        options: ['persuade', 'persuasive', 'persuasively', 'persuasion'],
        answer: 1,
        exp: '冠词 a 与名词 proposal 之间需填入形容词作定语；persuasive 意为“有说服力的”。',
        trans: '市场团队为即将到来的产品发布会提交了一份颇具说服力的提案。'
      },
      {
        id: 'pos-2',
        q: 'All warehouse employees must inspect the equipment _______ before operating heavy machinery.',
        options: ['careful', 'care', 'carefully', 'caring'],
        answer: 2,
        exp: '动词短语 inspect the equipment 结构完整，需用副词 carefully 修饰动词 inspect。',
        trans: '所有仓库员工在操作重型机械前都必须仔细检查设备。'
      },
      {
        id: 'pos-3',
        q: 'The sudden _______ of the regional director surprised everyone at the headquarters.',
        options: ['resign', 'resigned', 'resignation', 'resigns'],
        answer: 2,
        exp: 'The + 形容词 sudden + _______ + of 结构中必须填入名词 resignation（辞职）。',
        trans: '区域总监的突然辞职令总部所有人大吃一惊。'
      },
      {
        id: 'pos-4',
        q: 'Ms. Tanaka was _______ responsible for negotiating the merger with Apex Logistics.',
        options: ['sole', 'solely', 'soleness', 'solitary'],
        answer: 1,
        exp: '修饰形容词 responsible 需使用副词 solely（独自地、全权地）。',
        trans: '田中女士全权负责与 Apex 物流公司的并购谈判。'
      },
      {
        id: 'pos-5',
        q: 'To maintain customer _______, Oriole Retail offers a 30-day full refund policy.',
        options: ['satisfy', 'satisfied', 'satisfactory', 'satisfaction'],
        answer: 3,
        exp: '及物动词 maintain 后接名词短语作宾语；customer satisfaction 为高频搭配“客户满意度”。',
        trans: '为了保持客户满意度，Oriole 零售提供 30 天全额退款政策。'
      },
      {
        id: 'pos-6',
        q: 'The new accounting software processes quarterly tax filings much more _______ than the previous system.',
        options: ['efficient', 'efficiently', 'efficiency', 'efficiencies'],
        answer: 1,
        exp: '修饰实义动词 processes 需使用副词比较级 more efficiently（更高效地）。',
        trans: '新会计软件处理季度税务申报的效率比旧系统高得多。'
      },
      {
        id: 'pos-7',
        q: 'Applicants for the senior consultant position must demonstrate strong _______ skills.',
        options: ['analyze', 'analytical', 'analytically', 'analyst'],
        answer: 1,
        exp: '修饰名词 skills 需用形容词 analytical；analytical skills 意为“分析能力”。',
        trans: '高级顾问职位的申请人必须具备出色的分析能力。'
      },
      {
        id: 'pos-8',
        q: 'Please review the attached contract _______ and return a signed copy by Friday.',
        options: ['thorough', 'thoroughness', 'thoroughly', 'more thorough'],
        answer: 2,
        exp: '修饰动词 review 需使用副词 thoroughly（彻底地、仔细地）。',
        trans: '请仔细审阅随附的合同，并在周五前寄回签字副本。'
      },
      {
        id: 'pos-9',
        q: 'Access to the research laboratory is strictly _______ to authorized personnel.',
        options: ['limit', 'limits', 'limited', 'limitation'],
        answer: 2,
        exp: 'be limited to 为托业高频固定搭配，意为“仅限于……”。',
        trans: '研究实验室仅严格限于授权人员进入。'
      },
      {
        id: 'pos-10',
        q: 'Following the renovation, the hotel experienced a significant _______ in weekend bookings.',
        options: ['grow', 'growing', 'grown', 'growth'],
        answer: 3,
        exp: '冠词 a + 形容词 significant 后需接名词 growth（增长）。',
        trans: '翻新工程结束后，该酒店的周末预订量出现了显著增长。'
      },
      {
        id: 'pos-11',
        q: 'The safety manual provides clear _______ on how to evacuate the building during an emergency.',
        options: ['instruct', 'instructive', 'instructions', 'instructed'],
        answer: 2,
        exp: '形容词 clear 后缺名词作 provides 的宾语；instructions 意为“说明、指示”。',
        trans: '安全手册就紧急情况下如何疏散出大楼提供了清晰说明。'
      },
      {
        id: 'pos-12',
        q: 'Because the flight was _______ delayed, the airline offered meal vouchers to all passengers.',
        options: ['unexpected', 'unexpectedly', 'unexpectedness', 'unexpecting'],
        answer: 1,
        exp: 'be 动词与过去分词 delayed 之间需用副词 unexpectedly（出乎意料地）修饰。',
        trans: '由于航班意外延误，航空公司向所有乘客提供了餐券。'
      },
      {
        id: 'pos-13',
        q: 'All laboratory technicians must wear _______ eyewear when handling chemical solutions.',
        options: ['protect', 'protection', 'protective', 'protectively'],
        answer: 2,
        exp: '修饰不可数名词 eyewear 需用形容词 protective（防护的）；protective eyewear 意为“护目镜”。',
        trans: '所有实验室技术人员在处理化学溶液时必须佩戴护目镜。'
      },
      {
        id: 'pos-14',
        q: 'Mr. Lindqvist _______ accepted the invitation to speak at the international trade forum.',
        options: ['glad', 'gladly', 'gladness', 'gladden'],
        answer: 1,
        exp: '主语与谓语动词 accepted 之间需填入副词 gladly（欣然地）修饰动词。',
        trans: 'Lindqvist 先生欣然接受了在国际贸易论坛上发表演讲的邀请。'
      },
      {
        id: 'pos-15',
        q: 'Proof of _______ is required before visitors can enter the corporate tower.',
        options: ['identify', 'identifiable', 'identification', 'identified'],
        answer: 2,
        exp: '介词 of 后需接名词；proof of identification 意为“身份证明”。',
        trans: '访客进入企业大厦前必须出示身份证明。'
      },
      {
        id: 'pos-16',
        q: 'The newly hired receptionist handles customer inquiries very _______ even during busy hours.',
        options: ['polite', 'politely', 'politeness', 'politer'],
        answer: 1,
        exp: 'very 后接副词 politely 修饰前文的谓语动词短语 handles customer inquiries。',
        trans: '新聘的前台接待员即使在繁忙时段也能非常礼貌地处理客户咨询。'
      },
      {
        id: 'pos-17',
        q: 'Veritas Pharma has invested heavily in the _______ of eco-friendly packaging materials.',
        options: ['develop', 'developed', 'development', 'developing'],
        answer: 2,
        exp: 'the + _______ + of 结构中必须填名词 development（研发、开发）。',
        trans: 'Veritas 制药投入巨资研发环保包装材料。'
      },
      {
        id: 'pos-18',
        q: 'Our technical support representatives remain _______ 24 hours a day to assist enterprise clients.',
        options: ['availability', 'availably', 'available', 'avail'],
        answer: 2,
        exp: '系动词 remain 后需接形容词 available（随时待命的、可用的）作表语。',
        trans: '我们的技术支持代表全天 24 小时待命协助企业客户。'
      },
      {
        id: 'pos-19',
        q: 'Sales of cold beverages rose _______ during the unusually hot summer months.',
        options: ['sharp', 'sharply', 'sharpness', 'sharpen'],
        answer: 1,
        exp: '不及物动词 rose（上升）后需接副词 sharply（急剧地、大幅地）修饰上涨程度。',
        trans: '在异常炎热的夏季几个月里，冷饮销量大幅上升。'
      },
      {
        id: 'pos-20',
        q: 'Any _______ to the master project schedule must be approved by the operations director.',
        options: ['modify', 'modified', 'modifications', 'modifying'],
        answer: 2,
        exp: '限定词 Any 后接名词作主语；modifications to... 意为“对……的修改”。',
        trans: '对项目总进度表的任何修改都必须获得运营总监批准。'
      }
    ]
  },
  {
    id: 'tense',
    num: 2,
    shortName: '动词时态',
    title: '动词时态 (Verb Tenses)',
    desc: '紧扣时间状语标志词（since / by the time / for / next）与“主将从现”原则锁定正确时态。',
    questions: [
      {
        id: 'tense-1',
        q: 'Since joining Vance Electronics three years ago, Mr. Park _______ four major client accounts.',
        options: ['manages', 'has managed', 'will manage', 'was managing'],
        answer: 1,
        exp: 'Since + 过去时间点是现在完成时（has/have + 过去分词）的标志。',
        trans: '自三年前加入 Vance 电子以来，朴先生已管理了四个重要客户账户。'
      },
      {
        id: 'tense-2',
        q: 'By the time the chief engineer arrived at the plant, the technicians _______ the faulty valve.',
        options: ['replace', 'have replaced', 'had already replaced', 'will have replaced'],
        answer: 2,
        exp: 'By the time + 一般过去时（arrived），主句表示“过去的过去”，需用过去完成时 had replaced。',
        trans: '总工程师抵达工厂时，技术人员已经更换了故障阀门。'
      },
      {
        id: 'tense-3',
        q: 'By the end of next quarter, Belmont Corp. _______ its operations into three additional European markets.',
        options: ['expanded', 'expands', 'will have expanded', 'was expanding'],
        answer: 2,
        exp: 'By + 将来时间（the end of next quarter）搭配将来完成时 will have + 过去分词。',
        trans: '到下季度末，Belmont 公司将把业务拓展至另外三个欧洲市场。'
      },
      {
        id: 'tense-4',
        q: 'While Ms. Alvarez _______ the client presentation in Seoul, her team finalized the budget report.',
        options: ['delivers', 'was delivering', 'has delivered', 'will deliver'],
        answer: 1,
        exp: '主句 finalized 为过去时，While 引导过去正在进行的背景动作，用过去进行时 was delivering。',
        trans: '当 Alvarez 女士在首尔做客户演示时，她的团队完成了预算报告终稿。'
      },
      {
        id: 'tense-5',
        q: 'Complimentary shuttle buses _______ between the convention center and downtown hotels every 20 minutes.',
        options: ['run', 'ran', 'running', 'has run'],
        answer: 0,
        exp: 'every 20 minutes 表示常规班次时刻表，复数主语 buses 用一般现在时 run。',
        trans: '免费班车每 20 分钟在会展中心和市中心酒店之间往返一班。'
      },
      {
        id: 'tense-6',
        q: 'Kestrel Airlines _______ direct flights to Vancouver for over a decade.',
        options: ['offers', 'offered', 'has been offering', 'will be offered'],
        answer: 2,
        exp: 'for over a decade（十余年来）强调从过去持续至今且仍在进行，用现在完成进行时 has been offering。',
        trans: 'Kestrel 航空提供飞往温哥华的直飞航班已有十多年了。'
      },
      {
        id: 'tense-7',
        q: 'Please do not unplug the conference room projector until the indicator light _______ green.',
        options: ['turned', 'will turn', 'turns', 'had turned'],
        answer: 2,
        exp: '主祈从现原则：until 引导的时间状语从句中，用一般现在时 turns 代替将来时。',
        trans: '在指示灯变绿之前，请勿拔下会议室投影仪的电源插头。'
      },
      {
        id: 'tense-8',
        q: 'Last month, the city council _______ a grant to revitalize the historic harbor district.',
        options: ['approves', 'approved', 'has approved', 'will approve'],
        answer: 1,
        exp: '明确过去时间状语 Last month 要求谓语动词用一般过去时 approved。',
        trans: '上个月，市议会批准了一笔拨款以振兴历史海港街区。'
      },
      {
        id: 'tense-9',
        q: 'As soon as the shipment _______ at the distribution warehouse, you will receive a tracking alert.',
        options: ['arrived', 'will arrive', 'arrives', 'had arrived'],
        answer: 2,
        exp: 'As soon as 引导时间状语从句遵循“主将从现”，单数主语 the shipment 搭配 arrives。',
        trans: '货物一抵达配送仓库，您就会收到物流提醒。'
      },
      {
        id: 'tense-10',
        q: 'Ms. Laurent _______ as chief marketing officer before she founded her own agency in 2022.',
        options: ['serves', 'had served', 'has served', 'will serve'],
        answer: 1,
        exp: 'before she founded... 为过去时间参照点，其之前的经历用过去完成时 had served。',
        trans: '在 2022 年创立自己的代理公司之前，Laurent 女士曾担任首席营销官。'
      },
      {
        id: 'tense-11',
        q: 'Our software engineers _______ currently testing the latest security patch on staging servers.',
        options: ['were', 'have', 'are', 'will'],
        answer: 2,
        exp: 'currently（目前）搭配现在分词 testing 构成现在进行时 are testing。',
        trans: '我们的软件工程师目前正在预发布服务器上测试最新的安全补丁。'
      },
      {
        id: 'tense-12',
        q: 'Over the past five years, online grocery orders _______ steadily across suburban areas.',
        options: ['increased', 'have increased', 'will increase', 'increase'],
        answer: 1,
        exp: 'Over the past + 时间段 是现在完成时（have increased）的典型时间标志。',
        trans: '在过去五年中，郊区地区的在线生鲜订单量稳步增长。'
      },
      {
        id: 'tense-13',
        q: 'Next Monday morning, the human resources director _______ an orientation session for new interns.',
        options: ['conducted', 'has conducted', 'will conduct', 'had conducted'],
        answer: 2,
        exp: 'Next Monday morning 表示将来时间，用一般将来时 will conduct。',
        trans: '下周一上午，人力资源总监将为新实习生举办入职培训会。'
      },
      {
        id: 'tense-14',
        q: 'At 3:00 P.M. tomorrow, our legal team _______ with the patent attorneys in Geneva.',
        options: ['met', 'has met', 'will be meeting', 'had met'],
        answer: 2,
        exp: '将来具体时刻 At 3:00 P.M. tomorrow 搭配将来进行时 will be meeting，表示届时正在开会。',
        trans: '明天下午三点，我们的法务团队将正在日内瓦与专利律师会面。'
      },
      {
        id: 'tense-15',
        q: 'Mr. Takahashi _______ in the Osaka branch for six years before transferring to Tokyo.',
        options: ['works', 'has worked', 'had worked', 'will work'],
        answer: 2,
        exp: '调往东京发生在过去，在此之前已工作六年属于“过去的过去”，用过去完成时 had worked。',
        trans: '在调往东京之前，高桥先生曾在大阪分社工作了六年。'
      },
      {
        id: 'tense-16',
        q: 'Once the accounting department _______ your travel receipts, the reimbursement will be deposited.',
        options: ['verifies', 'verified', 'will verify', 'had verified'],
        answer: 0,
        exp: 'Once（一旦）引导时间/条件从句，主句为将来时，从句用一般现在时 verifies。',
        trans: '一旦财务部门核实了您的差旅收据，报销款就会打入账户。'
      },
      {
        id: 'tense-17',
        q: 'So far this year, Crestview Motors _______ three award-winning electric SUV models.',
        options: ['unveiled', 'has unveiled', 'will unveil', 'was unveiling'],
        answer: 1,
        exp: 'So far this year（今年迄今为止）搭配现在完成时 has unveiled。',
        trans: '今年到目前为止，Crestview 汽车已发布了三款获奖电动 SUV 车型。'
      },
      {
        id: 'tense-18',
        q: 'The server outage occurred right when the finance clerk _______ the monthly payroll file.',
        options: ['uploads', 'was uploading', 'has uploaded', 'will upload'],
        answer: 1,
        exp: 'occurred 为过去时，表示停机发生时财务文员“正在上传”工资表，用过去进行时 was uploading。',
        trans: '服务器宕机恰好发生在财务文员正在上传月度工资文件之时。'
      },
      {
        id: 'tense-19',
        q: 'By next June, Dr. Chen _______ at the biomedical institute for exactly twenty years.',
        options: ['teaches', 'taught', 'will have taught', 'is teaching'],
        answer: 2,
        exp: 'By next June + for twenty years 表示到将来某时累计满二十年，用将来完成时 will have taught。',
        trans: '到明年六月，陈博士在该生物医学研究所任教就将整整满二十年。'
      },
      {
        id: 'tense-20',
        q: 'Every Friday afternoon, the project manager _______ a brief status summary to all stakeholders.',
        options: ['sends', 'sent', 'is sending', 'will have sent'],
        answer: 0,
        exp: 'Every Friday afternoon 表示规律性习惯动作，单数主语搭配一般现在时 sends。',
        trans: '每周五下午，项目经理都会向所有利益相关方发送简短的进度汇总。'
      }
    ]
  },
  {
    id: 'voice',
    num: 3,
    shortName: '主动与被动',
    title: '主动与被动语态 (Active & Passive Voice)',
    desc: '看主语是动作发出者还是承受者；及物动词后无宾语常为被动（be + 过去分词），不及物动词无被动。',
    questions: [
      {
        id: 'voice-1',
        q: 'The annual shareholders\' banquet _______ at the Grand Harbor Hotel next Thursday evening.',
        options: ['will be held', 'has held', 'was holding', 'holds'],
        answer: 0,
        exp: '主语 banquet（晚宴）是“被举办”，且时间为 next Thursday，用一般将来时被动 will be held。',
        trans: '年度股东晚宴将于下周四晚在海港大酒店举行。'
      },
      {
        id: 'voice-2',
        q: 'All international shipments _______ thoroughly by customs officers before leaving the port.',
        options: ['inspect', 'are inspected', 'have inspecting', 'were inspect'],
        answer: 1,
        exp: 'by customs officers 明确提示被动语态，陈述常规流程用一般现在时被动 are inspected。',
        trans: '所有国际货运在离港前均由海关人员进行严格检查。'
      },
      {
        id: 'voice-3',
        q: 'The revised employee handbook _______ to all staff members via email yesterday afternoon.',
        options: ['distributed', 'was distributed', 'has distributed', 'will distribute'],
        answer: 1,
        exp: 'yesterday afternoon 为过去时间，且手册“被分发”，用一般过去时被动 was distributed。',
        trans: '修订版员工手册已于昨天下午通过电子邮件分发给全体员工。'
      },
      {
        id: 'voice-4',
        q: 'Visitors _______ to display their temporary badges at all times while inside the facility.',
        options: ['require', 'are required', 'requiring', 'have required'],
        answer: 1,
        exp: 'be required to do sth. 意为“被要求做某事”；空格后无直接名词宾语，故用被动。',
        trans: '访客在园区内须全程佩戴临时通行证。'
      },
      {
        id: 'voice-5',
        q: 'The main lobby _______ right now, so guests should use the east entrance instead.',
        options: ['renovates', 'is renovating', 'is being renovated', 'has renovated'],
        answer: 2,
        exp: 'right now 表示正在进行，且大堂是“正在被翻修”，用现在进行时被动语态 is being renovated。',
        trans: '主大堂目前正在翻修，请宾客改走东门。'
      },
      {
        id: 'voice-6',
        q: 'Several errors in the quarterly financial statement _______ during the internal audit.',
        options: ['discovered', 'were discovered', 'have discovering', 'discover'],
        answer: 1,
        exp: '主语 Several errors（若干错误）是“被发现”，用复数一般过去时被动语态 were discovered。',
        trans: '在内部审计期间发现了季度财务报表中的几处错误。'
      },
      {
        id: 'voice-7',
        q: 'A sudden power surge _______ temporary disruptions across three manufacturing lines last night.',
        options: ['was caused', 'caused', 'is caused', 'has been caused'],
        answer: 1,
        exp: '空格后有直接宾语 temporary disruptions，主语 power surge 是动作发出者，用主动语态 caused。',
        trans: '昨晚突发的电压浪涌导致三条生产线出现暂时中断。'
      },
      {
        id: 'voice-8',
        q: 'All confidential client contracts must _______ in locked fireproof cabinets.',
        options: ['store', 'be stored', 'storing', 'stored'],
        answer: 1,
        exp: '情态动词 must 后接动词原形；合同是“被存放”，故用情态动词被动 must be stored。',
        trans: '所有机密客户合同必须存放在上锁的防火文件柜中。'
      },
      {
        id: 'voice-9',
        q: 'Complimentary light refreshments _______ in the foyer during the 15-minute intermission.',
        options: ['will serve', 'will be served', 'serving', 'have served'],
        answer: 1,
        exp: '茶点 refreshments 是“被提供”，且后无宾语，用将来时被动 will be served。',
        trans: '15 分钟中场休息期间将在门厅提供免费茶点。'
      },
      {
        id: 'voice-10',
        q: 'The train bound for Zurich _______ from Platform 6 in approximately ten minutes.',
        options: ['will be departed', 'departs', 'is departed', 'has been departed'],
        answer: 1,
        exp: 'depart（出发、发车）是不及物动词，绝无被动语态！时刻表可用一般现在时 departs 表示将来。',
        trans: '开往苏黎世的列车将于约十分钟后从 6 号站台发车。'
      },
      {
        id: 'voice-11',
        q: 'Final candidates _______ by phone within five business days of their interview.',
        options: ['notify', 'will be notified', 'notifying', 'have notified'],
        answer: 1,
        exp: '候选人是“被通知”，且后无名词宾语，用被动语态 will be notified。',
        trans: '最终候选人将在面试后五个工作日内接获电话通知。'
      },
      {
        id: 'voice-12',
        q: 'Over 400 industry professionals _______ last week\'s renewable energy summit in Copenhagen.',
        options: ['were attended', 'attended', 'are attended', 'have been attended'],
        answer: 1,
        exp: '主语 professionals 主动“出席”峰会（宾语为 summit），且有 last week，用一般过去时主动 attended。',
        trans: '超过 400 名行业专业人士出席了上周在哥本哈根举行的可再生能源峰会。'
      },
      {
        id: 'voice-13',
        q: 'Because the venue had already _______, the event coordinator selected an alternative hotel.',
        options: ['booked', 'been booked', 'booking', 'be booked'],
        answer: 1,
        exp: '场地 venue 是“已经被预订”，过去完成时被动结构为 had already been booked。',
        trans: '由于该场地已被预订，活动协调员选择了另一家酒店。'
      },
      {
        id: 'voice-14',
        q: 'Two new commuter rail stations _______ along the northern corridor over the past two years.',
        options: ['built', 'have built', 'have been built', 'are building'],
        answer: 2,
        exp: 'over the past two years 提示现在完成时，且车站“被建造”，用 have been built。',
        trans: '在过去两年中，北部走廊沿线已新建了两座通勤火车站。'
      },
      {
        id: 'voice-15',
        q: 'Unexpected technical glitches _______ twice during the live product demonstration.',
        options: ['were happened', 'happened', 'are happened', 'have been happened'],
        answer: 1,
        exp: 'happen（发生）同 occur 一样是不及物动词，没有被动语态，直接用主动过去时 happened。',
        trans: '在现场产品演示过程中出现了两次意外的技术故障。'
      },
      {
        id: 'voice-16',
        q: 'Each handmade watch _______ individually for water resistance before leaving the workshop.',
        options: ['tests', 'is tested', 'testing', 'has testing'],
        answer: 1,
        exp: '每块手表在出厂前“被单独测试”，用单数一般现在时被动语态 is tested。',
        trans: '每块手工腕表在离开工坊前都会单独进行防水性能测试。'
      },
      {
        id: 'voice-17',
        q: 'Ms. Kurosawa _______ to lead the newly established sustainability task force.',
        options: ['has appointed', 'has been appointed', 'appointing', 'appoints'],
        answer: 1,
        exp: 'appoint sb. to do sth. 变被动为 sb. has been appointed to do sth.（被任命做某事）。',
        trans: '黑泽女士已被任命领导新成立的可持续发展工作组。'
      },
      {
        id: 'voice-18',
        q: 'All parking fees can _______ at the automated kiosk near the elevator lobby.',
        options: ['pay', 'be paid', 'paid', 'paying'],
        answer: 1,
        exp: '情态动词 can 后接 be + 过去分词；停车费“被支付”，填 be paid。',
        trans: '所有停车费均可在电梯厅附近的自助缴费机支付。'
      },
      {
        id: 'voice-19',
        q: 'The architectural firm _______ prestigious awards for three consecutive years.',
        options: ['has been won', 'has won', 'is won', 'was winning'],
        answer: 1,
        exp: '主语 firm 主动“赢得”奖项（宾语为 awards），for three consecutive years 搭配现在完成时主动 has won。',
        trans: '这家建筑事务所已连续三年斩获重量级大奖。'
      },
      {
        id: 'voice-20',
        q: 'Damaged merchandise must _______ in its original box to qualify for an exchange.',
        options: ['pack', 'be packed', 'packing', 'have packing'],
        answer: 1,
        exp: '受损商品“被包装”在原包装盒中，must 后接被动原形 be packed。',
        trans: '受损商品必须装在原包装盒内方可申请换货。'
      }
    ]
  },
  {
    id: 'pronoun',
    num: 4,
    shortName: '代词所有格',
    title: '代词与所有格 (Pronouns & Possessives)',
    desc: '后有名词选形容词性物主代词，后无名词选名词性物主代词，主宾同人或强调“亲自”选反身代词。',
    questions: [
      {
        id: 'pronoun-1',
        q: 'Ms. Lin decided to inspect the newly constructed manufacturing facility _______ before signing the lease.',
        options: ['she', 'her', 'hers', 'herself'],
        answer: 3,
        exp: '句子主谓宾完整，填入反身代词 herself 作主语同位语，强调“她亲自”。',
        trans: '林女士决定在签署租约前亲自视察新建成的制造工厂。'
      },
      {
        id: 'pronoun-2',
        q: 'Employees who wish to renew _______ parking permits should visit the security desk before Friday.',
        options: ['they', 'them', 'their', 'theirs'],
        answer: 2,
        exp: '空格后紧跟名词短语 parking permits，需用形容词性物主代词 their 修饰。',
        trans: '希望续办停车证的员工请在周五前前往安保台办理。'
      },
      {
        id: 'pronoun-3',
        q: 'The battery life of the new ProBook model is significantly longer than _______ of its predecessor.',
        options: ['those', 'that', 'them', 'they'],
        answer: 1,
        exp: '比较结构中用 that 指代前文单数/不可数名词 the battery life（复数则用 those）。',
        trans: '新款 ProBook 的电池续航时间明显长于上一代机型。'
      },
      {
        id: 'pronoun-4',
        q: 'Mr. Gomez asked the IT department to help _______ recover the deleted spreadsheet files.',
        options: ['he', 'him', 'his', 'himself'],
        answer: 1,
        exp: 'help 的主语是 the IT department，宾语指代 Mr. Gomez（不同人），用宾格代词 him。',
        trans: 'Gomez 先生请 IT 部门帮他恢复被删除的电子表格文件。'
      },
      {
        id: 'pronoun-5',
        q: 'Our design team submitted our brochure drafts on Monday, whereas the rival agency submitted _______ a day late.',
        options: ['their', 'them', 'theirs', 'themselves'],
        answer: 2,
        exp: '空格后无被修饰名词，需用名词性物主代词 theirs（相当于 their brochure drafts）。',
        trans: '我们的设计团队周一提交了宣传册初稿，而竞争对手晚了一天提交他们的初稿。'
      },
      {
        id: 'pronoun-6',
        q: '_______ of the two candidates interviewed this morning has extensive experience in supply chain management.',
        options: ['Both', 'Each', 'All', 'Several'],
        answer: 1,
        exp: '谓语动词为单数 has，且范围为 the two candidates（两者），故用 Each（每一个）。',
        trans: '今天上午面试的两位候选人在供应链管理方面均拥有丰富经验。'
      },
      {
        id: 'pronoun-7',
        q: 'Before leaving the laboratory, researchers must ensure that _______ workstations are properly sanitized.',
        options: ['their', 'theirs', 'they', 'them'],
        answer: 0,
        exp: '修饰后面的复数名词 workstations，需使用形容词性物主代词 their。',
        trans: '离开实验室前，研究人员必须确保各自的工作台已妥善消毒。'
      },
      {
        id: 'pronoun-8',
        q: 'The chief financial officer praised the auditors and thanked _______ for completing the review ahead of schedule.',
        options: ['they', 'their', 'theirs', 'them'],
        answer: 3,
        exp: '及物动词 thanked 后需接人称代词宾格 them，指代前文的 the auditors。',
        trans: '首席财务官表扬了审计人员，并感谢他们提前完成审查工作。'
      },
      {
        id: 'pronoun-9',
        q: 'To protect confidential data, staff members must never share login credentials with one _______.',
        options: ['other', 'others', 'another', 'the other'],
        answer: 2,
        exp: 'one another 为固定短语，意为“互相、彼此”（同 each other）。',
        trans: '为保护机密数据，员工绝不能互相分享登录凭证。'
      },
      {
        id: 'pronoun-10',
        q: 'Ms. Patel\'s proposal focused on cost reduction, while _______ focused on expanding digital sales channels.',
        options: ['my', 'me', 'mine', 'myself'],
        answer: 2,
        exp: 'while 引导对比从句，空格处作主语指代“我的提案（my proposal）”，用名词性物主代词 mine。',
        trans: 'Patel 女士的提案侧重于削减成本，而我的提案侧重于拓展数字销售渠道。'
      },
      {
        id: 'pronoun-11',
        q: 'New hires can familiarize _______ with company policies by reading the onboarding portal.',
        options: ['they', 'them', 'their', 'themselves'],
        answer: 3,
        exp: 'familiarize oneself with... 意为“使自己熟悉……”，主宾同为 New hires，用反身代词 themselves。',
        trans: '新员工可以通过阅读入职门户网站来熟悉公司政策。'
      },
      {
        id: 'pronoun-12',
        q: 'The warranty terms for commercial printers differ from _______ for home office models.',
        options: ['that', 'those', 'it', 'them'],
        answer: 1,
        exp: '指代前文复数名词 The warranty terms，需用复数指示代词 those。',
        trans: '商用打印机的保修条款与家用办公机型的保修条款有所不同。'
      },
      {
        id: 'pronoun-13',
        q: 'Because Mr. Becker was away on business, _______ assistant attended the budget meeting instead.',
        options: ['he', 'him', 'his', 'himself'],
        answer: 2,
        exp: '修饰单数可数名词 assistant，需填形容词性物主代词 his。',
        trans: '由于 Becker 先生出差在外，他的助理代为出席了预算会议。'
      },
      {
        id: 'pronoun-14',
        q: 'The factory has two loading docks: one is for incoming raw materials, and _______ is for outgoing shipments.',
        options: ['another', 'other', 'the other', 'others'],
        answer: 2,
        exp: '明确总数为两个（two loading docks）时，“一个……另一个……”固定用 one ... the other。',
        trans: '工厂有两个装卸月台：一个用于进厂原材料，另一个用于出厂发货。'
      },
      {
        id: 'pronoun-15',
        q: 'Entrepreneurs who manage _______ finances solo often use cloud-based bookkeeping tools.',
        options: ['they', 'them', 'their', 'theirs'],
        answer: 2,
        exp: '空格后为名词 finances，需用形容词性物主代词 their 修饰；solo 为副词“独立地”。',
        trans: '独立管理财务的创业者通常会使用云端记账工具。'
      },
      {
        id: 'pronoun-16',
        q: 'If you have questions regarding the updated shift schedule, please direct _______ to Ms. Cho.',
        options: ['they', 'them', 'their', 'yours'],
        answer: 1,
        exp: 'direct sth. to sb. 表示“把（问题）提交给某人”，指代前文复数名词 questions 用宾格 them。',
        trans: '如对更新后的排班表有疑问，请向赵女士提出。'
      },
      {
        id: 'pronoun-17',
        q: 'Neither of the two conference rooms has _______ own dedicated video-conferencing camera.',
        options: ['their', 'its', 'it', 'theirs'],
        answer: 1,
        exp: 'Neither of... 作主语视为单数（谓语为 has），搭配单数形容词性物主代词 its（its own... 它自己的）。',
        trans: '这两间会议室都没有配备专属的视频会议摄像头。'
      },
      {
        id: 'pronoun-18',
        q: 'Dr. Mensah completed the entire market feasibility study by _______ in less than two weeks.',
        options: ['he', 'him', 'his', 'himself'],
        answer: 3,
        exp: 'by oneself 为固定搭配，意为“独自地、独立地”，故填 himself。',
        trans: 'Mensah 博士在不到两周内独自完成了整份市场可行性研究报告。'
      },
      {
        id: 'pronoun-19',
        q: 'Some commuters prefer taking the express bus, while _______ choose to ride the subway.',
        options: ['another', 'the other', 'others', 'other'],
        answer: 2,
        exp: 'Some ... others ... 为经典对应句式，意为“一些人……另一些人……”（泛指，后无名词）。',
        trans: '一些通勤者喜欢乘坐快线公交，而另一些人则选择搭乘地铁。'
      },
      {
        id: 'pronoun-20',
        q: 'The restaurant manager assured _______ that the private dining room would be ready by 6:00 P.M.',
        options: ['we', 'us', 'our', 'ours'],
        answer: 1,
        exp: 'assure sb. that... 结构中，动词 assured 后接人称代词宾格 us 作间接宾语。',
        trans: '餐厅经理向我们保证包厢将在下午六点前准备就绪。'
      }
    ]
  },
  {
    id: 'prep',
    num: 5,
    shortName: '介词搭配',
    title: '介词精准搭配 (Prepositions)',
    desc: '掌握托业高频时间/空间介词（by / until / throughout / within）及商务复合介词固定短语。',
    questions: [
      {
        id: 'prep-1',
        q: '_______ finalizing the annual budget, the finance committee must review third-quarter revenue figures.',
        options: ['Prior to', 'Unless', 'So that', 'Provided that'],
        answer: 0,
        exp: 'finalizing... 是动名词短语，需用复合介词 Prior to（在……之前）；其余选项均为连词。',
        trans: '在敲定年度预算之前，财务委员会必须审阅第三季度营收数据。'
      },
      {
        id: 'prep-2',
        q: 'All reimbursement requests must be submitted _______ the fifteenth day of each month.',
        options: ['until', 'by', 'since', 'while'],
        answer: 1,
        exp: '表示截止期限“不迟于、在……之前提交”用介词 by；until 表示动作一直持续到某刻。',
        trans: '所有报销申请必须在每月 15 日前提交。'
      },
      {
        id: 'prep-3',
        q: 'Passengers traveling on Flight 402 may board _______ Gate 14 starting at 3:15 P.M.',
        options: ['among', 'through', 'between', 'aboard'],
        answer: 1,
        exp: 'board through Gate 14 表示“通过 14 号登机口登机”。',
        trans: '乘坐 402 次航班的旅客可从下午 3:15 起通过 14 号登机口登机。'
      },
      {
        id: 'prep-4',
        q: 'Ms. Silva accepted the lifetime achievement award _______ the retired company founder.',
        options: ['on behalf of', 'in case of', 'by means of', 'in addition to'],
        answer: 0,
        exp: 'on behalf of 意为“代表（某人）”，符合替已退休创始人领奖的语境。',
        trans: 'Silva 女士代表已退休的公司创始人领取了终身成就奖。'
      },
      {
        id: 'prep-5',
        q: 'All hazardous waste must be disposed of _______ local environmental regulations.',
        options: ['in accordance with', 'on account of', 'regardless of', 'instead of'],
        answer: 0,
        exp: 'in accordance with 为托业极高频商务介词短语，意为“依照、按照（法规/规定）”。',
        trans: '所有危险废弃物必须依照当地环保法规进行处理。'
      },
      {
        id: 'prep-6',
        q: 'Free high-speed Wi-Fi is available _______ the entire airport terminal.',
        options: ['throughout', 'among', 'between', 'onto'],
        answer: 0,
        exp: 'throughout + 地点单数名词，意为“遍及整个……”。',
        trans: '免费高速无线网络覆盖整个机场航站楼。'
      },
      {
        id: 'prep-7',
        q: 'Orders placed before noon are guaranteed to ship _______ 24 hours.',
        options: ['within', 'during', 'until', 'since'],
        answer: 0,
        exp: 'within + 时间段 表示“在……时间之内”（within 24 hours 24小时内发货）。',
        trans: '中午前所下订单保证在 24 小时内发货。'
      },
      {
        id: 'prep-8',
        q: 'The new flagship bookstore is conveniently located right _______ the central public library.',
        options: ['opposite', 'across', 'between', 'among'],
        answer: 0,
        exp: 'opposite 直接作介词意为“在……对面”（若用 across 则须加 from：across from）。',
        trans: '新旗舰书店地理位置便利，就在中央公共图书馆正对面。'
      },
      {
        id: 'prep-9',
        q: '_______ the summer peak season, the resort hires twenty temporary front-desk clerks.',
        options: ['During', 'While', 'When', 'Since'],
        answer: 0,
        exp: '空格后为名词短语 the summer peak season，表示“在……期间”用介词 During。',
        trans: '在夏季旺季期间，度假村会招聘二十名临时前台文员。'
      },
      {
        id: 'prep-10',
        q: '_______ offering competitive salaries, Nexa Tech provides generous tuition reimbursement.',
        options: ['In addition to', 'Except', 'Instead', 'Furthermore'],
        answer: 0,
        exp: '空格后为动名词短语 offering...，且主句有 provides（除此之外还提供），用复合介词 In addition to。',
        trans: '除了提供有竞争力的薪资外，Nexa 科技还提供丰厚的学费报销福利。'
      },
      {
        id: 'prep-11',
        q: 'The outdoor concert was postponed _______ heavy rain forecasted for Saturday evening.',
        options: ['owing to', 'because', 'since', 'now that'],
        answer: 0,
        exp: 'heavy rain forecasted... 为名词短语（forecasted 为后置分词修饰语），需选复合介词 owing to（由于）。',
        trans: '由于预报周六晚有大雨，户外音乐会被推迟。'
      },
      {
        id: 'prep-12',
        q: 'Responsibility for organizing the charity gala was divided equally _______ the four committee chairs.',
        options: ['among', 'between', 'within', 'through'],
        answer: 0,
        exp: '三者及以上（the four committee chairs）之间分配用介词 among；两者之间才用 between。',
        trans: '筹办慈善晚宴的职责由四位委员会主席平均分担。'
      },
      {
        id: 'prep-13',
        q: '_______ a power failure, emergency backup generators will activate automatically.',
        options: ['In the event of', 'Even though', 'Provided that', 'So as to'],
        answer: 0,
        exp: 'a power failure 为名词短语，In the event of（万一发生……情况）为复合介词。',
        trans: '万一发生停电，应急备用发电机将自动启动。'
      },
      {
        id: 'prep-14',
        q: 'The discounted subscription rate remains valid _______ December 31 of this year.',
        options: ['until', 'for', 'during', 'within'],
        answer: 0,
        exp: 'remains valid（保持有效）是延续性状态，搭配时间点 December 31 用介词 until（直到……为止）。',
        trans: '优惠订阅价格一直有效至今年 12 月 31 日。'
      },
      {
        id: 'prep-15',
        q: 'Employees are eligible for health insurance coverage _______ completion of their 90-day probation.',
        options: ['upon', 'while', 'since', 'into'],
        answer: 0,
        exp: 'upon + 名词/动名词（upon completion of...）为商务常用表达，意为“一经完成……即……”。',
        trans: '员工一旦完成 90 天试用期即可享受医疗保险保障。'
      },
      {
        id: 'prep-16',
        q: 'All visitors must park in the designated guest lot _______ the main administration building.',
        options: ['behind', 'next', 'close', 'apart'],
        answer: 0,
        exp: 'behind 直接作介词“在……后面”（next 需加 to，close 需加 to，apart 需加 from）。',
        trans: '所有访客必须将车停在主行政楼后面的指定访客停车场。'
      },
      {
        id: 'prep-17',
        q: '_______ popular belief, working longer hours does not always lead to higher productivity.',
        options: ['Contrary to', 'Regardless', 'Whereas', 'Unlike to'],
        answer: 0,
        exp: 'Contrary to popular belief 为固定短语，意为“与普遍看法相反”。',
        trans: '与普遍看法相反，延长工作时间并不总会带来更高的生产力。'
      },
      {
        id: 'prep-18',
        q: 'The delivery truck could not pass _______ the narrow alley behind the bakery.',
        options: ['through', 'among', 'between', 'aboard'],
        answer: 0,
        exp: 'pass through the narrow alley 意为“穿过狭窄的小巷”。',
        trans: '送货卡车无法穿过面包店后面的狭窄小巷。'
      },
      {
        id: 'prep-19',
        q: '_______ its compact size, the portable scanner delivers remarkably crisp image quality.',
        options: ['In spite of', 'Although', 'Even if', 'However'],
        answer: 0,
        exp: 'its compact size 是名词短语，用复合介词 In spite of（尽管）；其余选项不能直接接名词短语。',
        trans: '尽管体积小巧，这款便携式扫描仪仍能呈现极为清晰的图像质量。'
      },
      {
        id: 'prep-20',
        q: 'Please contact our billing department _______ any discrepancies on your monthly invoice.',
        options: ['regarding', 'regards', 'regarded', 'regardless'],
        answer: 0,
        exp: 'regarding 作介词意为“关于……”（= concerning / about），后接名词短语 any discrepancies。',
        trans: '如月度账单上有任何出入，请联系我们的账务部门。'
      }
    ]
  },
  {
    id: 'conj',
    num: 6,
    shortName: '连词与从句',
    title: '连词与状语从句 (Conjunctions & Adverbial Clauses)',
    desc: '连词后接“主语+谓语”完整从句；掌握条件、让步、目的、原因连词以及并列连词固定配对。',
    questions: [
      {
        id: 'conj-1',
        q: 'Outdoor construction work was suspended _______ strong winds made operating the crane unsafe.',
        options: ['because of', 'due to', 'because', 'owing to'],
        answer: 2,
        exp: 'strong winds made... 是主谓完整的句子，需用连词 because；其余三项均为复合介词。',
        trans: '由于强风导致起重机作业不安全，户外施工暂停。'
      },
      {
        id: 'conj-2',
        q: 'Attendees are asked to silence their mobile phones _______ the keynote speaker is addressing the audience.',
        options: ['during', 'while', 'throughout', 'within'],
        answer: 1,
        exp: '空格后接完整进行时从句 is addressing...，需用连词 while；during 后只能接名词。',
        trans: '主旨演讲嘉宾发言期间，请参会人员将手机调至静音。'
      },
      {
        id: 'conj-3',
        q: 'The complimentary software upgrade will remain available _______ your company maintains an active subscription.',
        options: ['in case of', 'instead of', 'regardless of', 'as long as'],
        answer: 3,
        exp: '后接完整句子 maintains...，选连词短语 as long as（只要）；其余三项均为介词短语。',
        trans: '只要贵公司保持有效订阅，免费软件升级服务就将持续可用。'
      },
      {
        id: 'conj-4',
        q: 'The client workshop will take place in Conference Room B _______ more than thirty participants register.',
        options: ['except', 'unless', 'without', 'besides'],
        answer: 1,
        exp: '空格后为完整句子，需用连词 unless（除非）；其余三项不直接引导状语从句。',
        trans: '客户研讨会将在 B 会议室举行，除非注册人数超过三十人。'
      },
      {
        id: 'conj-5',
        q: 'We ordered extra catering supplies _______ more guests attend the product showcase than anticipated.',
        options: ['in spite of', 'on behalf of', 'in case', 'by means of'],
        answer: 2,
        exp: '后接完整句子 more guests attend...，用连词短语 in case（以防万一）；其余均为介词短语。',
        trans: '我们订购了额外的餐饮物资，以防参加产品展示会的嘉宾人数超出预期。'
      },
      {
        id: 'conj-6',
        q: '_______ the prototype passed initial lab tests, further field trials are still necessary.',
        options: ['Despite', 'Although', 'In spite of', 'Regardless of'],
        answer: 1,
        exp: 'the prototype passed... 是完整句子，需选让步连词 Although（虽然、尽管）。',
        trans: '虽然原型机通过了初步实验室测试，但仍需开展进一步的实地试验。'
      },
      {
        id: 'conj-7',
        q: 'The new warehouse is equipped with _______ automated sorting belts and climate-controlled storage.',
        options: ['either', 'neither', 'both', 'whether'],
        answer: 2,
        exp: '后文有并列词 and，构成固定并列连词搭配 both ... and ...（既……又……）。',
        trans: '新仓库既配备了自动分拣传送带，又设有恒温仓储区。'
      },
      {
        id: 'conj-8',
        q: 'Please send the agenda a day early _______ team members can prepare their questions in advance.',
        options: ['so that', 'in order to', 'so as to', 'because of'],
        answer: 0,
        exp: '空格后接含情态动词 can 的完整目的状语从句，必须用连词短语 so that（以便）。',
        trans: '请提前一天发送议程，以便团队成员提前准备问题。'
      },
      {
        id: 'conj-9',
        q: '_______ Mr. Ross nor Ms. Kim was available to attend the emergency supplier meeting.',
        options: ['Either', 'Both', 'Neither', 'Not only'],
        answer: 2,
        exp: '后文出现 nor，固定配对为 Neither ... nor ...（既不……也不……）。',
        trans: 'Ross 先生和金女士都没空出席这次紧急供应商会议。'
      },
      {
        id: 'conj-10',
        q: '_______ the final lease agreement has been signed, we can begin ordering office furniture.',
        options: ['Now that', 'Due to', 'Prior to', 'In addition to'],
        answer: 0,
        exp: 'the final lease agreement has been signed 为完整句子，Now that 作连词意为“既然、由于”。',
        trans: '既然最终租约已经签署，我们就可以开始订购办公家具了。'
      },
      {
        id: 'conj-11',
        q: 'The biometric scanner will grant entry _______ your employee badge has been activated by security.',
        options: ['provided that', 'in the event of', 'owing to', 'except for'],
        answer: 0,
        exp: 'provided that（假如、只要 = if）是连词短语，引导完整条件状语从句。',
        trans: '只要您的员工工牌已由安保部门激活，生物识别扫描仪就会放行。'
      },
      {
        id: 'conj-12',
        q: 'Not only did the campaign boost brand awareness, _______ it also generated record online sales.',
        options: ['and', 'or', 'but', 'so'],
        answer: 2,
        exp: 'Not only ... but (also) ... 为经典并列结构，意为“不仅……而且……”。',
        trans: '这次推广活动不仅提升了品牌知名度，还创造了破纪录的线上销量。'
      },
      {
        id: 'conj-13',
        q: '_______ domestic sales remained flat in the second quarter, international exports surged by 18 percent.',
        options: ['Despite', 'Whereas', 'During', 'Besides'],
        answer: 1,
        exp: '前后两个完整分句形成鲜明对比（国内持平 vs 海外大涨），用对比连词 Whereas（然而、反观）。',
        trans: '第二季度国内销售额持平，而海外出口额则激增了 18%。'
      },
      {
        id: 'conj-14',
        q: 'You may choose _______ a full cash refund or store credit of equal value.',
        options: ['neither', 'both', 'either', 'whether'],
        answer: 2,
        exp: '后文连词为 or，表示二选一搭配 either ... or ...（要么……要么……）。',
        trans: '您可以选择全额现金退款，或者等值的店铺抵用金。'
      },
      {
        id: 'conj-15',
        q: '_______ you submit your application before midnight, it will be considered for the early-bird discount.',
        options: ['Unless', 'Once', 'Despite', 'Without'],
        answer: 1,
        exp: '句意为“一旦在午夜前提交申请，即可享受早鸟优惠”，用连词 Once（一旦）。',
        trans: '一旦您在午夜前提交申请，即可被纳入早鸟优惠范围。'
      },
      {
        id: 'conj-16',
        q: 'The software update failed to install; _______, the IT technician had to restart the workstation manually.',
        options: ['although', 'because', 'therefore', 'whereas'],
        answer: 2,
        exp: '分号与逗号之间需填入副词性连接词 therefore（因此），表示因果递进关系。',
        trans: '软件更新安装失败；因此，IT 技术人员不得不手动重启工作站。'
      },
      {
        id: 'conj-17',
        q: '_______ had the ticket counter opened than a long queue formed outside the theater.',
        options: ['Hardly', 'No sooner', 'Scarcely', 'As soon as'],
        answer: 1,
        exp: '后文连词为 than，固定倒装搭配为 No sooner had ... than ...（一……就……）。',
        trans: '售票窗口刚一开放，剧院外就排起了长队。'
      },
      {
        id: 'conj-18',
        q: 'Even _______ the supplier offers a 10 percent discount, their unit price is still above our budget.',
        options: ['though', 'despite', 'so', 'as'],
        answer: 0,
        exp: 'Even though（尽管、即使）引导让步状语从句；even 不与 despite 连用。',
        trans: '即使该供应商提供九折优惠，其单价仍然超出我们的预算。'
      },
      {
        id: 'conj-19',
        q: '_______ Mr. Ortiz arrives at the airport, a company driver will escort him to the hotel.',
        options: ['Upon', 'During', 'As soon as', 'Prior to'],
        answer: 2,
        exp: 'Mr. Ortiz arrives... 为完整从句，需用时间连词短语 As soon as（一……就……）。',
        trans: 'Ortiz 先生一抵达机场，公司司机就会护送他前往酒店。'
      },
      {
        id: 'conj-20',
        q: 'Please keep your receipt in a safe place, _______ it is required for all warranty claims.',
        options: ['due to', 'for', 'despite', 'so as to'],
        answer: 1,
        exp: '逗号后接完整句子补充说明原因，并列连词 for 可表“因为”；其余选项均不能接句子。',
        trans: '请妥善保管收据，因为所有保修索赔都需要出示收据。'
      }
    ]
  },
  {
    id: 'part_ger',
    num: 7,
    shortName: '分词与动名词',
    title: '分词与动名词 (Participles & Gerunds)',
    desc: '分词作定语/状语看逻辑主语：主动用 doing，被动用 done；介词后与特定动词后用动名词 doing。',
    questions: [
      {
        id: 'pg-1',
        q: 'Customers _______ an online order over $75 will automatically qualify for free express shipping.',
        options: ['place', 'placed', 'placing', 'to placing'],
        answer: 2,
        exp: '句中已有谓语 will qualify；Customers 与 place 为主动关系，用现在分词 placing 作后置定语。',
        trans: '在线下单满 75 美元的顾客将自动获得免费快递资格。'
      },
      {
        id: 'pg-2',
        q: 'Please find _______ the revised floor plan for the downtown retail store.',
        options: ['attach', 'attaches', 'attaching', 'attached'],
        answer: 3,
        exp: '商务信函经典表达 Please find attached + 名词，过去分词 attached 表“随附的”。',
        trans: '请查收随函附上的市中心零售店修订平面图。'
      },
      {
        id: 'pg-3',
        q: 'To reduce printing expenses, the administration recommends _______ double-sided copies whenever possible.',
        options: ['make', 'making', 'to making', 'made'],
        answer: 1,
        exp: 'recommend 后接动词时须使用动名词（recommend doing sth. 建议做某事）。',
        trans: '为减少打印开支，行政部门建议尽可能使用双面复印。'
      },
      {
        id: 'pg-4',
        q: '_______ by the positive survey results, the product team decided to launch the app nationwide.',
        options: ['Encourage', 'Encouraging', 'Encouraged', 'To encourage'],
        answer: 2,
        exp: '主句主语 the product team 是“受到鼓舞”，用过去分词 Encouraged 作原因状语。',
        trans: '受到积极调查结果的鼓舞，产品团队决定在全国范围内推出该应用。'
      },
      {
        id: 'pg-5',
        q: 'Orion Consulting looks forward to _______ with your engineering division on the solar energy project.',
        options: ['collaborate', 'collaborated', 'collaborating', 'collaborates'],
        answer: 2,
        exp: 'look forward to 中的 to 是介词，后面必须接动名词 collaborating！',
        trans: 'Orion 咨询公司期待与贵司工程部门就太阳能项目展开合作。'
      },
      {
        id: 'pg-6',
        q: 'Any defective items _______ within 60 days of purchase will be repaired or replaced free of charge.',
        options: ['return', 'returning', 'returned', 'returns'],
        answer: 2,
        exp: 'items 与 return 为被动关系（被退回的瑕疵商品），用过去分词 returned 作后置定语。',
        trans: '凡在购买后 60 天内退回的瑕疵商品，均将获得免费维修或更换。'
      },
      {
        id: 'pg-7',
        q: 'Ms. Morales spent the entire morning _______ the financial figures for tomorrow\'s audit.',
        options: ['verify', 'to verify', 'verified', 'verifying'],
        answer: 3,
        exp: '固定搭配 spend + 时间 + (in) doing sth.（花时间做某事），故填 verifying。',
        trans: 'Morales 女士花了一整上午核对明天审计所需的财务数据。'
      },
      {
        id: 'pg-8',
        q: 'The seminar provides practical strategies for _______ workplace communication across remote teams.',
        options: ['improve', 'improved', 'improving', 'improves'],
        answer: 2,
        exp: '介词 for 后需接动名词 improving，且其后带有宾语 workplace communication。',
        trans: '本次研讨会提供改善远程团队职场沟通的实用策略。'
      },
      {
        id: 'pg-9',
        q: 'Having _______ all safety inspections, the newly built ferry was cleared for commercial service.',
        options: ['pass', 'passing', 'passed', 'passes'],
        answer: 2,
        exp: 'Having + 过去分词（Having passed）构成现在分词完成式，表示先于主句完成的主动动作。',
        trans: '通过所有安全检查后，这艘新建渡轮获准投入商业运营。'
      },
      {
        id: 'pg-10',
        q: '_______ a reliable logistics partner is essential for expanding into overseas e-commerce.',
        options: ['Select', 'Selected', 'Selecting', 'Selects'],
        answer: 2,
        exp: '空格处引导短语作全句主语，且直接带宾语 a reliable logistics partner，用动名词 Selecting。',
        trans: '选择可靠的物流合作伙伴对于拓展海外电商至关重要。'
      },
      {
        id: 'pg-11',
        q: 'The keynote speech was so _______ that dozens of attendees stayed afterward to ask questions.',
        options: ['inspire', 'inspired', 'inspiring', 'inspiration'],
        answer: 2,
        exp: '修饰事物 speech（演讲令人鼓舞的、启发人心的）用 -ing 分词形容词 inspiring；修饰人用 inspired。',
        trans: '主旨演讲如此令人振奋，以至于数十名参会者会后留下来提问。'
      },
      {
        id: 'pg-12',
        q: 'The audience members were deeply _______ by the documentary on ocean conservation.',
        options: ['move', 'moving', 'moved', 'movement'],
        answer: 2,
        exp: '主语为人（audience members），表示“感到感动的、被打动的”，用 -ed 过去分词 moved。',
        trans: '现场观众被这部海洋保护纪录片深深打动。'
      },
      {
        id: 'pg-13',
        q: 'To avoid _______ late fees, utility bills should be paid before the due date printed on the statement.',
        options: ['incur', 'to incur', 'incurred', 'incurring'],
        answer: 3,
        exp: 'avoid 后接动词时只能用动名词（avoid doing sth. 避免做某事）。',
        trans: '为避免产生滞纳金，公用事业账单应在账单所印到期日前支付。'
      },
      {
        id: 'pg-14',
        q: '_______ near the main train station, the Boutique Inn attracts many business travelers.',
        options: ['Locate', 'Locating', 'Located', 'Location'],
        answer: 2,
        exp: 'be located near... 去 be 动词作分词状语，用过去分词 Located（坐落于……）。',
        trans: '这家精品酒店毗邻主火车站，吸引了众多商务旅客。'
      },
      {
        id: 'pg-15',
        q: 'The committee postponed _______ a final vendor until all cost estimates could be compared.',
        options: ['choose', 'to choose', 'choosing', 'chosen'],
        answer: 2,
        exp: 'postpone（推迟）后接动词时必须使用动名词 choosing（postpone doing sth.）。',
        trans: '委员会推迟选定最终供应商，直到所有成本估算都能进行对比为止。'
      },
      {
        id: 'pg-16',
        q: 'All packages _______ fragile glass items must be labeled clearly on at least two sides.',
        options: ['contain', 'contained', 'containing', 'contains'],
        answer: 2,
        exp: 'packages 与 contain（包含、装有）是主动关系，用现在分词 containing 作后置定语。',
        trans: '所有装有易碎玻璃制品的包裹必须在至少两个侧面贴上清晰标签。'
      },
      {
        id: 'pg-17',
        q: 'In addition to _______ client portfolios, Ms. Novak mentors junior financial advisors.',
        options: ['manage', 'managed', 'managing', 'manages'],
        answer: 2,
        exp: 'In addition to 中的 to 是介词，后接动名词 managing。',
        trans: '除了管理客户投资组合外，Novak 女士还指导初级财务顾问。'
      },
      {
        id: 'pg-18',
        q: 'We apologize for any inconvenience _______ by the temporary closure of the parking garage.',
        options: ['cause', 'causing', 'caused', 'causes'],
        answer: 2,
        exp: 'inconvenience 与 cause 为被动关系（由……引起的不便），用过去分词 caused 作后置定语。',
        trans: '对于停车库临时关闭所造成的任何不便，我们深表歉意。'
      },
      {
        id: 'pg-19',
        q: '_______ through the quarterly report, the director noticed an unusual spike in travel expenses.',
        options: ['Read', 'Reading', 'To read', 'Reads'],
        answer: 1,
        exp: '主句主语 the director 主动“阅读浏览”报告，用现在分词 Reading 作时间/伴随状语。',
        trans: '在浏览季度报告时，总监注意到差旅费用出现了异常激增。'
      },
      {
        id: 'pg-20',
        q: 'The engineering team is committed to _______ carbon emissions across all production plants.',
        options: ['reduce', 'reduced', 'reducing', 'reduces'],
        answer: 2,
        exp: 'be committed to（致力于……）中的 to 为介词，托业高频必考考点，后接动名词 reducing！',
        trans: '工程团队致力于减少所有生产工厂的碳排放。'
      }
    ]
  },
  {
    id: 'inf',
    num: 8,
    shortName: '不定式搭配',
    title: '不定式与动词搭配 (Infinitives & Verb Patterns)',
    desc: '掌握 to do 表目的/将来，熟记接 to do 的动词及使役动词（make / let / have / help）原形搭配。',
    questions: [
      {
        id: 'inf-1',
        q: 'The board of directors voted unanimously _______ the construction of a second distribution center.',
        options: ['approve', 'approving', 'to approve', 'approved'],
        answer: 2,
        exp: 'vote to do sth. 意为“投票决定做某事”，用不定式 to approve。',
        trans: '董事会全票通过批准建设第二个配送中心。'
      },
      {
        id: 'inf-2',
        q: '_______ energy consumption, the office building automatically dims hallway lights after 8:00 P.M.',
        options: ['Lower', 'Lowering', 'To lower', 'Lowered'],
        answer: 2,
        exp: '位于句首表示“为了降低能耗”的目的状语，用动词不定式 To lower。',
        trans: '为了降低能耗，写字楼在晚上八点后会自动调暗走廊灯光。'
      },
      {
        id: 'inf-3',
        q: 'The new cloud platform enables remote employees _______ large design files securely.',
        options: ['share', 'sharing', 'to share', 'shared'],
        answer: 2,
        exp: 'enable sb. to do sth.（使某人能够做某事）固定使用不定式作宾语补足语。',
        trans: '新云端平台使远程员工能够安全地共享大型设计文件。'
      },
      {
        id: 'inf-4',
        q: 'Harbor Telecom has agreed _______ damaged fiber-optic cables at no extra cost to subscribers.',
        options: ['replace', 'replacing', 'to replace', 'replaced'],
        answer: 2,
        exp: 'agree to do sth.（同意做某事）后接动词不定式。',
        trans: 'Harbor 电信已同意免费为用户更换受损的光纤电缆。'
      },
      {
        id: 'inf-5',
        q: 'The supervisor let the assembly team _______ thirty minutes early on Friday afternoon.',
        options: ['leave', 'to leave', 'leaving', 'left'],
        answer: 0,
        exp: '使役动词 let + 宾语 + 动词原形（let sb. do sth. 让某人做某事），不加 to！',
        trans: '主管周五下午让装配团队提前三十分钟下班。'
      },
      {
        id: 'inf-6',
        q: 'Customers who fail _______ their membership before the expiration date will lose reward points.',
        options: ['renew', 'renewing', 'to renew', 'renewed'],
        answer: 2,
        exp: 'fail to do sth. 意为“未能做某事”，后接动词不定式。',
        trans: '未能在到期日前续费会员的顾客将失去奖励积分。'
      },
      {
        id: 'inf-7',
        q: 'Ms. Vance had her administrative assistant _______ three flights to Frankfurt for next Tuesday.',
        options: ['book', 'to book', 'booked', 'books'],
        answer: 0,
        exp: '使役结构 have + 人 + 动词原形（have sb. do sth. 安排某人做某事），assistant 主动订票用原形 book。',
        trans: 'Vance 女士让她的行政助理预订了三张下周二飞往法兰克福的机票。'
      },
      {
        id: 'inf-8',
        q: 'Please remind all kitchen staff _______ the walk-in freezer door tightly after each use.',
        options: ['close', 'closing', 'to close', 'closed'],
        answer: 2,
        exp: 'remind sb. to do sth.（提醒某人去做某事）后接不定式作宾补。',
        trans: '请提醒所有厨房员工每次使用后务必关紧步入式冷冻库大门。'
      },
      {
        id: 'inf-9',
        q: 'We had our office carpets professionally _______ over the weekend before the client visit.',
        options: ['clean', 'to clean', 'cleaning', 'cleaned'],
        answer: 3,
        exp: 'have + 物 + 过去分词（have sth. done 请人把某物处理好），地毯是“被清洗”，填 cleaned。',
        trans: '在客户来访前的周末，我们请专业人员清洗了办公室地毯。'
      },
      {
        id: 'inf-10',
        q: 'Solstice Apparel plans _______ five pop-up stores in major shopping malls this autumn.',
        options: ['open', 'opening', 'to open', 'opened'],
        answer: 2,
        exp: 'plan to do sth.（计划做某事）固定搭配动词不定式。',
        trans: 'Solstice 服饰计划今年秋天在各大购物中心开设五家快闪店。'
      },
      {
        id: 'inf-11',
        q: 'It takes approximately three business days _______ an international wire transfer.',
        options: ['process', 'processing', 'to process', 'processed'],
        answer: 2,
        exp: 'It takes + 时间 + to do sth.（做某事花费多少时间），It 为形式主语，不定式为真正主语。',
        trans: '处理一笔国际电汇大约需要三个工作日。'
      },
      {
        id: 'inf-12',
        q: 'The automated inventory software helps store managers _______ stock shortages in real time.',
        options: ['track', 'tracking', 'tracked', 'tracks'],
        answer: 0,
        exp: 'help sb. (to) do sth. 中宾补可用动词原形 track 或不定式 to track，不可用 -ing 或 -ed。',
        trans: '自动化库存软件帮助门店经理实时追踪缺货情况。'
      },
      {
        id: 'inf-13',
        q: 'Apex Airlines regrets _______ passengers that Flight 819 has been canceled due to fog.',
        options: ['inform', 'informing', 'to inform', 'informed'],
        answer: 2,
        exp: 'regret to inform... 为机场/商务通知固定用语，意为“很遗憾地通知……”（未发生/当下告知用 to do）。',
        trans: 'Apex 航空很遗憾地通知各位旅客，819 次航班因大雾取消。'
      },
      {
        id: 'inf-14',
        q: 'Strict quality checks made the factory _______ defective components by 40 percent.',
        options: ['cut', 'to cut', 'cutting', 'cuts'],
        answer: 0,
        exp: '主动语态中使役动词 make + 宾语 + 动词原形（make sb./sth. do sth.）。',
        trans: '严格的质量检查使该工厂将瑕疵零部件减少了 40%。'
      },
      {
        id: 'inf-15',
        q: 'Several employees volunteered _______ set up the exhibition booth on Saturday morning.',
        options: ['help', 'helping', 'to help', 'helped'],
        answer: 2,
        exp: 'volunteer to do sth.（自愿做某事）后接不定式 to help。',
        trans: '几名员工自愿在周六上午帮忙搭建展位。'
      },
      {
        id: 'inf-16',
        q: 'The compact projector is light enough _______ comfortably inside a standard laptop bag.',
        options: ['fit', 'fitting', 'to fit', 'fits'],
        answer: 2,
        exp: '形容词/副词 + enough + to do sth.（足够……可以做某事），用不定式 to fit。',
        trans: '这款小型投影仪非常轻便，足以轻松放进标准笔记本电脑包中。'
      },
      {
        id: 'inf-17',
        q: 'Management expects the renovated cafeteria _______ normal operations next Wednesday.',
        options: ['resume', 'resuming', 'to resume', 'resumed'],
        answer: 2,
        exp: 'expect sb./sth. to do sth.（预计/期望……做某事）使用不定式作宾语补足语。',
        trans: '管理层预计翻新后的员工餐厅将于下周三恢复正常营业。'
      },
      {
        id: 'inf-18',
        q: 'If you struggle _______ the registration portal, please call our help desk for assistance.',
        options: ['access', 'accessing', 'to access', 'accessed'],
        answer: 2,
        exp: 'struggle to do sth. 意为“努力/费力做某事，难以做成某事”。',
        trans: '如果您难以访问注册门户网站，请致电我们的服务台寻求协助。'
      },
      {
        id: 'inf-19',
        q: 'Do not hesitate _______ our account manager if you require a customized price quote.',
        options: ['contact', 'contacting', 'to contact', 'contacted'],
        answer: 2,
        exp: 'Do not hesitate to do sth.（请随时/尽管做某事）是商务邮件结尾高频句型！',
        trans: '如您需要定制报价单，请随时联系我们的客户经理。'
      },
      {
        id: 'inf-20',
        q: 'The CEO was pleased _______ that third-quarter profits exceeded analysts\' forecasts.',
        options: ['announce', 'announcing', 'to announce', 'announced'],
        answer: 2,
        exp: 'be pleased to do sth.（很高兴做某事）后接动词不定式。',
        trans: '首席执行官欣喜地宣布第三季度利润超出了分析师预期。'
      }
    ]
  },
  {
    id: 'clauses',
    num: 9,
    shortName: '定语名词从句',
    title: '定语从句与名词性从句 (Relative & Noun Clauses)',
    desc: '定语从句看先行词是人还是物及从句缺何成分；名词性从句辨析 what / whether / which / why / where。',
    questions: [
      {
        id: 'cl-1',
        q: 'Summit Bank is seeking a bilingual branch manager _______ can oversee client relations in East Asia.',
        options: ['whom', 'whose', 'who', 'which'],
        answer: 2,
        exp: '先行词 manager 指人，关系词在从句中作 can oversee 的主语，用 who。',
        trans: 'Summit 银行正在招聘一位能够负责东亚客户关系的双语分行经理。'
      },
      {
        id: 'cl-2',
        q: 'Participants _______ dietary restrictions were not noted on the registration form should contact the organizer.',
        options: ['who', 'whom', 'whose', 'which'],
        answer: 2,
        exp: '空格后紧跟无冠词名词短语 dietary restrictions，表所属关系“参会者的饮食禁忌”，用 whose。',
        trans: '未在报名表上注明饮食限制的参会者请联系主办方。'
      },
      {
        id: 'cl-3',
        q: 'The riverside warehouse, _______ was built in 1998, will be converted into modern co-working offices.',
        options: ['that', 'which', 'where', 'what'],
        answer: 1,
        exp: '逗号后是非限制性定语从句，先行词 warehouse 指物且从句缺主语，用 which（不可用 that）。',
        trans: '这座建于 1998 年的河畔仓库将被改造成现代化联合办公空间。'
      },
      {
        id: 'cl-4',
        q: 'The customer service team carefully documented _______ the focus group participants said about the packaging.',
        options: ['that', 'which', 'what', 'who'],
        answer: 2,
        exp: 'documented 后无先行词，为宾语从句，从句中 said 缺宾语，用 what 表示“所说的内容”。',
        trans: '客服团队认真记录了焦点小组参与者对包装所发表的意见。'
      },
      {
        id: 'cl-5',
        q: 'Kyoto is the city _______ Artisan Ceramics opened its very first flagship showroom forty years ago.',
        options: ['which', 'where', 'when', 'what'],
        answer: 1,
        exp: '先行词为地点 the city，且从句主谓宾完整，需用关系副词 where 作地点状语。',
        trans: '京都是 Artisan 陶瓷四十年前开设首家旗舰展厅的城市。'
      },
      {
        id: 'cl-6',
        q: 'The consultant _______ our executive board hired last month specializes in corporate restructuring.',
        options: ['whose', 'whom', 'which', 'what'],
        answer: 1,
        exp: '先行词 The consultant 指人，在定语从句中作 hired 的宾语，用宾格关系代词 whom。',
        trans: '我们执行董事会上个月聘请的那位顾问专攻企业重组。'
      },
      {
        id: 'cl-7',
        q: '_______ the merger will receive regulatory approval this quarter remains uncertain.',
        options: ['Whether', 'That', 'Which', 'If'],
        answer: 0,
        exp: 'remains uncertain（仍不确定）表明主语从句意为“是否”，且位于句首只能用 Whether 不能用 If。',
        trans: '此次并购本季度能否获得监管部门批准仍不确定。'
      },
      {
        id: 'cl-8',
        q: 'Anyone _______ wishes to attend Friday\'s cybersecurity webinar must register before noon tomorrow.',
        options: ['whom', 'whose', 'who', 'which'],
        answer: 2,
        exp: '先行词 Anyone 指人，关系词在从句中作单数动词 wishes 的主语，用 who。',
        trans: '任何希望参加周五网络安全网络研讨会的人员必须在明天中午前注册。'
      },
      {
        id: 'cl-9',
        q: 'Of the three layout options presented today, please indicate _______ your department prefers.',
        options: ['who', 'where', 'which', 'whose'],
        answer: 2,
        exp: '在明确限定范围（Of the three layout options）中做选择“哪一个”，用连接代词 which。',
        trans: '在今天展示的三种布局方案中，请注明贵部门倾向于哪一种。'
      },
      {
        id: 'cl-10',
        q: 'The troubleshooting guide explains _______ the wireless router occasionally disconnects during peak hours.',
        options: ['what', 'which', 'why', 'whom'],
        answer: 2,
        exp: '从句主谓结构完整（disconnects 为不及物动词），结合句意“解释为什么断连”，用连接副词 why。',
        trans: '故障排除指南解释了无线路由器在高峰时段偶尔断连的原因。'
      },
      {
        id: 'cl-11',
        q: 'Ms. Kapoor founded a startup _______ software helps hospitals schedule operating rooms efficiently.',
        options: ['which', 'that', 'whose', 'where'],
        answer: 2,
        exp: '先行词即使指物（a startup），表所属关系“这家初创公司的软件”依然使用 whose！',
        trans: 'Kapoor 女士创立了一家初创公司，其软件可帮助医院高效排定手术室日程。'
      },
      {
        id: 'cl-12',
        q: '_______ submits the most innovative cost-saving idea will receive a $1,000 bonus.',
        options: ['Whoever', 'Whomever', 'Whatever', 'Whichever'],
        answer: 0,
        exp: '引导主语从句并在从句中充当谓语 submits 的主语，指“无论谁提交……”，用主格 Whoever。',
        trans: '无论谁提交最具创新性的节支点子，都将获得 1,000 美元奖金。'
      },
      {
        id: 'cl-13',
        q: '10:00 A.M. is the time _______ most international conference calls are scheduled at our firm.',
        options: ['which', 'where', 'when', 'what'],
        answer: 2,
        exp: '先行词为时间 the time，且从句被动结构完整，用关系副词 when（= at which）。',
        trans: '上午十点是我们公司安排大多数跨国电话会议的时间。'
      },
      {
        id: 'cl-14',
        q: 'The hotel manager assured guests _______ the elevator repair would be completed within an hour.',
        options: ['what', 'that', 'which', 'whether'],
        answer: 1,
        exp: 'assure sb. + that 宾语从句；陈述确定事实且从句不缺成分，用连接词 that。',
        trans: '酒店经理向住客保证电梯维修将在一小时内完成。'
      },
      {
        id: 'cl-15',
        q: 'We partnered with three local suppliers, all of _______ hold international quality certifications.',
        options: ['they', 'them', 'whom', 'that'],
        answer: 2,
        exp: '逗号后无连词 and，属于定语从句结构 all of + 关系代词；suppliers 指供应商合作方，介词 of 后用 whom。',
        trans: '我们与三家本地供应商建立了合作，他们全都持有国际质量认证。'
      },
      {
        id: 'cl-16',
        q: 'Please let the caterer know _______ many vegetarian meals will be needed for Friday\'s luncheon.',
        options: ['what', 'how', 'which', 'that'],
        answer: 1,
        exp: '修饰形容词 many 表示数量“多少份素食餐”，固定用 how many。',
        trans: '请告知餐饮服务商周五午宴需要准备多少份素食餐。'
      },
      {
        id: 'cl-17',
        q: 'The training video demonstrates _______ new cashiers can process split payments on the register.',
        options: ['what', 'which', 'how', 'whom'],
        answer: 2,
        exp: '从句主谓宾完整（new cashiers can process split payments），表示演示“如何操作”，用连接副词 how。',
        trans: '培训视频演示了新收银员如何在收银机上处理组合付款。'
      },
      {
        id: 'cl-18',
        q: 'Items _______ are marked with a red clearance tag cannot be returned or exchanged.',
        options: ['who', 'whom', 'that', 'what'],
        answer: 2,
        exp: '先行词 Items 指物，限制性定语从句中缺主语，用关系代词 that（或 which）。',
        trans: '贴有红色清仓标签的商品概不退换。'
      },
      {
        id: 'cl-19',
        q: '_______ impressed the hiring panel most was the candidate\'s fluency in four languages.',
        options: ['That', 'What', 'Which', 'Who'],
        answer: 1,
        exp: '主语从句中缺主语指代“令招聘小组印象最深的事物”，用 What（= The thing that）。',
        trans: '最令招聘小组印象深刻的是这位候选人精通四门语言。'
      },
      {
        id: 'cl-20',
        q: 'The contract contains a clause under _______ either party may terminate the service with 30 days\' notice.',
        options: ['that', 'which', 'where', 'what'],
        answer: 1,
        exp: '“介词 + 关系代词”结构（under which = 根据该条款），先行词 clause 指物，只能用 which 不能用 that。',
        trans: '合同包含一项条款，根据该条款任何一方均可提前 30 天通知终止服务。'
      }
    ]
  },
  {
    id: 'agree_comp',
    num: 10,
    shortName: '一致比较虚拟',
    title: '主谓一致、比较级与虚拟语气 (Agreement, Comparisons & Subjunctive)',
    desc: '攻克托业高分难点：主语核心词单复数、比较级修饰词（much/even）、建议要求虚拟语气与条件句倒装。',
    questions: [
      {
        id: 'ac-1',
        q: 'The number of commuters using electric bicycles _______ doubled in the metropolitan area since 2023.',
        options: ['have', 'has', 'are', 'were'],
        answer: 1,
        exp: 'The number of...（……的数量）核心主语是单数 number，搭配单数助动词 has（注意区分 A number of 接复数）。',
        trans: '自 2023 年以来，都市区使用电动自行车通勤的人数翻了一番。'
      },
      {
        id: 'ac-2',
        q: '_______ you have any further questions regarding the warranty, please call our toll-free hotline.',
        options: ['Were', 'Had', 'Should', 'Would'],
        answer: 2,
        exp: '托业超经典倒装条件句 Should you have...（= If you should have... 万一您有任何疑问）。',
        trans: '如您对保修事宜有任何进一步疑问，请拨打我们的免费热线。'
      },
      {
        id: 'ac-3',
        q: 'The safety inspector recommended that the worn conveyor belt _______ replaced immediately.',
        options: ['is', 'was', 'be', 'been'],
        answer: 2,
        exp: 'recommend / suggest / require / insist 表示建议要求时，that 从句用虚拟语气“(should) + 动词原形 be”。',
        trans: '安全检查员建议立即更换磨损的传送带。'
      },
      {
        id: 'ac-4',
        q: 'Of all the logistics providers we evaluated, Kargo Express offered the _______ delivery rates.',
        options: ['low', 'lower', 'lowest', 'most lowest'],
        answer: 2,
        exp: 'Of all... 表示三者及以上比较范围，定冠词 the 后接形容词最高级 lowest。',
        trans: '在我们评估过的所有物流服务商中，Kargo 快递提供了最低的运费。'
      },
      {
        id: 'ac-5',
        q: 'The updated mobile banking app runs _______ faster than the previous version.',
        options: ['very', 'so', 'much', 'too'],
        answer: 2,
        exp: '修饰比较级 faster 需使用程度副词 much / even / far / significantly，不能用 very / so / too！',
        trans: '更新后的手机银行应用运行速度比上一版本快得多。'
      },
      {
        id: 'ac-6',
        q: 'A list of approved catering vendors _______ been posted on the company intranet.',
        options: ['have', 'has', 'are', 'were'],
        answer: 1,
        exp: '真正的核心主语是单数名词 A list（而非介词宾语 vendors），故谓语用单数 has。',
        trans: '一份获批餐饮供应商名单已发布在公司内网上。'
      },
      {
        id: 'ac-7',
        q: 'It is essential that every laboratory visitor _______ in at the security desk upon arrival.',
        options: ['sign', 'signs', 'signed', 'signing'],
        answer: 0,
        exp: 'It is essential / imperative / important that... 句型中，从句谓语用虚拟语气 (should) + 原形 sign！',
        trans: '每位实验室访客抵达时务必在安保台签到。'
      },
      {
        id: 'ac-8',
        q: '_______ we known about the port strike earlier, we would have routed the cargo by air.',
        options: ['If', 'Should', 'Were', 'Had'],
        answer: 3,
        exp: '与过去事实相反的虚拟条件句倒装：Had we known...（= If we had known... 如果我们早知道）。',
        trans: '要是我们早点得知港口罢工的消息，就会改用空运发运这批货物了。'
      },
      {
        id: 'ac-9',
        q: 'The new laser printer is just as _______ as the heavy-duty copier on the fourth floor.',
        options: ['rely', 'reliable', 'reliably', 'more reliable'],
        answer: 1,
        exp: 'as ... as 原级比较结构中，系动词 is 后需接形容词原级 reliable（可靠的）。',
        trans: '这台新激光打印机与四楼的重型复印机一样可靠。'
      },
      {
        id: 'ac-10',
        q: 'Along with the chief architect, three structural engineers _______ attending today\'s site inspection.',
        options: ['is', 'was', 'are', 'has been'],
        answer: 2,
        exp: '前置短语 Along with... 不影响主语，真正的主语是复数 three structural engineers，谓语用 are。',
        trans: '除总建筑师外，还有三位结构工程师参加今天的现场勘查。'
      },
      {
        id: 'ac-11',
        q: 'The _______ you reserve your exhibition booth, the better location you will be able to select.',
        options: ['early', 'earlier', 'earliest', 'more early'],
        answer: 1,
        exp: 'The + 比较级 ..., the + 比较级 ... 固定句型，意为“越早预订……就能选到越好的位置”，填 earlier。',
        trans: '您越早预订展位，就能挑选到越理想的位置。'
      },
      {
        id: 'ac-12',
        q: 'Every employee, supervisor, and department head _______ required to complete annual ethics training.',
        options: ['are', 'were', 'is', 'have'],
        answer: 2,
        exp: '由 Every / Each 修饰的并列单数名词作主语时，谓语动词一律用单数 is！',
        trans: '每位员工、主管及部门负责人都必须完成年度职业道德培训。'
      },
      {
        id: 'ac-13',
        q: 'The legal counsel insisted that the non-disclosure clause _______ added before signing.',
        options: ['be', 'is', 'was', 'were'],
        answer: 0,
        exp: 'insist 表示“坚持要求”时，宾语从句使用虚拟语气 (should) + 动词原形 be。',
        trans: '法律顾问坚持要求在签字前加入保密条款。'
      },
      {
        id: 'ac-14',
        q: 'Either the branch manager or the senior tellers _______ the vault keys at closing time.',
        options: ['holds', 'hold', 'is holding', 'has held'],
        answer: 1,
        exp: 'Either ... or ... 连接两个主语时遵循“就近原则”，靠近谓语的 tellers 为复数，用复数动词 hold。',
        trans: '打烊时由分行经理或高级柜员保管金库钥匙。'
      },
      {
        id: 'ac-15',
        q: 'Compared with last year\'s catalog, this year\'s edition features _______ more eco-certified products.',
        options: ['many', 'very', 'quite', 'so'],
        answer: 0,
        exp: '修饰复数可数名词比较级 more products，可用 many（many more products 多得多的产品），不可用 very/so/quite。',
        trans: '与去年的产品目录相比，今年的版本收录了多得多的环保认证产品。'
      },
      {
        id: 'ac-16',
        q: 'A number of software developers _______ requested dual-monitor setups for their home offices.',
        options: ['has', 'have', 'is', 'was'],
        answer: 1,
        exp: 'A number of...（许多……）修饰复数名词 developers，谓语动词用复数助动词 have！',
        trans: '许多软件开发人员申请为居家办公配备双显示器。'
      },
      {
        id: 'ac-17',
        q: 'This ergonomic chair is one of the _______ models ever produced by Nordic Seating.',
        options: ['comfortable', 'more comfortable', 'most comfortable', 'comfortably'],
        answer: 2,
        exp: 'one of the + 形容词最高级 + 复数名词，意为“最舒适的款式之一”，填 most comfortable。',
        trans: '这款人体工学椅是 Nordic 座椅公司有史以来生产的最舒适款式之一。'
      },
      {
        id: 'ac-18',
        q: 'If the supplier _______ able to guarantee next-day delivery, we would sign an exclusive contract.',
        options: ['is', 'will be', 'were', 'has been'],
        answer: 2,
        exp: '主句为 would sign（与现在事实相反的虚拟条件句），if 从句中 be 动词统一用 were。',
        trans: '如果该供应商能够保证次日达，我们就会签署独家合同。'
      },
      {
        id: 'ac-19',
        q: 'The CEO, together with two vice presidents, _______ scheduled to visit the Singapore office tomorrow.',
        options: ['are', 'were', 'is', 'have'],
        answer: 2,
        exp: '主语后紧跟插入语 together with... 时谓语与主语 The CEO 保持一致，用单数 is。',
        trans: '首席执行官将偕同两位副总裁于明天视察新加坡办事处。'
      },
      {
        id: 'ac-20',
        q: 'City ordinances require that every commercial kitchen _______ inspected twice a year.',
        options: ['is', 'are', 'be', 'was'],
        answer: 2,
        exp: 'require that... 从句必须使用虚拟语气“(should) + 动词原形”，被动结构即为 be inspected。',
        trans: '市政条例规定所有商用厨房每年必须接受两次检查。'
      }
    ]
  }
];
