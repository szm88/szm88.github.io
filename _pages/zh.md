---
permalink: /zh/
title: "个人简介"
author_profile: true
author: zhiming_zh
lang: zh-CN
description: "Zhiming Sun，高德（阿里巴巴集团）研究员，研究方向为具身智能，常驻北京。"
---

<p class="intro-role">研究员 · 高德（阿里巴巴集团）</p>

我是 **Zhiming Sun**，目前在**高德（阿里巴巴集团）**从事研究工作，常驻北京。

我的研究兴趣是**具身智能**：智能系统如何感知周围环境、执行行动，并在与物理世界的交互中学习。

你可以通过 [GitHub](https://github.com/szm88) 查看我的代码与仓库，也可以通过 [mingming.szm@autonavi.com](mailto:mingming.szm@autonavi.com) 与我联系。

## 研究兴趣
{: #research}

**具身智能 / Embodied Intelligence**

我主要关注以下研究方向：

- **运动控制与 WBC：**四足机器人与人形机器人。
- **VLA 与 WAM：**足式人形机器人与轮臂机器人。

## 论文与项目
{: #publications}

<span id="projects"></span>

按首次公开或正式出版时间从新到旧排列，修订日期单独注明。

### 2026

#### ABot-M0.5: Unified Mobility-and-Manipulation World Action Model
{: #abot-m05}

*项目贡献 · 论文致谢 · 首次公开：2026 年 7 月 1 日 · 修订：2026 年 7 月 6 日*

<figure class="publication-figure">
  <a href="{{ '/images/publications/abot-m05-overview.png' | relative_url }}" target="_blank" rel="noopener" aria-label="查看 ABot-M0.5 总览原图">
    <img src="{{ '/images/publications/abot-m05-overview.png' | relative_url }}" alt="ABot-M0.5 总览：三阶段训练、从视频到动作的建模流程，以及实机移动操作任务。" width="1304" height="962" loading="lazy" decoding="async">
  </a>
  <figcaption>模型与任务总览 · AMAP CV Lab，<a href="https://arxiv.org/html/2607.00678v2#S1.F1">论文原图 1</a>（<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>）。点击图片查看大图。</figcaption>
</figure>

统一移动与操作的世界动作模型（WAM），将视频预测、中间潜在动作与机器人控制结合，面向长时序导航与操作任务。

**本人贡献：**数据采集与处理，已在论文致谢中列明。

[论文](https://arxiv.org/abs/2607.00678) · [代码](https://github.com/amap-cvlab/ABot-Manipulation) · [论文致谢](https://arxiv.org/html/2607.00678v2#S7.SS0.SSS0.Px1)

#### ABot-Claw: A Foundation for Persistent, Cooperative, and Self-Evolving Robotic Agents
{: #abot-claw}

Dongjie Huo, Haoyun Liu, Guoqing Liu, Dekang Qi, **Zhiming Sun**, Maoguo Gao, Jianxin He, Yandan Yang, Xinyuan Chang, Feng Xiong, Xing Wei, Zhiheng Ma, Mu Xu。

*arXiv 预印本 · 首次上传：2026 年 4 月 11 日 · 修订：2026 年 4 月 17 日*

<figure class="publication-figure">
  <a href="{{ '/images/publications/abot-claw-architecture.png' | relative_url }}" target="_blank" rel="noopener" aria-label="查看 ABot-Claw 系统架构原图">
    <img src="{{ '/images/publications/abot-claw-architecture.png' | relative_url }}" alt="ABot-Claw 系统架构：连接 OpenClaw、不同机器人本体，以及感知、记忆和动作服务。" width="1387" height="839" loading="lazy" decoding="async">
  </a>
  <figcaption>系统架构 · <a href="https://arxiv.org/html/2604.10096v2">论文原图 1</a>。点击图片查看大图。</figcaption>
</figure>

基于 OpenClaw 的具身智能体系统，面向长期任务与多机器人协作，通过共享多模态记忆和 VLAC 反馈闭环实现任务监测与纠错。

**作者位次：**第 5 作者。**本人贡献：**人形机器人部署，见论文贡献说明。

[论文](https://arxiv.org/abs/2604.10096) · [代码](https://github.com/amap-cvlab/ABot-Claw) · [贡献说明](https://arxiv.org/html/2604.10096v2#S6)

#### DRIVE-Nav: Directional Reasoning, Inspection, and Verification for Efficient Open-Vocabulary Navigation
{: #drive-nav}

Maoguo Gao, Zejun Zhu, **Zhiming Sun**, Zhengwei Ma, Longze Yuan, Zhongjing Ma, Zhigang Gao, Jinhui Zhang, Suli Zou。

*arXiv 预印本 · 首次上传：2026 年 3 月 30 日 · 修订：2026 年 6 月 27 日*

<figure class="publication-figure">
  <a href="{{ '/images/publications/drive-nav-pipeline.png' | relative_url }}" target="_blank" rel="noopener" aria-label="查看 DRIVE-Nav 导航流程原图">
    <img src="{{ '/images/publications/drive-nav-pipeline.png' | relative_url }}" alt="DRIVE-Nav 导航流程：结合方向推理、视觉观察、跨帧验证与局部导航策略。" width="1600" height="900" loading="lazy" decoding="async">
  </a>
  <figcaption>导航流程 · <a href="https://arxiv.org/html/2603.28691v2">论文原图 2</a>。点击图片查看大图。</figcaption>
</figure>

研究开放词汇目标导航，通过方向推理、视觉观察与跨帧验证，提高机器人寻找语言指定物体的效率，并完成人形机器人实机验证。

**作者位次：**第 3 作者。**论文署名单位：**DeepBlue College。

[论文](https://arxiv.org/abs/2603.28691) · [全文](https://arxiv.org/html/2603.28691v2)

### 2017

#### A 2D Voronoi-Based Random Tree for Path Planning in Complicated 3D Environments
{: #voronoi-random-tree}

Zheng Fang, Chengzhi Luan, **Zhiming Sun**。

*IAS-14（会议于 2016 年召开）· Springer 论文集出版：2017 年 2 月 11 日 · 第 433–445 页*

<figure class="publication-figure publication-figure--cover">
  <a href="{{ '/images/publications/ias14-proceedings-cover.jpg' | relative_url }}" target="_blank" rel="noopener" aria-label="查看 IAS-14 论文集封面大图">
    <img src="{{ '/images/publications/ias14-proceedings-cover.jpg' | relative_url }}" alt="收录本论文的 Springer《Intelligent Autonomous Systems 14》论文集封面。" width="640" height="970" loading="lazy" decoding="async">
  </a>
  <figcaption>IAS-14 论文集封面（Springer，2017）· <a href="https://link.springer.com/chapter/10.1007/978-3-319-48036-7_31">出版社页面</a>。</figcaption>
</figure>

研究复杂三维环境中的路径规划，利用二维 Voronoi 图引导随机树生长，寻找穿过狭窄通道与房间的可行路径。

**作者位次：**第 3 作者。

[论文 / DOI](https://doi.org/10.1007/978-3-319-48036-7_31)

## 联系方式
{: #contact}

欢迎就研究问题与专业交流通过邮件联系。

| | |
|:---|:---|
| **邮箱** | [mingming.szm@autonavi.com](mailto:mingming.szm@autonavi.com) |
| **机构** | 高德（阿里巴巴集团） / AutoNavi (Alibaba Group) |
| **所在地** | 中国 · 北京 |
| **GitHub** | [github.com/szm88](https://github.com/szm88) |

[English version]({{ '/' | relative_url }})
