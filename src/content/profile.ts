/**
 * 简历内容的唯一数据源。
 * 页面只负责排版。补经历、技能、项目只改这里。
 */

export const profile = {
  name: '欧阳鼎',
  /** 邮箱 ding.ouyang 的写法：名在前，姓在后。 */
  nameEn: 'Ding Ouyang',
  site: 'nianan.site',
  role: 'AI 应用 / Agent 工程师',
};

/** 年限和总时段写在时间轴上方，不记到某一家公司头上。 */
export const experienceNote = '互联网零售研发 9 年，近两年独立完成两套 AI 系统。';
export const experienceSpan = '2017.02 – 至今';

export interface TimelineItem {
  period: string;
  title: string;
  org: string;
}

export const experience: TimelineItem[] = [
  {
    period: '2021.03 – 至今',
    title: '前端工程师（AI 应用项目研发方向）',
    org: '锅圈食品（上海）股份有限公司',
  },
  {
    period: '2019.03 – 2021.03',
    title: '前端工程师',
    org: '数说新奇信息技术（上海）有限公司',
  },
  {
    period: '2017.02 – 2018.12',
    title: 'H5前端工程师',
    org: '讯泊网络科技（上海）',
  },
];

export const education: TimelineItem[] = [
  {
    period: '2012.08 – 2016.06',
    title: '机械设计制造及自动化 · 全日制本科',
    org: '合肥大学',
  },
];

export interface ContactLink {
  kind: 'phone' | 'email' | 'github';
  label: string;
  href: string;
}

export const contactLinks: ContactLink[] = [
  { kind: 'phone', label: '18717897274', href: 'tel:18717897274' },
  { kind: 'email', label: 'ding.ouyang0514@gmail.com', href: 'mailto:ding.ouyang0514@gmail.com' },
  { kind: 'github', label: 'github.com/d-ouyang', href: 'https://github.com/d-ouyang' },
];

export interface SkillGroup {
  name: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    name: '前端',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Vue 3',
      'React',
      'TypeScript',
      'Vite',
      'Pinia',
      'UniApp',
      'Flutter',
      'WebGL',
    ],
  },
  {
    name: '后端',
    items: ['Node.js', 'NestJS', 'Python', 'FastAPI', 'LangGraph', 'RESTful API', 'JWT'],
  },
  {
    name: 'AI Agent 工程',
    items: [
      'LangChain LCEL / LangGraph',
      'RAG：Chroma + bge + rerank',
      'Recall / MRR / Refusal',
      'Planning · Routing · ReAct · DAG',
      'checkpointer',
      'Token Governance',
      'Tracing',
    ],
  },
  {
    name: '运维 / 部署',
    items: ['Docker / Compose', 'Nginx', 'CI/CD', 'MySQL', 'Redis', 'Chroma', 'Linux', 'HTTPS / TLS'],
  },
];

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectHighlight {
  title: string;
  body: string;
}

export interface ProjectIteration {
  version: string;
  /** 刻意不在页面上渲染时间节点：展示的是「做了什么」，不是「什么时候做的」。 */
  date?: string;
  title: string;
  gain: string;
}

export interface ProjectItem {
  name: string;
  meta: string;
  /** 在线演示入口（v2.4.4）：nianan.site 生成 SSO ticket 免登录跳转对应项目 */
  demo?: { target: 'rag' | 'office' };
  /** 静态展品或外部作品直达链接 */
  link?: { label: string; href: string };
  summary: string;
  tags: string[];
  stack: string[];
  metrics: ProjectMetric[];
  highlights: ProjectHighlight[];
  iterations: ProjectIteration[];
}

export const projects: ProjectItem[] = [
  {
    name: '知衡引擎 · 企业私有知识治理与可信问答',
    meta: '锅圈食品 · AI 项目工程实践',
    demo: { target: 'rag' },
    summary:
      '面向企业制度、零售经营和内部知识文件的可追溯问答，覆盖入库、检索、权限和审计。大文档解析走队列，不卡住上传；表格按行组切开，答案能回到原文。40 条人工标注评测集是上线门禁，混合检索没跑赢纯向量就默认关掉。',
    tags: [
      'LangChain LCEL',
      'Recall / MRR / Refusal',
      'fail-closed 网关',
      'Celery 解析',
      'Groundedness',
      '身份反向测试',
      '混合检索否决',
    ],
    stack: [
      '后端：FastAPI + LangChain LCEL + Celery（解析异步化）',
      '检索：Chroma 向量库 + bge-large-zh（1024d）+ bge-reranker-v2-m3 重排（硅基流动）',
      '切分：标题层级 + 表格行组结构感知分块（chunk_id = 文档ID:序号，是引用反查的锚点）；PyMuPDF 默认通道，MinerU 可选保表格，失败回退',
      '治理：检索前知识库 ACL 过滤、引用切片回查、审计日志、Token 配额与用量统计',
      '网关：NestJS（Express 4）+ passport-jwt，全局 fail-closed 鉴权 + 路径级授权',
      '数据：MySQL（业务真相源）+ Redis（任务队列与短期缓存）+ Chroma（向量），三层各司其职',
      '前端：Vue 3 + TS + Vite + Pinia；管理端 Element Plus',
      '部署：Docker Compose 六容器，端口只绑 127.0.0.1 不对外暴露；边缘 Caddy 自动签发续期证书并反代；GitHub Actions 自托管 runner 自动发布；每日 03:20 整站备份上 COS',
    ],
    metrics: [
      { label: '自动化测试', value: '1376 项' },
      { label: '评测集', value: '40 条 golden' },
      { label: '部署形态', value: '6 容器一键起停' },
    ],
    highlights: [
      {
        title: '异步入库，上传不再干等',
        body: '大文档同步解析会把上传请求卡住。API、认证、解析 Worker 和检索拆开，解析和向量化进 Redis 队列，失败自动重试。前端提交后就能离开，入库状态在后台走完。',
      },
      {
        title: '表格结构不能切碎',
        body: '制度 PDF 里的表格一按字数切开，跨行跨列就变成碎片，检索回来对不上。按标题层级和表格行组切分；复杂表格走 MinerU，失败再回退默认通道。表格题要能答，也要能回到那一张表。',
      },
      {
        title: '切分先于调参',
        body: '制度类文档的答案单位是「条款」和「表格行组」，按固定字数滑窗会把条款切断——切断了就检索不回来。所以先做标题层级 + 表格行组的结构感知切分，再谈检索模型，这一步对效果的影响比换模型大。切片带稳定 chunk_id，答案里的引用直接反查到原文那一段。',
      },
      {
        title: '检索实验与上线门禁',
        body: '建立 40 条人工标注黄金集（制度条款、表格数据、应当拒答三类）与 Recall@K / MRR / 拒答正确率评测；BM25＋RRF 融合与纯向量做 A/B，未跑赢基线即按门禁默认关闭，把复杂度留给收益明确的环节。',
      },
      {
        title: '流式链路选型 NDJSON 而非 SSE',
        body: '选 NDJSON 不是跟风：单条 JSON 流比 SSE 的事件帧更好穿代理，也更容易在网关层保持原样透传。配套三处——网关统一错误体只包自身错误、后端错误体原样透传（包装会破坏流式），转发时显式带 Accept-Encoding: identity 少一层压缩缓冲，边缘 Caddy 默认即流式转发不攒包。',
      },
      {
        title: '信任边界 fail-closed',
        body: '网关全局 JwtAuthGuard + @Public 白名单；无条件剥离 8 个入站身份头再注入真实身份；后端验过网关证明才认身份头，缺密钥直接 503 拒绝启动，不做「悄悄放行」。',
      },
      {
        title: '数据分层纠错',
        body: '曾把会话与问答记录存进 Redis，重论证后确认是分层错误（内存库会丢永久业务资产），返工改存 MySQL，Redis 只留任务队列与短期缓存——返工原因与代价写进了迭代文档。',
      },
      {
        title: '评测驱动检索决策',
        body: '先建 40 条 golden 评测集再动检索：recall@5 0.8944 / recall@10 0.9389 / MRR@10 0.8889 / 库外拒答 10/10。BM25+RRF 混合检索 A/B 增益不达标，功能做完但默认关闭——用数据替感觉做决策。上线后又抓到一件评测测不出来的事：链上检索走的是另一条管线，整段绕过了融合（评测与断言全绿、线上没生效），修完补了源码级守卫和「回归环境钉死开关」。',
      },
      {
        title: '两个实测复现的真实漏洞',
        body: 'p2.12b：改一个请求头就能自称管理员；p2.14f0：特定客户端身份头静默丢失、伪造身份可随后门进内网。两次都补了「把修复拆掉、测试必须变红」的反向验证，不留假断言。',
      },
      {
        title: '4C4G 轻量机上的内存预算',
        body: 'backend 1.8~2.2G / worker 500~700M / MySQL 350~450M + 2G swap；解析进程不加载 reranker 直接省 1.1GB；Celery concurrency=1、--max-tasks-per-child=20 防内存缓慢泄漏。',
      },
    ],
    iterations: [
      {
        version: 'v1.0.0',
        title: '本机从 0 到能问能答',
        gain: '跟着教学视频把八个模块跑通：文档加载切分、向量化、检索、重排、意图路由、多轮记忆、流式问答。向量库写了 Chroma 与 FAISS 两个实现可切换，大模型接 ollama / 硅基流动 / OpenAI 三家。跑通当天就把没做的事列清楚：会话还在内存里重启即丢、任何人都能访问、没有数据库——这三件成了后面整个大版本的待办。',
      },
      {
        version: 'p0.1b',
        title: '会话与问答记录进数据库',
        gain: '重启不再丢历史，问答记录能用 SQL 审计。中途改过一次方向：先把会话存进了 Redis，后来认定这是分层错误——内存库扛不住「永久业务资产」，返工改存 MySQL，Redis 退回只做队列和短期缓存。返工原因和代价写进了迭代文档。',
      },
      {
        version: 'p0.2',
        title: '给系统装门',
        gain: '加 NestJS 网关与 JWT 全局守卫，从「谁都能访问」变成必须登录。代理写成 Controller 里的通配路由而不是中间件——中间件跑在守卫前面，那样写鉴权会整段失效，而且日志一切正常，极难发现。',
      },
      {
        version: 'p0.3',
        title: '解析搬出请求，进度看得见',
        gain: '大文件不再在请求里转圈：提交即返回，解析丢给后台进程。状态真相源放在 MySQL 的 document.status 而不是队列，配了进度条、失败原因、一键重试，以及被 kill 掉留下的僵尸任务回收。725 项测试 0 失败。',
      },
      {
        version: 'p0.4',
        title: '引用可点、可溯源、删得干净',
        gain: '每条引用带 chunk_id，点开能看切片全文和它出自哪份文档；修掉一个「只问一轮永远试不出来」的记录错位（刷新之后引用还在）；删文档时对应切片一并清掉。',
      },
      {
        version: 'p1.5b',
        title: '整套系统进容器',
        gain: '中间件和四个应用全部容器化，一条命令起停；健康检查与依赖顺序写进编排文件，不靠启动脚本里 sleep 碰运气。联调时抓出并修掉三个只在容器里才现形的问题。',
      },
      {
        version: 'p1.6',
        title: '模型搬到云上',
        gain: '本机不再加载模型权重，嵌入与重排都走接口。嵌入从 512 维换到 1024 维——换维度等于换索引，知识库按新维度整库重灌，不能混在同一个 collection 里。',
      },
      {
        version: 'p2.12b / p2.14f0',
        title: '封掉两个能实测复现的身份漏洞',
        gain: '一个是改请求头就能自称管理员，自己 curl 复现过；另一个更隐蔽：某些客户端发来的请求网关会「忘记这是谁」，伪造的身份头于是跟着进后门。两次都补了把修复拆掉、测试必须变红的反向验证，不留假断言。信任边界测试 47 → 103 项。',
      },
      {
        version: 'p2.14',
        title: '知识库写权限收口',
        gain: '上传、删除、重灌这几条写路由此前一条守卫都没有，等于任何人都能改全公司共用的知识库。按 kb_role 收口后补了越权回归 177 项与 11 条反向验证——以后谁新增写接口忘了挂守卫，测试会红。顺手修掉两个真 bug：写死的动作名字典会在新增动作时 500，以及验收脚本遇第一个失败就停、导致后面六个模块连续三个版本一次都没跑过。',
      },
      {
        version: 'p2.15 → p3.1',
        title: '额度体系，以及推翻自己一次决定',
        gain: '先按人 × 自然月把用量算准，输入 / 输出 / 命中服务商缓存三类分开计（混在一起会算错钱）。当时把「超额之后会发生什么」定死成只提醒不阻断，还写进启动校验防止被悄悄改掉。系统对外上线后这个判断不成立——成本不可控，于是推翻成超限 429 拦截，错误体带 used/quota/period，流式接口在 200 头发出前判定。推翻理由和旧断言的改写都记在迭代文档。',
      },
      {
        version: 'p3.3',
        title: '检索第一次有了尺子',
        gain: '40 条人工标注题库（专名、编号条款、口语化改写、跨文档综合，外加 10 条库外拒答），一条命令量出 recall@5/10/20、MRR@10、拒答正确率。基线 recall@5 0.8944、MRR@10 0.8889、库外拒答 10/10。读出一个反直觉的结论：recall@10 等于 recall@20，说明瓶颈在排序不在召回面。',
      },
      {
        version: 'p3.4',
        title: '混合检索做完，但没开',
        gain: 'BM25 + RRF 双路召回做完，recall@5 提升 4.45pp，把基线唯一失手的编号题救了回来，但 recall@20 那条判据结构性过不了（基线在 k=20 已摸到天花板）。结论是功能上线、开关保持 false，翻不翻留给人判断。上线后又抓到评测测不出来的事：链上检索走的是另一条管线，整段绕过融合，评测与断言全绿而线上没生效。',
      },
      {
        version: '上线',
        title: '备案、域名、HTTPS 与自动发布',
        gain: 'ICP 备案通过后在腾讯云轻量上开放 80/443，边缘用宿主机的 Caddy 反代并自动签发续期证书，应用容器端口只绑 127.0.0.1 不直接对外，qa.nianan.site 上线。push main 后服务器上的 runner 自动拉代码、重建、重启、探活；每天 03:20 把数据库、上传文件、知识库打包备份到 COS。',
      },
    ],
  },
  {
    // 数字来源：office-multiagent/docs/RELEASES.md（p6.29 校验器、p6.30 真机 236 行、p6.32 pytest 361 passed）、
    // docs/分析-2026-10-23-销售总结任务复盘.md、backend/app/core/config.py 的 rag_service_username、
    // backend/app/orchestration/validator.py（不阻断、只标注）。
    name: '序域协作 · 多 Agent 办公任务编排与执行',
    demo: { target: 'office' },
    meta: '锅圈食品 · AI 项目工程实践',
    summary:
      '对话里做订单查询、销售报告和图表。简单任务单 Agent 直达，复杂任务拆成 DAG：同一层并行，上游结果往下传，一个节点失败不拖垮整层。任务状态落库，可以暂停再续跑；Token 先预扣再结算。同一条销售任务交出 236 行明细、一张趋势图和一份嵌图文档。',
    tags: [
      'LangGraph',
      '多 Agent',
      'DAG 并行',
      '工具注册表',
      'Token Governance',
      '共享 RAG 网关',
      'raw_text 隔离',
    ],
    stack: [
      '编排：Python 3.13 + FastAPI + LangGraph（规划 / 路由 / ReAct·DAG）',
      '流式：NDJSON 事件；工具按白名单挂载，未知技能 fail-closed 回落',
      '可靠性：任务状态落库 + checkpointer 续跑（resume 前先 get_state 校验存档，防静默重跑）',
      '账本：Token 预扣 / 结算两阶段，取消与报错按预扣额结算不退；逐步用量差值采样',
      'Skill：能力包契约 + 注册表 + 工具白名单，未完成能力默认禁用灰度接入',
      '产物链：export_orders 出明细和 export_id，render_chart 吃 export_id，write_document 嵌图',
      '数据：MySQL 为真相源，Redis 做队列和缓存，向量可复用共享 Chroma',
      '网关：与 RAG 共用身份头约定；知识库调用仍用服务号 office-service（已知债，下一步改成真实用户）',
      '校验：终答硬数字对账工具观察，对不上只发事件，不阻断、不重跑',
    ],
    metrics: [
      { label: '销售真机', value: '236 行明细' },
      { label: '回归用例', value: '450+ 全绿' },
      { label: '任务能力', value: '暂停 / 续跑' },
    ],
    highlights: [
      {
        title: '意图只看本轮原文',
        body: '真跑过一次事故：用户记忆里有「财务制度」，规划器把「查上海订单」判成还要检索知识库，分数从 2.5 的单任务抬到 4.5 的多任务。修法是 TaskState 增加 raw_text，意图、复杂度和拆分只读本轮原文；记忆仍注入给 Agent，不再喂给规划器。回归用例是记忆含「制度」、本轮没有检索词，就不进知识库。',
      },
      {
        title: '续跑前必须先看有没有存档',
        body: '接入 checkpointer 之后发现一个反直觉行为：没有存档时直接 resume，框架不报错，会**静默从头重跑**——用户以为续上了，其实是重跑。所以续跑前先 get_state 校验，没有存档就按新任务走，并在事件里如实说明是重跑不是续跑。',
      },
      {
        title: 'Token 预扣结算，取消不退',
        body: '发起任务先按预估扣一笔，结束按实际用量结算；取消或报错按预扣额结算不退，防止反复取消刷额度。每一步的用量拿累计值做差值采样，不是每步单独查一次。',
      },
      {
        title: '明细、图、文档串成一条产物链',
        body: '原来查订单只能聚合，画图只认上传表的 clean_id，写文档不能嵌图，所以「明细表 + 趋势图总结」三件事一件都交不出。补上 export_orders（csv/xlsx，手机号脱敏，表里没有的列整列省略并说明），render_chart 同时接受 export_id，write_document 用 image_file 嵌图。同一条原话重放：意图只剩 analysis，导出 236 行（支付方式列省略），图嵌进 docx，终答不再把表格贴两遍。',
      },
      {
        title: '数字对不上只标注，不阻断',
        body: '终答里的硬数字（千分位、万/亿、小数）和本次工具观察、任务原文对账。对不上就发 result_validator 事件并记 WARNING，不另调模型、不重跑、不把回答拦下来。小整数和用户自己写在题里的数字不参与，避免满屏误报。开关在 RESULT_VALIDATION。',
      },
      {
        title: '新能力默认关掉',
        body: '业务工具走统一契约，调用范围收死。新能力包默认禁用，配好说明再灰度打开；没做完的功能不会进主流程。未知技能直接回落，不猜。',
      },
      {
        title: '知识库调用仍用服务号',
        body: '办公助手和 RAG 共用网关的身份头，但 rag_retrieve 注入的用户名仍是配置里的 office-service，不是当前办公用户。用量和溯源会记到服务号上。这是已知债：先在管理端把不一致标出来，下一步再改成真实用户名。不把它写成已经按人隔离。',
      },
    ],
    iterations: [
      {
        version: 'p6.29',
        title: '校验器上线',
        gain: '终答数字对账工具观察，对不上只标注。当时全量 pytest 320 passed。',
      },
      {
        version: 'p6.30',
        title: '销售链路跑通',
        gain: 'raw_text 隔离 + 明细导出 + 嵌图。原话重放得到 236 行 xlsx 和嵌图文档。当时全量 pytest 335 passed。',
      },
      {
        version: 'p6.32',
        title: '单测基线',
        gain: '全量 pytest 361 passed / 3 skipped。其后版本持续新增用例，卡片上的「450+ 全绿」取自最新回归。',
      },
      {
        version: 'p5.1 – p5.4',
        title: '可靠性加固',
        gain: 'LLM 重试补 429/500 退避、DAG 层内失败隔离（单点失败不打断整层，取消信号仍上抛）、工具退避生效、checkpointer 可选 sqlite 真续跑。回归基线走到 450+ 全绿。',
      },
    ],
  },
  {
    name: '锅圈商城多端小程序',
    meta: '公司项目 · UniApp 多端 · 2021 – 至今',
    summary:
      '锅圈食汇（02517.HK）核心 C 端商城。一套代码交付微信、支付宝、App，并裂变出独立业态；门店定位、加购、拼团 / 秒杀、下单结算、优惠券和会员都在这条链上。主包从 1.96MB 收到 1.10MB，首屏 TTI 从 3.2s 降到 1.4s。AI 点单覆盖 24 种意图，对话里就能下单。',
    tags: ['UniApp 多端', '条件编译', '主包瘦身', '四端支付登录', 'AI 点单', '神策埋点'],
    stack: [
      'Vue 3 + TypeScript + UniApp 3.0 + Pinia + Vite',
      'UnoCSS（小程序 rpx / H5 rem 双预设）+ SCSS + uView',
      '阿里云 NLS 流式 TTS + 微信同声传译插件（语音点单）',
      '自研 Vite 插件：componentPlaceholder 自动注入、manualChunks 分割',
      '多分支管理：master / toutiao / xiao_chao / b_mall / f2b / igq / songhe 等 8 条业务分支',
    ],
    metrics: [
      { label: '主包体积', value: '1.96→1.10 MB' },
      { label: '首屏 TTI', value: '3.2→1.4 s' },
      { label: '交付端', value: '微信 / 支付宝 / App' },
    ],
    highlights: [
      {
        title: '首页首屏优化：扛住大流量下的首屏体验',
        body: '首页要同时拉门店、商品瀑布流、活动（拼团 / 秒杀 / 接龙）、优惠券、推荐等十几个模块，大促峰值更高。优化分三层：**分包与预加载**——preloadRule 在进首页前静默预载 pages-async / pages-market 等分包，点进详情不再等分包下载；**主包瘦身**——manualChunks 把 router/request/stores/commons 合并成 common chunk，easycom + 自研插件让组件按需加载、占位不报错，主包不再被大组件顶到 2MB 红线；**请求与渲染**——多模块走聚合 / 并发控制（Promise.all 收口、失败降级兜底），本地缓存 + 失效刷新减少重复请求，图片懒加载接 CDN，长列表用分页折叠（ifFold + pageSize）分批渲染避免一次上万个节点卡死低端机。**优化前后（微信开发者工具 Audits + 大促峰值线上抽样）**：主包体积 1.96 MB → 1.10 MB（降 44%，彻底脱离 2MB 限制，大促不再卡发版）；首屏可交互时间 TTI 3.2 s → 1.4 s（降 56%）；进详情页分包等待 ~800 ms → 0 ms（命中预加载）；首页请求数 17 → 6 个（聚合 + 缓存，降 65%）；首屏白屏率（大促峰值）8.7% → 0.9%（骨架屏 + 预载兜底）。',
      },
      {
        title: '多分支 + 条件编译双轨多端架构',
        body: '多条业务分支隔离业态逻辑、共用核心代码库，条件编译覆盖 JS、Vue 模板、SCSS、pages.json 路由、manifest 五层。平台差异收敛到 getPlatform() / generatePayParams() / getNavMenuInfo() 统一接口，上层业务零感知。',
      },
      {
        title: '支付与登录四端统一封装',
        body: '微信五参数调起、抖音 service:5 + orderInfo、支付宝交易号直传、App 按 provider 区分——全部收进 generatePayParams()；微信 wx.login、抖音 tt.login、App 原生登录在 authorization 页条件编译出统一入口。',
      },
      {
        title: '自研 Vite 插件 + easycom 四规则，分包零配置',
        body: 'generateBundle 阶段扫描所有产物 .json 的 usingComponents，检测到异步分包引用即自动注入 componentPlaceholder 占位配置——开发者按 easycom 规则（^g-a- / ^g-s- / ^g-m- / ^u-）零 import 直接用标签，插件兜底避免加载失败；manualChunks 再把公共依赖合并成 common chunk 瘦主包。',
      },
      {
        title: 'AI 点单：对话式购物全链路',
        body: 'WebSocket 单例客户端双定时器心跳（10s ping + 3s pong 超时窗口检测半连接），页面关闭经 getCurrentPages() 检测自动销毁连接；阿里云 NLS 流式 TTS 全链路不落盘（Base64 解码三级降级兼容红米旧机），PCM 边收边播靠 _nextStartTime 无缝拼接；24 种意图 + 意图继承快照，结算卡 6 类异常商品硬失效 / 软异常分流。',
      },
      {
        title: '「一起吃」共享购物车',
        body: '共享购物车用 WebSocket 同步。发起人点结算就把任务锁进「提交订单中」，别人不能再加购，回退时解锁。加购覆盖普通品、套餐、换购、赠品，界面先动，请求失败再把数量滚回去。',
      },
      {
        title: '数据埋点：默认 + 自定义 + 可视区域曝光三层覆盖',
        body: '基于神策 UniApp SDK 做全链路埋点，三层覆盖：**默认埋点（autoTrack 全埋点）**——appLaunch / appShow / pageShow / mpClick / pageLeave 等生命周期与点击自动采集，零侵入；**自定义埋点**——在 initSensors 里封装几十个语义化事件（ClickPageIcon、BannerClick、KingKong_position、AddToShoppingCart、BuyNow、ReceiveDiscount、LoginResult 等），几乎全是点击交互类，用短方法名（sa.cpi / sa.bc / sa.atsc）收敛调用；**可视区域曝光埋点（exposure/index.js）**——IntersectionObserver 监听元素进入视口（阈值 0.6 且停留 1s 才上报），用户真实浏览才埋点、没浏览不埋，区分商品（ProductExposure）与运营位（ExposureBannerClick）曝光，解决「渲染了但没看见」的虚假曝光。',
      },
    ],
    iterations: [
      {
        version: '多端',
        date: '持续',
        title: '一套代码五端交付',
        gain: '微信 / 支付宝 / 抖音 / App / i锅圈同仓交付，多端维护成本从「五套」降为「一套 + 条件编译」',
      },
      {
        version: '裂变',
        date: '持续',
        title: '模板化复制业态',
        gain: '以 xiao_chao/master 分支孵化锅圈小炒预制菜平台，B2C、F2B、宋河等业态同源裂变',
      },
      {
        version: '首屏',
        date: '持续',
        title: '首页首屏优化',
        gain: 'preloadRule 分包预加载 + manualChunks 主包瘦身 + 请求聚合缓存，大促不再因包体超限卡发版、白屏基本消除',
      },
      {
        version: 'AI',
        date: '持续',
        title: '对话内一步下单',
        gain: '传统「购物车 → 结算页 → 支付页」三步压缩为对话内一步，语音输入 + 播报覆盖做饭场景',
      },
      {
        version: '社交',
        date: '持续',
        title: '拼单裂变拉新',
        gain: '多人聚餐「各点各的」变共享购物车并行加购，微信分享链接入队，提升社交电商转化',
      },
    ],
  },
  {
    name: '锅圈 CMS · 多业态活动页搭建',
    meta: '锅圈食品 · 营销页面搭建中台',
    summary:
      '给运营用的活动页搭建台，换掉旧的 Vue 2 楼层配置后台。B 端编辑器、C 端 H5、物料 Schema 和公共库拆成四个子仓，用 pnpm workspace 和 git submodule 放在一起。活动页从排期改版，变成运营自己搭、审核后再发。',
    tags: ['JSON Schema', '拖拽画布', '物料复用', 'qiankun', '热区编辑', 'pnpm workspace'],
    stack: [
      'B 端：Vue 3 + TypeScript + Pinia + Element Plus + vuedraggable',
      'C 端：Vant 4，按 pageCode 渲染正式页；编辑器里同一套组件做实时预览',
      '物料：独立 Schema 仓，json5 手写，脚本编译成 JSON Schema',
      '集成：qiankun 子应用，UMD + 动态 publicPath，可嵌基座也可单独跑',
      '工程：pnpm workspace、git submodule、unplugin-vue-components 按需引入、husky + commitlint',
    ],
    metrics: [
      { label: '物料', value: '12 类 · 28 变体' },
      { label: '子仓', value: '编辑器 / H5 / Schema / 公共库' },
      { label: '发布', value: '搭建后审核上线' },
    ],
    highlights: [
      {
        title: '表单跟着 Schema 走',
        body: '物料属性不写死在编辑器里，放在独立 Schema 仓：json5 手写，脚本编译成 JSON Schema。拖进画布就按 Schema 画出配置表单，保存前逐个组件校验，配错了提交不出去。',
      },
      {
        title: '一套组件，编辑和正式页共用',
        body: 'C 端组件库在 B 端用动态组件做预览，用 scene 区分是在搭还是在看。正式页按 pageCode 渲染同一套组件，两边长得一样，不用各维护一份。',
      },
      {
        title: '画布上拖，热区不用手填坐标',
        body: '物料从面板 clone 进 375px 的手机框，点一下弹出配置。图片热区用 Canvas 自己画：框选、缩放，再绑跳转，不用在表单里填左上角和宽高。',
      },
      {
        title: '嵌进基座，也能自己跑',
        body: 'qiankun 子应用走 UMD 和动态 publicPath。审核流用全局状态和自定义事件跟基座通信。基座没起来时，编辑器仍能独立打开。',
      },
    ],
    iterations: [
      {
        version: '替换',
        title: '楼层后台换掉',
        gain: '旧 Vue 2 楼层配置里的富文本和选品，改成 Vue 3 + JSON Schema。配置对不对，提交前由 Schema 校验拦住。',
      },
      {
        version: '物料',
        title: '12 类 28 个变体',
        gain: '活动页组件沉淀成物料。运营拖进画布、填 Schema 表单、走审核，再发到多端小程序码，不再等一次开发排期。',
      },
    ],
  },
  {
    name: '水滴 · 四维观测台（《三体》3D 交互展品）',
    meta: '个人创作 · Three.js / WebGL 2 离线单文件',
    link: { label: '打开水滴 3D 观测台', href: '/droplet.html' },
    summary:
      '基于《三体》原著描写与四维视角打造的 3.5 米全反射水滴探测器 3D 交互模型。支持自由旋转、缩放、四维无接缝剖视、点击拆解六组内部部件单独观察，以及强互作用力场失效退化切换。',
    tags: ['Three.js', 'WebGL 2', 'GLSL 着色器', '四维剖视', '离线单文件'],
    stack: [
      '渲染：Three.js + 自定义 GLSL 镜面与金属退化着色器（WebGL 2）',
      '建模：程序化解析曲面 + 六组可独立拾取的三维组件，合拢零穿模',
      '交付：esbuild 打包为 1.6 MB 零外部依赖的离线单文件 HTML',
    ],
    metrics: [
      { label: '物理比例', value: '3.5 m 全长' },
      { label: '可拆部件', value: '6 组' },
      { label: '自动化测试', value: '4 项全绿' },
    ],
    highlights: [
      {
        title: '无缝全反射镜面与力场失效状态',
        body: '用解析轮廓生成圆头尖尾的无缝曲面，视图空间计算银河与行星弧光反射；关闭强互作用力场后，外壳按原著描写退化为晦暗斑驳的普通金属。',
      },
      {
        title: '四维剖视与逐层拆解',
        body: '不给水滴硬加舱门接缝：支持沿轴线展开六组结构，也支持四维视角直接切开外壳并穿透前壳点选内部核心。',
      },
    ],
    iterations: [
      {
        version: 'v1.0',
        title: '四维观测台上线',
        gain: '完成完整形态、四维剖视、结构拆解与单件特写四种模式，并通过桌面与移动端取景回归测试。',
      },
    ],
  },
  {
    name: '万有引力号 · 恒星级战舰观测台（《三体》3D 交互展品）',
    meta: '个人创作 · Three.js / WebGL 2 离线单文件',
    link: { label: '打开万有引力号 3D 观测台', href: '/gravity.html' },
    summary:
      '以《三体》中的万有引力号为原型的 3D 交互模型，1500 米规则圆柱舰体。支持旋转缩放、四维剖视、六组舱段拆解，并可开启引力波宇宙广播，观察贯穿全舰的简并态振动弦共振与涟漪。',
    tags: ['Three.js', 'WebGL 2', 'GLSL 着色器', '引力波可视化', '离线单文件'],
    stack: [
      '渲染：Three.js + 自定义 GLSL 白色舰体与内部共振着色器（WebGL 2）',
      '建模：程序化圆柱舰体 + 六组可独立拾取的舱段，剖视与拆解共用同一套包络测试',
      '交付：esbuild 打包为约 1.6 MB 的零外部依赖离线单文件 HTML',
    ],
    metrics: [
      { label: '舰体全长', value: '1500 m' },
      { label: '可拆舱段', value: '6 组' },
      { label: '自动化测试', value: '3 项全绿' },
    ],
    highlights: [
      {
        title: '原著比例与包络校验',
        body: '圆柱舰体按 1500 米全长等比建模，内部六组舱段在合拢状态下逐顶点校验不穿出外壳；拆解与剖视后仍能穿透前壳准确拾取内件。',
      },
      {
        title: '引力波广播的视觉语言',
        body: '开启广播后，贯穿全舰的振动弦进入全频共振，舰体表面泛起沿轴向流动的蓝色光带，并向外扩散环形引力波涟漪。',
      },
    ],
    iterations: [
      {
        version: 'v1.0',
        title: '万有引力号观测台上线',
        gain: '完成完整形态、四维剖视、结构拆解与引力波广播四种状态，并通过几何与拾取回归测试。',
      },
    ],
  },
  {
    name: '三体博物馆 · 三维展厅',
    meta: '个人创作 · Three.js / WebGL 2 静态展厅',
    link: { label: '进入三体博物馆', href: '/museum/' },
    summary:
      '把《三体》里的器物与舰船做成可旋转、剖视、拆解的三维观测台，并配上剧情时间线与人物关系图。同人作品，与三体官方无关联。展品仍在陆续补齐，页面更新后会直接覆盖同一路由。',
    tags: ['Three.js', 'WebGL 2', '三维展厅', '剧情时间线', '离线单文件'],
    stack: [
      '展厅：静态大厅页 + 独立观测台，按地球时代到掩体纪元分组',
      '展品：每件观测台打包成零外部依赖的单文件 HTML',
      '叙事：剧情时间线、人物关系图与展品互相跳转',
    ],
    metrics: [
      { label: '已挂展品', value: '37 件' },
      { label: '入口路由', value: '/museum/' },
      { label: '配套页面', value: '时间线 / 关系图' },
    ],
    highlights: [
      {
        title: '一个路由看完整座馆',
        body: '大厅、剧情时间线、人物关系图和各件三维展品都挂在 /museum/ 下，用网址即可打开。大厅尚未列出的展品也可以按目录直达。',
      },
      {
        title: '未完成页先上线，完成后覆盖',
        body: '还在制作中的展品页先挂到同一路径，后续更新只需覆盖对应文件再发布，网址保持不变。',
      },
    ],
    iterations: [
      {
        version: 'v0.1',
        title: '博物馆挂到 nianan.site',
        gain: '大厅、时间线、关系图与现有 37 件展品页可通过 /museum/ 访问。',
      },
    ],
  },
];
