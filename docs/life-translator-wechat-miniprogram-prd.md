# 《人生翻译官》微信小程序完整 PRD 与技术方案 V1.0

> 副标题：看见自己，理解自己，成为自己。

## 1. 文档目标

本文档用于指导《人生翻译官》微信小程序 V1.0 的产品设计、技术架构、页面原型、数据库建模与开发落地。V1.0 的核心目标不是先实现复杂功能，而是先搭建一个可上线、可迭代、可验证商业模式的最小可行产品（MVP）。

## 2. 产品定位

《人生翻译官》是一个以星象学、心理学与成长体系为入口的个人成长陪伴平台，帮助用户认识自己、管理情绪、理解关系并规划人生。

### 2.1 核心价值

- **情绪觉察**：帮助用户记录当下情绪，并识别情绪背后的真实需求。
- **人生复盘**：通过成长记录与人生地图，让用户看见长期选择模式。
- **AI 陪伴**：提供 24 小时可用的成长顾问，给予结构化分析与行动建议。
- **星象入口**：以本命盘、人格优势、关系模式等内容提升初始吸引力。

### 2.2 产品边界

V1.0 不做医疗诊断、心理治疗、投资建议或命运决定论表达。所有 AI 输出必须以“成长建议、觉察提示、陪伴式分析”为定位，避免绝对化判断。

## 3. 用户画像

### 3.1 核心用户

- 年龄：20～40 岁。
- 性别：女性为主。
- 人群：内容创作者、自由职业者、情感困惑人群、成长型用户。

### 3.2 关键痛点

| 场景 | 典型问题 | 产品响应 |
| --- | --- | --- |
| 情绪问题 | 焦虑、内耗、迷茫 | 情绪记录 + AI 情绪来源分析 + 行动建议 |
| 感情问题 | 分手、复合、暧昧 | AI 成长顾问 + 关系模式分析 |
| 人生问题 | 事业方向、财富规划、自我成长 | 人生地图 + 月度报告 + 成长档案 |

## 4. V1.0 功能范围

### 4.1 功能优先级

| 优先级 | 功能 | 说明 |
| --- | --- | --- |
| P0 | 微信登录 | 获取 openid，建立用户身份。 |
| P0 | 首页 | 展示今日能量卡、今日成长建议、快捷入口。 |
| P0 | 情绪记录 | 用户输入事件并选择情绪，AI 输出情绪分析。 |
| P0 | AI 成长顾问 | 支持用户与 AI 进行成长陪伴式对话。 |
| P1 | 人生地图 | 以节点形式记录财富、爱情、自由、责任等人生主题选择。 |
| P1 | 星象档案 | 录入出生日期、时间、地点，生成基础本命盘分析。 |
| P1 | 会员系统 | 普通、月会员、年度会员的权益控制。 |
| P2 | 月度报告 | 汇总情绪记录、成长主题与 AI 建议。 |

### 4.2 V1.0 不包含

- 多人社区与评论。
- 复杂占星排盘算法自研。
- 线下咨询师预约。
- 用户之间的关系匹配。

## 5. 信息架构

```text
人生翻译官小程序
├── 首页
│   ├── 用户信息
│   ├── 今日能量卡
│   ├── 今日成长建议
│   └── 快捷入口
├── 情绪记录
│   ├── 新增记录
│   ├── AI 分析结果
│   └── 历史记录
├── 人生地图
│   ├── 人生主题节点
│   ├── 选择记录
│   └── 轨迹图
├── 星象档案
│   ├── 出生信息录入
│   └── 本命盘分析
├── AI 成长顾问
│   ├── 聊天窗口
│   └── 会话历史
├── 月度报告
└── 我的
    ├── 会员状态
    ├── 成长档案
    └── 设置
```

## 6. 页面原型结构图

### 6.1 首页

```text
┌────────────────────────────┐
│ 头像 昵称                  │
│ 连续签到 7 天              │
├────────────────────────────┤
│ 今日能量卡                 │
│ 关键词：沉淀               │
│ 提醒：有些答案不在外界... │
├────────────────────────────┤
│ 今日成长建议               │
│ 一句话提醒                 │
│ 觉察问题                   │
│ 行动建议                   │
├────────────────────────────┤
│ 今日状态   情绪记录        │
│ 人生地图   月度报告        │
└────────────────────────────┘
```

### 6.2 情绪记录页

```text
┌────────────────────────────┐
│ 今天发生了什么？           │
│ [多行输入框]               │
├────────────────────────────┤
│ 选择情绪                   │
│ 开心 生气 焦虑 难过 平静   │
├────────────────────────────┤
│ [生成 AI 分析]             │
├────────────────────────────┤
│ 情绪来源                   │
│ 潜在需求                   │
│ 改善建议                   │
└────────────────────────────┘
```

### 6.3 人生地图页

```text
┌────────────────────────────┐
│ 人生轨迹图                 │
│ 出生 ─ 财富 ─ 爱情 ─ 自由 │
│        │       │       │   │
│      责任    梦想    权力  │
├────────────────────────────┤
│ 当前节点：自由             │
│ 选择 A：稳定安全           │
│ 选择 B：探索未知           │
│ 选择 C：为关系妥协         │
└────────────────────────────┘
```

### 6.4 星象档案页

```text
┌────────────────────────────┐
│ 出生日期                   │
│ 出生时间                   │
│ 出生地点                   │
├────────────────────────────┤
│ [生成本命盘分析]           │
├────────────────────────────┤
│ 人格 / 优势 / 弱点         │
│ 成长课题 / 感情模式        │
│ 财富模式                   │
└────────────────────────────┘
```

### 6.5 AI 成长顾问页

```text
┌────────────────────────────┐
│ AI 成长顾问                │
├────────────────────────────┤
│ 用户：我最近很焦虑         │
│ AI：我先帮你拆解...        │
├────────────────────────────┤
│ [输入框]             发送  │
└────────────────────────────┘
```

## 7. 核心用户流程

### 7.1 首次进入

```text
进入小程序 → 微信授权登录 → 完善昵称头像 → 首页 → 选择快捷入口
```

### 7.2 情绪记录流程

```text
首页 → 情绪记录 → 输入事件 → 选择情绪 → 调用 AI → 展示分析 → 保存记录
```

### 7.3 AI 成长顾问流程

```text
首页 → AI 成长顾问 → 输入问题 → 校验会员额度 → 调用 AI → 返回分析 → 保存会话
```

### 7.4 会员转化流程

```text
用户触达额度限制 → 展示权益对比 → 选择月会员/年会员 → 微信支付 → 更新会员状态
```

## 8. AI 输出规范

### 8.1 情绪分析 Prompt 模板

```text
你是一个温和、理性、支持性的成长陪伴顾问。
请基于用户输入的事件和情绪，输出三部分内容：
1. 情绪来源：解释用户为什么可能产生这种情绪。
2. 潜在需求：指出情绪背后未被满足的心理需求。
3. 改善建议：给出一个今天就能执行的小行动。
要求：
- 不做医疗诊断。
- 不使用绝对化表达。
- 语气温柔、具体、可执行。
用户事件：{{content}}
用户情绪：{{emotion}}
```

### 8.2 成长顾问 Prompt 模板

```text
你是《人生翻译官》的 AI 成长顾问。
请用陪伴式、非评判、结构化的方式回应用户。
输出结构：
- 当前问题
- 可能的核心原因
- 你可以觉察的问题
- 今天可以尝试的一个行动
安全规则：
- 不提供医疗诊断、法律结论或投资建议。
- 遇到自伤、自杀、暴力等高风险内容时，优先引导用户联系紧急救援和身边可信任的人。
用户输入：{{message}}
```

### 8.3 今日成长建议 Prompt 模板

```text
请为用户生成今日成长建议，包含：
- 今日关键词：2～4 个字。
- 一句话提醒：不超过 30 字。
- 一个觉察问题：以问句呈现。
- 一个行动建议：今天可以完成。
用户最近情绪记录：{{recent_emotions}}
用户成长档案：{{growth_profile}}
```

## 9. 数据库 ER 图

```mermaid
erDiagram
    users ||--o{ emotion_records : creates
    users ||--o{ growth_records : owns
    users ||--o{ ai_conversations : starts
    users ||--o{ life_map_choices : makes
    users ||--o| astrology_profiles : has
    users ||--o{ payments : pays
    memberships ||--o{ payments : purchased_by

    users {
        bigint id PK
        varchar openid UK
        varchar nickname
        varchar avatar
        datetime create_time
        datetime vip_expire
        varchar membership_level
    }

    emotion_records {
        bigint id PK
        bigint user_id FK
        text content
        varchar emotion
        json ai_analysis
        datetime create_time
    }

    growth_records {
        bigint id PK
        bigint user_id FK
        varchar title
        text content
        varchar source_type
        datetime create_time
    }

    ai_conversations {
        bigint id PK
        bigint user_id FK
        varchar title
        datetime create_time
        datetime update_time
    }

    ai_messages {
        bigint id PK
        bigint conversation_id FK
        varchar role
        text content
        datetime create_time
    }

    life_map_choices {
        bigint id PK
        bigint user_id FK
        varchar node_key
        varchar choice_key
        json result_snapshot
        datetime create_time
    }

    astrology_profiles {
        bigint id PK
        bigint user_id FK
        date birth_date
        time birth_time
        varchar birth_place
        json natal_chart_summary
        datetime create_time
        datetime update_time
    }

    memberships {
        bigint id PK
        varchar level
        int daily_ai_quota
        decimal price
        int duration_days
    }

    payments {
        bigint id PK
        bigint user_id FK
        bigint membership_id FK
        varchar trade_no
        decimal amount
        varchar status
        datetime create_time
    }
```

## 10. 数据表设计

### 10.1 users

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | BIGINT PK | 用户 ID。 |
| openid | VARCHAR(64) UNIQUE | 微信 openid。 |
| nickname | VARCHAR(64) | 用户昵称。 |
| avatar | VARCHAR(512) | 用户头像 URL。 |
| create_time | DATETIME | 创建时间。 |
| vip_expire | DATETIME | 会员到期时间。 |
| membership_level | VARCHAR(32) | free、monthly、yearly。 |

### 10.2 emotion_records

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | BIGINT PK | 记录 ID。 |
| user_id | BIGINT FK | 用户 ID。 |
| content | TEXT | 用户输入事件。 |
| emotion | VARCHAR(32) | 开心、生气、焦虑、难过、平静等。 |
| ai_analysis | JSON | AI 输出的情绪来源、潜在需求、改善建议。 |
| create_time | DATETIME | 创建时间。 |

### 10.3 growth_records

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | BIGINT PK | 记录 ID。 |
| user_id | BIGINT FK | 用户 ID。 |
| title | VARCHAR(128) | 成长记录标题。 |
| content | TEXT | 成长内容。 |
| source_type | VARCHAR(32) | emotion、chat、life_map、monthly_report。 |
| create_time | DATETIME | 创建时间。 |

### 10.4 ai_conversations 与 ai_messages

| 表 | 说明 |
| --- | --- |
| ai_conversations | 保存一次 AI 成长顾问会话。 |
| ai_messages | 保存会话中的用户消息与 AI 回复。 |

### 10.5 life_map_choices

用于保存用户在人生地图中的节点选择与结果快照，便于后续生成轨迹图和月度复盘。

### 10.6 astrology_profiles

用于保存出生信息与生成后的本命盘摘要。V1.0 可以先保存 AI 摘要，后续再接入专业排盘 API。

## 11. 会员系统

| 会员类型 | 价格 | AI 对话额度 | 主要权益 |
| --- | --- | --- | --- |
| 普通用户 | 0 元 | 每日 3 次 | 首页、情绪记录、基础 AI 分析。 |
| 月会员 | 39 元 | 每日 50 次 | 月度报告、成长档案、更多 AI 对话。 |
| 年度会员 | 299 元 | 不限制或高额度 | 全部功能、优先体验新功能。 |

> 说明：即使年度会员标注“不限制”，后端也建议设置技术上限，防止接口滥用和成本失控。

## 12. 技术架构

### 12.1 推荐架构

```text
微信小程序前端
    ↓
腾讯云 CloudBase / API 网关
    ↓
NestJS 或 FastAPI 服务
    ↓
MySQL + Redis
    ↓
AI 模型供应商 API
```

### 12.2 技术选型

| 层级 | 推荐方案 | 说明 |
| --- | --- | --- |
| 前端 | 微信小程序原生 WXML/WXSS/JavaScript | 与微信生态兼容度最高。 |
| 后端 | NestJS | 适合模块化、鉴权、支付、任务队列。 |
| 数据库 | MySQL | 适合业务数据与会员订单。 |
| 缓存 | Redis | 保存 AI 额度、会话限流、热点配置。 |
| 部署 | 腾讯云 CloudBase | 直接对接微信生态，部署门槛低。 |
| AI 接口 | OpenAI、DeepSeek、通义千问、Gemini | 通过统一 AI Provider 层接入，便于切换供应商。 |

## 13. API 设计草案

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| POST | /auth/wechat-login | 微信登录，换取 openid 并创建用户。 |
| GET | /home/today | 获取今日能量卡与成长建议。 |
| POST | /emotions | 创建情绪记录并触发 AI 分析。 |
| GET | /emotions | 获取情绪记录列表。 |
| POST | /ai/conversations | 创建 AI 成长顾问会话。 |
| POST | /ai/conversations/:id/messages | 发送消息并获取 AI 回复。 |
| GET | /life-map | 获取人生地图节点和用户轨迹。 |
| POST | /life-map/choices | 提交人生地图选择。 |
| POST | /astrology/profile | 保存出生信息并生成星象档案。 |
| GET | /membership | 获取当前会员状态和权益。 |
| POST | /payments/wechat | 发起微信支付。 |
| POST | /payments/wechat/callback | 微信支付回调。 |

## 14. 微信开发者工具项目目录结构

```text
life-translator-miniprogram/
├── miniprogram/
│   ├── app.js
│   ├── app.json
│   ├── app.wxss
│   ├── pages/
│   │   ├── home/
│   │   │   ├── index.wxml
│   │   │   ├── index.wxss
│   │   │   ├── index.js
│   │   │   └── index.json
│   │   ├── emotion/
│   │   ├── life-map/
│   │   ├── astrology/
│   │   ├── advisor/
│   │   ├── report/
│   │   └── mine/
│   ├── components/
│   │   ├── energy-card/
│   │   ├── growth-advice/
│   │   └── quota-banner/
│   ├── services/
│   │   ├── request.js
│   │   ├── auth.js
│   │   ├── emotion.js
│   │   ├── advisor.js
│   │   └── membership.js
│   ├── utils/
│   └── assets/
├── cloudfunctions/
│   └── api-proxy/
└── project.config.json
```

## 15. 后端项目目录结构（NestJS 推荐）

```text
life-translator-api/
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   ├── modules/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── home/
│   │   ├── emotions/
│   │   ├── ai/
│   │   ├── life-map/
│   │   ├── astrology/
│   │   ├── membership/
│   │   └── payments/
│   ├── common/
│   │   ├── guards/
│   │   ├── interceptors/
│   │   └── filters/
│   └── infrastructure/
│       ├── database/
│       ├── redis/
│       └── ai-providers/
├── prisma/ 或 migrations/
└── package.json
```

## 16. 开发里程碑

| 阶段 | 周期 | 交付物 |
| --- | --- | --- |
| 第 1 周 | 产品与设计 | PRD、页面原型、接口清单、数据库 ER 图。 |
| 第 2 周 | 基础工程 | 小程序工程、后端工程、登录、用户表。 |
| 第 3 周 | 核心功能 | 首页、情绪记录、AI 分析、AI 顾问。 |
| 第 4 周 | 商业化与上线 | 会员额度、支付、部署、审核材料。 |
| 第 5 周 | 优化 | 月度报告、人生地图第一版、埋点与反馈。 |

## 17. 微信部署流程

1. 注册微信公众平台小程序账号并获取 AppID。
2. 下载并安装微信开发者工具。
3. 创建小程序项目，项目名称填写“人生翻译官”。
4. 开通云开发环境，建议命名为 `cloud-prod`。
5. 部署后端服务到腾讯云 CloudBase、云托管或独立云服务器。
6. 配置小程序合法域名、业务域名与服务器域名。
7. 在开发者工具中完成真机调试与体验版测试。
8. 上传代码到微信后台。
9. 提交审核并根据反馈修改。
10. 审核通过后发布上线。

## 18. 风险与合规

### 18.1 内容合规

- 避免宣称“预测命运”“保证复合”“保证发财”。
- 星象内容应表达为“自我理解工具”，而不是决定论。
- AI 内容需增加免责声明：内容仅供个人成长参考，不替代专业心理咨询、医疗、法律或财务建议。

### 18.2 AI 安全

- 对自伤、自杀、暴力等高风险输入设置安全策略。
- 对用户隐私数据进行最小化存储。
- AI Prompt 中明确禁止医疗诊断和绝对化结论。

### 18.3 成本控制

- 普通用户每日 3 次 AI 对话。
- 会员用户也应设置合理频率限制。
- Redis 记录每日额度与限流状态。

## 19. 验收标准

### 19.1 首页

- 用户登录后可看到头像、昵称、连续签到天数。
- 今日能量卡展示关键词与提醒。
- 今日成长建议包含一句话提醒、觉察问题、行动建议。
- 四个快捷入口可正常跳转。

### 19.2 情绪记录

- 用户可输入事件并选择情绪。
- 点击生成后可看到 AI 分析。
- 分析内容保存到数据库。

### 19.3 AI 成长顾问

- 用户可发送消息并收到 AI 回复。
- 普通用户超过每日 3 次后提示升级会员。
- 会话历史可被保存和查询。

### 19.4 会员系统

- 可展示普通、月会员、年度会员权益。
- 支付成功后更新会员状态。
- 会员额度按等级生效。

## 20. V1.0 推荐结论

V1.0 应优先完成“首页 + 情绪记录 + AI 成长顾问 + 基础会员额度”。星象模块和人生地图可以作为增强功能逐步上线。产品不应被定义为单纯“星座运势”，而应明确定位为：

> 情绪觉察 + 人生复盘 + AI 陪伴 + 成长系统。

这样既能保留星座入口的吸引力，又能建立更长期、更稳健的个人成长产品价值。
