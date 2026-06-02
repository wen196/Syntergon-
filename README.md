# 人生翻译官

> 看见自己，理解自己，成为自己。

人生翻译官是一个「星象 + 成长陪伴 + AI分析」微信小程序 V1.0 原型，核心不是单纯看运势，而是围绕情绪觉察、人生复盘、AI陪伴和成长档案搭建长期产品系统。

## 已实现功能

- 首页：用户信息、连续签到、今日能量卡、今日成长建议、四宫格快捷入口。
- 情绪记录：事件输入、情绪选择、AI 分析情绪来源 / 潜在需求 / 改善建议。
- 人生地图：出生、自我、爱情、财富、自由节点，以及岔路选择交互。
- 星象分析：出生信息录入，生成成长画像。
- AI成长顾问：对话式陪伴与建议。
- 我的：月度报告预览、成长统计、会员方案。
- 云函数：用户初始化与 AI 分析函数骨架。
- 数据库：MySQL schema 与微信云数据库集合映射建议。

## 技术栈

- 微信小程序：WXML / WXSS / JavaScript。
- 微信云开发 CloudBase：云函数 + 云数据库。
- AI：V1.0 使用本地规则引擎模拟，后续可替换为 OpenAI / DeepSeek / 通义千问 / Gemini。

## 微信开发者工具运行

1. 打开微信开发者工具。
2. 导入本仓库目录。
3. 将 `project.config.json` 里的 `appid` 从 `touristappid` 替换成你的小程序 AppID。
4. 创建云环境 `cloud-prod`，或在 `miniprogram/app.js` 中替换为你的环境 ID。
5. 上传并部署 `cloudfunctions/userInit` 与 `cloudfunctions/aiAnalyze`。
6. 编译运行小程序。

## 目录结构

```text
cloudfunctions/          云函数
  aiAnalyze/             AI分析函数
  userInit/              用户初始化函数
database/schema.sql      MySQL数据表参考
docs/PRD.md              V1.0产品需求与页面结构
miniprogram/             微信小程序源码
  pages/                 首页、情绪、地图、星象、顾问、我的
  utils/ai.js            V1.0 AI mock/rule engine
project.config.json      微信开发者工具项目配置
```

## 产品文档

完整 PRD、页面原型结构、技术架构与迭代建议见 [`docs/PRD.md`](docs/PRD.md)。
