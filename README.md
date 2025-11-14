# AI单词学习系统

基于tips.txt中的详细提示词创建的AI驱动的英语单词学习平台。

## 项目架构

### 前端 (Next.js + TypeScript + Tailwind CSS)
- **位置**: `/frontend`
- **技术栈**: Next.js App Router, TypeScript, Tailwind CSS
- **功能**: 单词学习页面、听说读写练习、发音评分、SRS复习系统

### 后端 (NestJS + PostgreSQL + Redis)
- **位置**: `/backend`  
- **技术栈**: NestJS, TypeScript, PostgreSQL, Redis, pgvector
- **功能**: API服务、AI对话导师、发音评分、学习进度追踪

## 核心功能

### 1. 单词学习模块
- 音标与音频播放
- 例句与语境展示
- 同义词/反义词/联想词
- 听写练习
- 跟读发音评分

### 2. 听说读写练习
- **听**: 听写、语音转写、最小对立对识别
- **说**: 跟读打分、口语复述、角色扮演
- **读**: 语境阅读、词义消歧、近义词辨析
- **写**: 造句改写、语法反馈、主题写作

### 3. AI对话导师
- 个性化学习路径
- 实时错误纠正
- 渐进式难度调整
- 学习建议与反馈

### 4. SRS间隔重复算法
- 基于SM-2算法
- 个性化复习计划
- 错题本管理
- 学习进度追踪

## 技术特色

### AI能力集成
- **嵌入检索**: 词向量相似度搜索
- **对话生成**: 上下文感知的教学对话
- **发音评分**: 音素级别的发音评估
- **练习生成**: 个性化题目生成

### 语音技术
- **Web Audio API**: 音频录制与播放
- **Web Speech API**: 语音识别与合成
- **Whisper集成**: 高精度语音转文字
- **云TTS服务**: 自然语音合成

## 项目结构

```
ai/
├── frontend/                 # Next.js前端
│   ├── src/
│   │   ├── app/             # App Router页面
│   │   ├── components/      # React组件
│   │   ├── hooks/          # 自定义Hooks
│   │   ├── lib/            # 工具函数
│   │   └── types/          # TypeScript类型
│   ├── public/              # 静态资源
│   └── package.json
├── backend/                  # NestJS后端
│   ├── src/
│   │   ├── modules/         # 业务模块
│   │   ├── common/          # 公共组件
│   │   └── main.ts          # 入口文件
│   └── package.json
└── README.md
```

## 开发环境要求

- Node.js >= 18.0.0
- PostgreSQL >= 14
- Redis >= 6.0

## 快速开始

### 前端开发
```bash
cd frontend
npm install
npm run dev
```

### 后端开发
```bash
cd backend
npm install
npm run start:dev
```

## 核心API端点

- `GET /api/words?level=A2&limit=20` - 获取分级词汇
- `GET /api/words/{id}` - 获取单词详情
- `POST /api/study/record` - 提交练习结果
- `POST /api/srs/schedule` - 更新复习计划
- `POST /api/speech/score` - 发音评分
- `POST /api/chat/tutor` - AI对话导师

## AI集成服务

### 嵌入与检索
- 单词和例句的向量化
- 相似度搜索与推荐
- 语境匹配与扩展

### 对话系统
- 上下文感知的教学对话
- 错误模式识别与纠正
- 个性化学习建议

### 评分算法
- 发音多维度评分
- 写作质量评估
- 学习效果量化

## 部署说明

支持Vercel、Docker等多种部署方式，详见各子项目的部署文档。