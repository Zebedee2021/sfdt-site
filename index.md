---
layout: home
hero:
  name: "SFDT"
  text: "变电站防汛数字孪生"
  tagline: 基于多源数据融合的变电站防汛数字孪生预警系统，集态势感知、智能预警、应急决策、演练复盘于一体
  image:
    src: /images/screenshots/08-situation-yellow.png
    alt: 防汛态势大屏
  actions:
    - theme: brand
      text: 在线演示
      link: https://zebedee2021.github.io/sfdt-demo/
    - theme: alt
      text: 学术资料
      link: /academic/
    - theme: alt
      text: 产品展示
      link: /product/

features:
  - icon: 🌍
    title: 数字地球
    details: 变电站地理分布总览，基于 Leaflet 地图的站点选择与一键导航
  - icon: 📊
    title: 防汛态势
    details: 雨量/水位/泵站实时监控，四级预警自动升级，排水收支动态趋势
  - icon: 🤖
    title: AI素材对比
    details: 按预警等级分类的AI场景素材管理，双通道融合可视化，SHAP可解释分析
  - icon: 🎯
    title: 决策辅助
    details: 情景预演模拟，What-If 参数推演，四级应急预案自动匹配
  - icon: 🔬
    title: 实验工台
    details: 批量工况生成器，LightGBM/模糊推理/融合算法对比验证平台
  - icon: ⚡
    title: 纯前端运行
    details: 所有算法引擎在浏览器端运行，无需后端服务，GitHub Pages 即可部署
---

<br/>

## 仓库导航

本项目采用标准科研多仓库架构：

| 仓库 | 可见性 | 说明 | 链接 |
|------|:------:|------|------|
| **sfdt-site** | Public | 项目主页（当前页面） | [GitHub](https://github.com/Zebedee2021/sfdt-site) |
| **sfdt-demo** | Public | 在线演示系统 | [访问](https://zebedee2021.github.io/sfdt-demo/) |
| **sfdt-core** | Private | 核心算法与应用源码 | [GitHub](https://github.com/Zebedee2021/sfdt-core) |
| **sfdt-data** | Private | 数据集与实验结果 | [GitHub](https://github.com/Zebedee2021/sfdt-data) |
