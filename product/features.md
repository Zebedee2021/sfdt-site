# 功能模块

## 五大功能模块

### 1. 数字地球

![数字地球](/images/screenshots/01-earth-overview.png)

变电站地理分布总览，基于 Leaflet 地图引擎：

- 站点标记与弹窗信息展示
- 一键切换当前监控站点
- 站点状态颜色编码（按预警等级）

![站点选择](/images/screenshots/02-earth-station-select.png)

---

### 2. 防汛态势（核心页面）

![防汛态势-黄色预警](/images/screenshots/08-situation-yellow.png)

实时数据监控大屏，集成全部关键指标：

- **雨量监测**: 实时降雨强度 + 24h累计 + 趋势图
- **水位监测**: 当前水位/最大容量/百分比 + 历史曲线
- **泵站状态**: 各泵运行/故障/待机状态 + 排水流量
- **排水收支**: 入水量 vs 排水量动态平衡趋势
- **边缘智能**: LightGBM评分 / 模糊推理 / 双通道融合仪表盘

![红色预警](/images/screenshots/10-situation-red.png)

![边缘智能详情](/images/screenshots/11-situation-edge-detail.png)

---

### 3. AI素材对比

![AI素材对比-橙色](/images/screenshots/13-comparison-orange.png)

按预警等级分类的 AI 场景素材管理：

- 四级预警场景图片自动匹配
- 双通道评分可视化对比
- SHAP 特征重要性可解释分析

![AI素材对比-红色](/images/screenshots/14-comparison-red.png)

---

### 4. 决策辅助

![决策辅助-结果](/images/screenshots/16-decision-v2-result.png)

智能决策支持与情景预演：

- 参数滑块调节，实时推演结果
- 四级应急预案自动匹配
- What-If 分析，多方案对比

![橙色应急预案](/images/screenshots/17-decision-orange-plan.png)

---

### 5. 实验工台

![实验工台-结果](/images/screenshots/19-experiment-results.png)

算法验证与批量实验平台：

- 参数范围自定义，批量工况生成
- LightGBM / 模糊推理 / 融合算法对比
- 结果统计与分布可视化

![实验工台-预览](/images/screenshots/20-experiment-preview.png)
