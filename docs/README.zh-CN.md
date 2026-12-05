# MythKernel Lite · 轻量 AI 跑团架构

[English README](../README.md)

面向长期桌面角色扮演游戏的开源、模型无关 AI 主持框架。与 [MythKernel](https://github.com/Eladriel777/MythKernel-AI-TRPG-Framework) 同源，专注实际游玩收益与低频充分学习、高频轻量运行。

四项核心能力保持高标准：完整模组与理解、规则知识、持久化记忆、专业 GM 能力。新会话充分恢复，普通游玩充分使用已掌握的资料；需要时主动查阅、学习、补充与修复。接受当前 LLM 的客观局限，以真正的快乐、沉浸、探索、共同创作及公平性衡量投入的价值。快乐不需要机械量化。

## 快速体验

```sh
git clone https://github.com/Eladriel777/MythKernel-Lite-AI-TRPG-Framework.git
cd MythKernel-Lite-AI-TRPG-Framework
npm test
npm run demo
```

Node.js 20+；无第三方依赖、外部模型或 API 密钥。演示使用虚构资料及内存存储，不上传文件，不调用模型。

实际使用时另建**私有战役仓库**，准备可合法使用的完整模组、规则、角色及历史资料，使用 [快速开始](quick-start.md) 中的 GitHub 连接器方案或自定义存储。AI 在有实际工具权限的会话中依据战役入口进行完整恢复。普通游玩只运行必要的存档与投骰操作，检索按实际需要进行。

## 技术组成

- 原文与有效状态、隔离候选、真实选中回复及骰锁。
- 游戏与场外交流、重要记忆、分段历史、原子提交。
- 固定版本只读恢复、动态发现历史、连续完整正文交付。
- 轻量精准标题检索与自选文件全文定位。
- 通用存储接口、GitHub适配、合成演示及回归测试。
- 24项设计理由、匿名真实问题案例、专业主持方法与长期发展指导。

[架构](architecture.md) · [恢复](recovery.md) · [专业主持](game-mastering.md) · [设计理由](decisions.md) · [真实案例](case-studies.md) · [研究](research.md) · [维护](maintenance.md)

本仓库不包含私人战役记录或商业模组、规则正文。项目代码及自有文档采用 Apache-2.0。现为实验版本；结构测试与真实长期主持效果应分别评价。
