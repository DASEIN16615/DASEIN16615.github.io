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
    description: '在 260k+ Star 知名开源 Agent 项目中排查 Windows 平台下更新中断的深层 Bug。利用 psutil 抓取 Windows 实时进程命令行，定位了通过 shim 启动时只写 lock 未写 pid 以及内联命令无法被运行时校验识别的双层漏洞，提交深度根因诊断 Issue #124893，排障结论被官方维护者确认并合入主干修复（如 #126133）。',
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
      '社区回馈：撰写完整英文复盘报告并提交 Issue #124893，推动对应状态机与锁校验修复合入主干',
    ],
  },
  {
    id: 'index-take-profit-monitor',
    title: 'Morning Intelligence Briefing · 晨间行情与早报自动化管道',
    subtitle: '指数估值与均线监控 · 宏观资产数据聚合 · 内置双语阅读语料（已归档）',
    description: '基于纯 Python 标准库编写的自动化信息聚合与 ETF 轮动监控归档项目。整合宽基指数历史 PE/PB 估值分位与 SMA200 趋势信号、10 年期美债与黄金行情、Hugging Face 论文摘要及内置双语精读语料，并配有双源兜底单元测试套件（现已停用定时推送，仅保留源码归档）。',
    category: 'Pipeline',
    tags: ['Python', 'GitHub Actions', '自动化管道', '估值监控', '单元测试'],
    github: 'https://github.com/DASEIN16615/index-take-profit-monitor',
    image: '/images/briefing-preview.jpg',
    articleUrl: '/posts/morning-intelligence-briefing',
    featured: true,
    status: 'Completed',
    highlights: [
      '宽基指数监控：根据估值百分位调节定投参考，结合均线趋势提供分批止盈提醒',
      'ETF 轮动与容灾：包含腾讯/新浪双源切换、单标的隔离与 11 项单元测试用例',
      '双语阅读习惯：渲染内置精选双语段落、参考译文与核心词汇搭配',
      '轻量级工程：纯 Python 3 标准库实现，无外部三方依赖',
    ],
  },
  {
    id: 'vibe-coding',
    title: 'Vibe-Coding 原型实验与工程反思',
    subtitle: 'AI 结对编程实验归档与底层工程边界思考',
    description: '存放利用 AI 结对开发的交互式文本模拟原型（Python），并结合竞赛与项目代码审计经验，沉淀“眼前看起来能跑”之外的异常处理、状态边界与人工把关反思。',
    category: 'Agent',
    tags: ['Python', 'AI-Native', '原型实验', '工程反思'],
    github: 'https://github.com/DASEIN16615/Vibe-Coding',
    articleUrl: '/posts/vibe-coding-and-engineering-limits',
    featured: false,
    status: 'Completed',
    highlights: [
      '交互式原型实验：基于 Python 终端构建的多分支历史事件推演文本模拟',
      '工程边界反思：总结 AI 辅助编码中容易缺失的异常兜底、状态一致性与人工走查规范',
    ],
  },
  {
    id: 'dsa-code-implementation',
    title: 'Data Structures & Algorithms',
    subtitle: '基于 C / C++ 的经典数据结构实现与题目练习',
    description: '参照 Weiss《数据结构与算法分析：C语言描述》手写实现的常见数据结构与算法练习，涵盖线性表、栈与队列、二叉查找树、AVL 树与排序等。注重指针操作严谨性与内存管理，对照理论分析时间与空间复杂度。',
    category: 'Algorithms',
    tags: ['C', 'C++', '数据结构', '算法练习', '底层基础'],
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
