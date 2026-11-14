export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: 'Pipeline' | 'Agent' | 'Systems' | 'Algorithms' | 'Quant';
  tags: string[];
  github?: string;
  demo?: string;
  featured: boolean;
  highlights: string[];
  status: 'Active' | 'Completed' | 'Researching';
  image?: string;
  articleUrl?: string;
}

export const projects: Project[] = [
  {
    id: 'hermes-agent-windows-debugging',
    title: 'NousResearch/hermes-agent 开源贡献与排障',
    subtitle: 'Windows 守护进程启动链、Shim 命令行解析与锁状态机排查',
    description: '在 260k+ Star 知名开源 Agent 项目中排查 Windows 平台下更新中断的深层 Bug。利用 psutil 抓取 Windows 实时进程命令行，定位了通过 shim 启动时只写 lock 未写 pid 以及内联命令无法被运行时校验识别的双层漏洞，提交深度根因诊断 Issue #124893，排障结论与修复思路被官方维护者采纳，直接推动上游 3 项修复补丁（fix commits）合入主干。',
    category: 'Systems',
    tags: ['Python', '系统底层', 'Windows 进程', '开源贡献', '守护进程'],
    github: 'https://github.com/NousResearch/hermes-agent',
    articleUrl: '/posts/hermes-agent-windows-shim-debugging',
    featured: true,
    status: 'Completed',
    highlights: [
      '源码定位：深入追踪 update_cmd_windows.py 到 gateway/status.py 的调用链',
      '现场取证：利用 psutil 抓取实时进程参数，指出 python -I -c 内联启动导致的校验失败',
      '漏洞分析：揭示 .lock 与 .pid 状态机不一致及 looks_like_gateway_runtime_command_line 判定缺陷',
      '社区回馈：撰写完整英文复盘报告并提交 Issue #124893，直接推动上游 3 项修复补丁合入主干',
    ],
  },
  {
    id: 'index-take-profit-monitor',
    title: 'Morning Intelligence Briefing · 晨间行情与早报自动化管道',
    subtitle: '指数估值与均线监控 · 宏观资产数据聚合 · 《经济学人》双语阅读',
    description: '每日早晨通过 GitHub Actions 定时运行的自动化信息聚合脚本。抓取宽基指数历史 PE/PB 估值分位与均线趋势，汇总 10 年期美债、黄金行情与 Hugging Face 论文摘要，提取《经济学人》精选段落并渲染为 HTML 邮件推送至个人邮箱。',
    category: 'Pipeline',
    tags: ['Python', 'GitHub Actions', '自动化管道', '估值监控', '资讯聚合'],
    github: 'https://github.com/DASEIN16615/index-take-profit-monitor',
    image: '/images/briefing-preview.jpg',
    articleUrl: '/posts/morning-intelligence-briefing',
    featured: true,
    status: 'Active',
    highlights: [
      '宽基指数监控：根据估值百分位调节定投参考，结合均线趋势提供分批止盈提醒',
      '信息聚合：汇总 10 年期美债、黄金等关键资产，抓取 Hugging Face 高票论文摘要',
      '双语阅读习惯：自动提取《经济学人》精炼段落，包含参考译文与重点生词',
      '零成本定时运行：基于 GitHub Actions 每日定时触发，纯标准库无外部依赖',
    ],
  },
  {
    id: 'vibe-coding',
    title: 'Vibe-Coding 实践与规则规范',
    subtitle: 'AI 辅助编程工作流、Agent 提示词工程与能力标准',
    description: '记录大模型时代下利用 AI 结对编程的日常习惯与规范沉淀。设计分层记忆体系，编写可落地的自定义技能（Skill），被第三方生态报告作为高质量规则库收录；同时在实践中反思直觉编程的工程边界。',
    category: 'Agent',
    tags: ['AI-Native', '工作流', '提示词工程', '配置实践'],
    github: 'https://github.com/DASEIN16615/Vibe-Coding',
    articleUrl: '/posts/vibe-coding-and-engineering-limits',
    featured: true,
    status: 'Active',
    highlights: [
      '梳理日常利用大模型进行多轮结对编程与代码重构的规范与防御红线',
      '构建分层记忆管理：将工作区上下文、短期任务台与长期偏好做清晰解耦',
      '沉淀与标准化 Agent 技能规范集，获第三方生态报告（CorpusIQ）收录',
    ],
  },
  {
    id: 'dsa-code-implementation',
    title: 'Data Structures & Algorithms',
    subtitle: '基于 C++ 的经典数据结构实现与题目练习',
    description: '使用纯 C++ 手写实现的常见数据结构与算法练习，涵盖线性表、二叉树、平衡树、图的遍历与最短路径等。注重指针操作的严谨性与内存管理，对照理论分析时间与空间复杂度。',
    category: 'Algorithms',
    tags: ['C++', '数据结构', '算法练习', 'PTA', '底层基础'],
    github: 'https://github.com/DASEIN16615/cpp-dsa',
    featured: false,
    status: 'Active',
    highlights: [
      '纯手写实现经典结构，巩固指针、内存管理与递归思维',
      '注重边界用例测试，严谨处理极端边界与异常输入',
      '对照课程体系分析算法的时间与空间复杂度',
    ],
  },
  {
    id: 'lean-quant-lab',
    title: 'Lean Quant Lab',
    subtitle: '低频定投与指数轮动规则回测练习',
    description: '个人编写的轻量级历史回测与数据处理练习脚本。坚持低频、稳健的思路，验证宽基指数与半导体 ETF 的月度轮动及定投规则，尝试寻找简单直观的规则化定投逻辑。',
    category: 'Quant',
    tags: ['Python', '回测练习', '定投策略', '资产配置'],
    featured: false,
    status: 'Active',
    highlights: [
      '避免复杂的过度拟合，专注规则简单、可长期执行的低频思路',
      '编写轻量回测脚本，模拟定投效果并计入基础交易费率',
      '结合个人实盘交易记录，做好事前假设与事后反思',
    ],
  },
  {
    id: 'blue-bridge-cup-notes',
    title: 'Blue Bridge Cup Study Notes',
    subtitle: '算法竞赛高频知识点与真题题解笔记',
    description: '针对算法竞赛的系统性复习与题解整理。总结动态规划、图论连通性、数论基础及贪心算法等常见题型，归纳解题思路与常用代码模板。',
    category: 'Algorithms',
    tags: ['C++', '算法竞赛', '蓝桥杯', '题解笔记'],
    github: 'https://github.com/DASEIN16615/Blue-Bridge-Cup-Study-Notes',
    featured: false,
    status: 'Completed',
    highlights: [
      '以真题为导向的题型归类与解题模板整理',
      '总结常见边界陷阱与调试技巧',
    ],
  },
];
