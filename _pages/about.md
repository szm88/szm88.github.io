---
permalink: /
title: "About me"
author_profile: true
lang: en-US
description: "Zhiming Sun, researcher at AutoNavi (Alibaba Group), Beijing. Research interests in embodied intelligence."
redirect_from:
  - /about/
  - /about.html
---

<p class="intro-role">Researcher · AutoNavi (Alibaba Group)</p>

I am **Zhiming Sun**, a researcher at **AutoNavi (Alibaba Group)**, based in Beijing, China.

My research interest is **embodied intelligence**: understanding how intelligent systems perceive their surroundings, take action, and learn through interaction with the physical world.

You can find my code and repositories on [GitHub](https://github.com/szm88), or contact me at [mingming.szm@autonavi.com](mailto:mingming.szm@autonavi.com).

## Research interests
{: #research}

**Embodied Intelligence / 具身智能**

My research focuses on:

- **Motion control & WBC:** quadruped and humanoid robots.
- **VLA & WAM:** legged humanoid robots and wheeled manipulators.

## Publications & projects
{: #publications}

<span id="projects"></span>

Listed by first release or publication date, newest first. Revision dates are noted separately.

### 2026

#### ABot-M0.5: Unified Mobility-and-Manipulation World Action Model
{: #abot-m05}

*Project contribution · Acknowledged contributor · First posted: 1 July 2026 · Revised: 6 July 2026*

<figure class="publication-figure">
  <a href="{{ '/images/publications/abot-m05-overview.png' | relative_url }}" target="_blank" rel="noopener" aria-label="View the ABot-M0.5 overview at full size">
    <img src="{{ '/images/publications/abot-m05-overview.png' | relative_url }}" alt="ABot-M0.5 overview showing three-stage training, video-to-action modeling, and real-world mobile manipulation tasks." width="1304" height="962" loading="lazy" decoding="async">
  </a>
  <figcaption>Model and task overview · AMAP CV Lab, <a href="https://arxiv.org/html/2607.00678v2#S1.F1">Figure 1 from the paper</a> (<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>). Click the image to view full size.</figcaption>
</figure>

A world action model for mobile manipulation, linking video prediction, intermediate latent actions, and robot controls to support long-horizon navigation and manipulation.

**My contribution:** data collection and processing, credited in the paper's acknowledgments.

[Paper](https://arxiv.org/abs/2607.00678) · [Code](https://github.com/amap-cvlab/ABot-Manipulation) · [Acknowledgments](https://arxiv.org/html/2607.00678v2#S7.SS0.SSS0.Px1)

#### ABot-Claw: A Foundation for Persistent, Cooperative, and Self-Evolving Robotic Agents
{: #abot-claw}

Dongjie Huo, Haoyun Liu, Guoqing Liu, Dekang Qi, **Zhiming Sun**, Maoguo Gao, Jianxin He, Yandan Yang, Xinyuan Chang, Feng Xiong, Xing Wei, Zhiheng Ma, Mu Xu.

*arXiv preprint · First posted: 11 April 2026 · Revised: 17 April 2026*

<figure class="publication-figure">
  <a href="{{ '/images/publications/abot-claw-architecture.png' | relative_url }}" target="_blank" rel="noopener" aria-label="View the ABot-Claw architecture at full size">
    <img src="{{ '/images/publications/abot-claw-architecture.png' | relative_url }}" alt="ABot-Claw system architecture connecting OpenClaw, robot embodiments, and perception, memory, and action services." width="1387" height="839" loading="lazy" decoding="async">
  </a>
  <figcaption>System architecture · <a href="https://arxiv.org/html/2604.10096v2">Figure 1 from the paper</a>. Click the image to view full size.</figcaption>
</figure>

An OpenClaw-based embodied agent system for long-horizon tasks and multi-robot collaboration, combining shared multimodal memory with VLAC feedback for task monitoring and correction.

**Author position:** 5th. **My contribution:** humanoid robot deployment, as recorded in the paper's contribution statement.

[Paper](https://arxiv.org/abs/2604.10096) · [Code](https://github.com/amap-cvlab/ABot-Claw) · [Contributions](https://arxiv.org/html/2604.10096v2#S6)

#### DRIVE-Nav: Directional Reasoning, Inspection, and Verification for Efficient Open-Vocabulary Navigation
{: #drive-nav}

Maoguo Gao, Zejun Zhu, **Zhiming Sun**, Zhengwei Ma, Longze Yuan, Zhongjing Ma, Zhigang Gao, Jinhui Zhang, Suli Zou.

*arXiv preprint · First posted: 30 March 2026 · Revised: 27 June 2026*

<figure class="publication-figure">
  <a href="{{ '/images/publications/drive-nav-pipeline.png' | relative_url }}" target="_blank" rel="noopener" aria-label="View the DRIVE-Nav pipeline at full size">
    <img src="{{ '/images/publications/drive-nav-pipeline.png' | relative_url }}" alt="DRIVE-Nav pipeline combining directional reasoning, visual inspection, cross-frame verification, and a local navigation policy." width="1600" height="900" loading="lazy" decoding="async">
  </a>
  <figcaption>Navigation pipeline · <a href="https://arxiv.org/html/2603.28691v2">Figure 2 from the paper</a>. Click the image to view full size.</figcaption>
</figure>

Open-vocabulary object navigation using directional reasoning, visual inspection, and cross-frame verification to find language-specified objects efficiently, with deployment on a physical humanoid robot.

**Author position:** 3rd. **Affiliation in this paper:** DeepBlue College.

[Paper](https://arxiv.org/abs/2603.28691) · [Full text](https://arxiv.org/html/2603.28691v2)

### 2017

#### A 2D Voronoi-Based Random Tree for Path Planning in Complicated 3D Environments
{: #voronoi-random-tree}

Zheng Fang, Chengzhi Luan, **Zhiming Sun**.

*IAS-14 (conference held in 2016) · Springer proceedings published: 11 February 2017 · pp. 433–445*

<figure class="publication-figure publication-figure--cover">
  <a href="{{ '/images/publications/ias14-proceedings-cover.jpg' | relative_url }}" target="_blank" rel="noopener" aria-label="View the IAS-14 proceedings cover at full size">
    <img src="{{ '/images/publications/ias14-proceedings-cover.jpg' | relative_url }}" alt="Cover of Intelligent Autonomous Systems 14, the Springer proceedings containing this chapter." width="640" height="970" loading="lazy" decoding="async">
  </a>
  <figcaption>IAS-14 proceedings cover (Springer, 2017) · <a href="https://link.springer.com/chapter/10.1007/978-3-319-48036-7_31">Publisher</a>.</figcaption>
</figure>

Path planning in complex 3D environments using a 2D Voronoi diagram to guide random-tree growth through narrow passages and rooms.

**Author position:** 3rd.

[Paper / DOI](https://doi.org/10.1007/978-3-319-48036-7_31)

## Contact
{: #contact}

For research discussions and professional inquiries, please contact me by email.

| | |
|:---|:---|
| **Email** | [mingming.szm@autonavi.com](mailto:mingming.szm@autonavi.com) |
| **Affiliation** | AutoNavi (Alibaba Group) |
| **Location** | Beijing, China |
| **GitHub** | [github.com/szm88](https://github.com/szm88) |

[中文简介]({{ '/zh/' | relative_url }})
