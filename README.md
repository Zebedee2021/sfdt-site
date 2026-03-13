<div align="center">

<img src="https://img.shields.io/badge/SFDT-%E5%8F%98%E7%94%B5%E7%AB%99%E9%98%B2%E6%B1%9B%E6%95%B0%E5%AD%97%E5%AD%AA%E7%94%9F-00694a?style=for-the-badge" alt="SFDT" />

# sfdt-site

**变电站防汛数字孪生 -- 项目展示网站**

基于 [VitePress](https://vitepress.dev/) 构建，提供 **学术模式** 与 **产品模式** 双视角浏览

<br/>

<a href="https://zebedee2021.github.io/sfdt-site/"><img src="https://img.shields.io/badge/%E8%AE%BF%E9%97%AE%E7%BD%91%E7%AB%99-GitHub%20Pages-1890ff?style=flat-square" /></a>&nbsp;
<a href="https://zebedee2021.github.io/sfdt-demo/"><img src="https://img.shields.io/badge/%E5%9C%A8%E7%BA%BF%E6%BC%94%E7%A4%BA-sfdt--demo-1890ff?style=flat-square" /></a>&nbsp;
<img src="https://img.shields.io/badge/VitePress-1.6-646cff?style=flat-square&logo=vite&logoColor=white" />&nbsp;
<img src="https://img.shields.io/badge/Vue-3.5-42b883?style=flat-square&logo=vuedotjs&logoColor=white" />

</div>

<br/>

---

## 网站结构

```
首页
 ├── 学术模式                    # 面向论文审稿 / 学术交流
 │    ├── 论文概要                  摘要、关键词、研究亮点
 │    ├── 技术方法                  16维特征工程、双通道融合算法
 │    ├── 实验结果                  对比实验数据（96.5% 准确率）
 │    ├── 在线演示                  内嵌 iframe 交互验证
 │    └── 引用信息                  BibTeX / APA / GB/T 7714
 │
 └── 产品模式                    # 面向项目汇报 / 成果展示
      ├── 产品概览                  痛点分析、核心价值
      ├── 功能模块                  五大模块详细介绍
      ├── 技术架构                  四层架构、算法引擎、技术选型
      └── 系统截图                  22 张全模块截图展示
```

## 多仓库架构

| 仓库 | 可见性 | 说明 |
|:-----|:------:|:-----|
| [sfdt-core](https://github.com/Zebedee2021/sfdt-core) | Private | 核心算法源码，Git Submodule 引用 sfdt-data |
| [sfdt-data](https://github.com/Zebedee2021/sfdt-data) | Private | mock 数据集 + AI 场景素材 |
| [sfdt-demo](https://github.com/Zebedee2021/sfdt-demo) | Public | 在线演示 ([访问](https://zebedee2021.github.io/sfdt-demo/)) |
| **sfdt-site** | Public | 项目展示网站 ([访问](https://zebedee2021.github.io/sfdt-site/)) |

## 本地开发

```bash
npm install
npm run dev       # 启动开发服务器
npm run build     # 构建静态站点 → .vitepress/dist/
npm run preview   # 预览构建结果
```

## 部署

网站通过 `gh-pages` 分支部署至 GitHub Pages，构建产物提交到该分支后自动生效。

---

<div align="center">
<sub>MIT License</sub>
</div>
