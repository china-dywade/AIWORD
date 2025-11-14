# AI单词学习系统 - 技术架构文档

## 1. 系统架构概览

### 1.1 架构设计原则
- **微服务架构**: 前后端分离，独立部署扩展
- **云原生设计**: 容器化部署，弹性伸缩
- **数据驱动**: 用户行为数据指导产品优化
- **AI优先**: AI能力深度集成，不是简单附加
- **安全优先**: 安全设计贯穿整个开发周期

### 1.2 技术栈选择

#### 前端技术栈
```
Next.js 14+ (App Router) - React全栈框架
TypeScript 5+ - 类型安全
Tailwind CSS 3+ - 原子化CSS
Zustand - 轻量级状态管理
Framer Motion - 动画库
Lucide React - 图标库
```

#### 后端技术栈
```
NestJS 10+ - 企业级Node.js框架
TypeScript 5+ - 类型安全
PostgreSQL 14+ - 关系型数据库
Redis 6+ - 缓存与消息队列
pgvector - PostgreSQL向量扩展
```

#### AI服务栈
```
OpenAI API - GPT模型与嵌入
Whisper API - 语音转文字
云TTS服务 - 文字转语音
Pinecone/pgvector - 向量数据库
```

## 2. 系统架构图

```
┌─────────────────────────────────────────────────────────────┐
│                        前端层                                │
├─────────────────┬─────────────────┬───────────────────────────┤
│   Next.js App   │   Static CDN    │    PWA Service Worker   │
│   (Vercel)      │   (Images)      │    (Offline Cache)      │
└─────────────────┴─────────────────┴───────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      API网关层                              │
├─────────────────┬─────────────────┬───────────────────────────┤
│   Rate Limit    │   Auth Check    │    Load Balance         │
│   (Cloudflare)  │   (JWT)         │    (Nginx)              │
└─────────────────┴─────────────────┴───────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      应用服务层                             │
├─────────────────┬─────────────────┬───────────────────────────┤
│   NestJS API    │   WebSocket     │    File Upload          │
│   (Docker)      │   (Socket.io)   │    (Multer)             │
└─────────────────┴─────────────────┴───────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      数据存储层                             │
├─────────────────┬─────────────────┬───────────────────────────┤
│   PostgreSQL    │     Redis       │    Object Storage       │
│   (主数据库)     │   (缓存队列)     │    (文件存储)            │
└─────────────────┴─────────────────┴───────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                       AI服务层                              │
├─────────────────┬─────────────────┬───────────────────────────┤
│   OpenAI GPT    │    Whisper      │    Vector DB              │
│   (对话生成)     │   (语音识别)     │   (语义搜索)              │
└─────────────────┴─────────────────┴───────────────────────────┘
```

## 3. 前端架构设计

### 3.1 Next.js App Router结构
```
frontend/src/
├── app/                    # App Router页面
│   ├── (auth)/            # 认证相关页面
│   │   ├── login/         # 登录页
│   │   └── register/      # 注册页
│   ├── (main)/            # 主要功能页面
│   │   ├── dashboard/     # 学习概览
│   │   ├── words/         # 单词学习
│   │   ├── practice/      # 练习模块
│   │   ├── review/        # 复习任务
│   │   └── profile/       # 个人中心
│   ├── api/               # API路由
│   └── layout.tsx         # 根布局
├── components/            # React组件
│   ├── ui/               # 基础UI组件
│   ├── words/            # 单词相关组件
│   ├── practice/         # 练习组件
│   └── common/           # 公共组件
├── hooks/                 # 自定义Hooks
├── lib/                   # 工具函数
├── stores/                # Zustand状态管理
└── types/                 # TypeScript类型
```

### 3.2 核心组件设计

#### 单词学习组件
```typescript
// components/words/WordCard.tsx
interface WordCardProps {
  word: Word;
  onPronounce: (audioUrl: string) => void;
  onExample: (example: Example) => void;
  onPractice: (type: PracticeType) => void;
}

export const WordCard: React.FC<WordCardProps> = ({
  word,
  onPronounce,
  onExample,
  onPractice
}) => {
  // 组件实现
};
```

#### 发音评分组件
```typescript
// components/practice/PronunciationScorer.tsx
interface PronunciationScorerProps {
  word: string;
  onScore: (score: PronunciationScore) => void;
}

export const PronunciationScorer: React.FC<PronunciationScorerProps> = ({
  word,
  onScore
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  
  // 录音和评分逻辑
};
```

### 3.3 状态管理设计

#### 用户状态
```typescript
// stores/userStore.ts
interface UserState {
  user: User | null;
  preferences: UserPreferences;
  progress: UserProgress;
  actions: {
    login: (credentials: LoginCredentials) => Promise<void>;
    updatePreferences: (preferences: UserPreferences) => void;
    updateProgress: (progress: Partial<UserProgress>) => void;
  };
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      preferences: defaultPreferences,
      progress: defaultProgress,
      actions: {
        login: async (credentials) => {
          const user = await authAPI.login(credentials);
          set({ user });
        },
        updatePreferences: (preferences) => {
          set({ preferences });
        },
        updateProgress: (progress) => {
          set({ progress: { ...get().progress, ...progress } });
        }
      }
    }),
    {
      name: 'user-storage',
      partialize: (state) => ({ 
        user: state.user,
        preferences: state.preferences 
      })
    }
  )
);
```

## 4. 后端架构设计

### 4.1 NestJS模块结构
```
backend/src/
├── modules/               # 业务模块
│   ├── auth/             # 认证授权
│   ├── users/            # 用户管理
│   ├── words/            # 词汇管理
│   ├── practice/         # 练习模块
│   ├── srs/              # SRS算法
│   ├── speech/           # 语音处理
│   └── ai/               # AI服务
├── common/                # 公共模块
│   ├── guards/           # 守卫
│   ├── interceptors/     # 拦截器
│   ├── pipes/            # 管道
│   └── decorators/       # 装饰器
├── config/                # 配置管理
└── main.ts                # 应用入口
```

### 4.2 核心服务设计

#### 单词服务
```typescript
// modules/words/words.service.ts
@Injectable()
export class WordsService {
  constructor(
    @InjectRepository(Word)
    private wordsRepository: Repository<Word>,
    @InjectRepository(Example)
    private examplesRepository: Repository<Example>,
    private vectorService: VectorService,
    private cacheService: CacheService
  ) {}

  async getWordsByLevel(level: CEFRLevel, limit: number): Promise<Word[]> {
    const cacheKey = `words:level:${level}:limit:${limit}`;
    const cached = await this.cacheService.get<Word[]>(cacheKey);
    
    if (cached) return cached;

    const words = await this.wordsRepository.find({
      where: { level },
      take: limit,
      order: { frequency: 'DESC' }
    });

    await this.cacheService.set(cacheKey, words, 3600);
    return words;
  }

  async getWordWithDetails(id: string): Promise<WordDetail> {
    const word = await this.wordsRepository.findOne({
      where: { id },
      relations: ['examples', 'pronunciations', 'relationships']
    });

    if (!word) throw new NotFoundException('Word not found');

    // 获取相似词汇
    const similarWords = await this.vectorService.findSimilarWords(word.text, 5);

    return {
      ...word,
      similarWords,
      practiceHistory: await this.getPracticeHistory(id)
    };
  }
}
```

#### SRS服务
```typescript
// modules/srs/srs.service.ts
@Injectable()
export class SrsService {
  private readonly SM2_PARAMS = {
    INITIAL_EASE: 2.5,
    MIN_EASE: 1.3,
    MAX_EASE: 2.5,
    INTERVAL_MULTIPLIERS: [1, 6, 12, 24, 48] // 天
  };

  constructor(
    @InjectRepository(SrsSchedule)
    private srsRepository: Repository<SrsSchedule>,
    private eventEmitter: EventEmitter2
  ) {}

  async updateSchedule(userId: string, wordId: string, quality: number): Promise<SrsSchedule> {
    const schedule = await this.srsRepository.findOne({
      where: { userId, wordId }
    }) || this.createNewSchedule(userId, wordId);

    // SM-2算法核心逻辑
    const updatedSchedule = this.calculateSm2Interval(schedule, quality);
    
    await this.srsRepository.save(updatedSchedule);
    
    // 触发学习进度更新事件
    this.eventEmitter.emit('srs.updated', {
      userId,
      wordId,
      schedule: updatedSchedule
    });

    return updatedSchedule;
  }

  private calculateSm2Interval(schedule: SrsSchedule, quality: number): SrsSchedule {
    let { easeFactor, repetitions, interval } = schedule;

    if (quality >= 3) {
      if (repetitions === 0) {
        interval = 1;
      } else if (repetitions === 1) {
        interval = 6;
      } else {
        interval = Math.round(interval * easeFactor);
      }
      repetitions += 1;
    } else {
      repetitions = 0;
      interval = 1;
    }

    // 调整难度系数
    easeFactor = Math.max(
      this.SM2_PARAMS.MIN_EASE,
      Math.min(
        this.SM2_PARAMS.MAX_EASE,
        easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
      )
    );

    const nextReview = new Date();
    nextReview.setDate(nextReview.getDate() + interval);

    return {
      ...schedule,
      easeFactor,
      repetitions,
      interval,
      nextReview
    };
  }
}
```

## 5. AI集成架构

### 5.1 向量嵌入服务
```typescript
// modules/ai/vector.service.ts
@Injectable()
export class VectorService {
  constructor(
    private openAIService: OpenAIService,
    @InjectRepository(WordEmbedding)
    private embeddingRepository: Repository<WordEmbedding>
  ) {}

  async generateWordEmbedding(word: string, context?: string): Promise<number[]> {
    const text = context ? `${word}: ${context}` : word;
    return await this.openAIService.createEmbedding(text);
  }

  async findSimilarWords(word: string, limit: number = 5): Promise<WordSimilarity[]> {
    const embedding = await this.generateWordEmbedding(word);
    
    const similarWords = await this.embeddingRepository
      .createQueryBuilder('embedding')
      .select([
        'embedding.wordId',
        'embedding.word',
        'embedding.embedding <-> :queryEmbedding as similarity'
      ])
      .where('embedding.word != :word')
      .orderBy('similarity', 'ASC')
      .limit(limit)
      .setParameters({
        queryEmbedding: JSON.stringify(embedding),
        word
      })
      .getRawMany();

    return similarWords.map(item => ({
      wordId: item.wordId,
      word: item.word,
      similarity: 1 - item.similarity
    }));
  }
}
```

### 5.2 AI对话服务
```typescript
// modules/ai/chat.service.ts
@Injectable()
export class ChatService {
  private readonly SYSTEM_PROMPT = `你是英语词汇学习导师。读取用户画像与最近练习记录，针对目标单词生成听说读写任务。
优先处理用户的错误类型，提供循序渐进的提示、对比示例和简洁的规则总结；所有反馈可操作、可量化。
避免一次输出过多信息，遵循"先练后讲"的节奏。`;

  constructor(
    private openAIService: OpenAIService,
    private userService: UserService,
    private studyService: StudyService
  ) {}

  async generateTutorResponse(
    userId: string,
    wordId: string,
    userMessage: string,
    context?: ChatContext
  ): Promise<TutorResponse> {
    const [user, word, recentRecords] = await Promise.all([
      this.userService.getUserProfile(userId),
      this.wordsService.getWord(wordId),
      this.studyService.getRecentRecords(userId, 10)
    ]);

    const prompt = this.buildTutorPrompt(user, word, recentRecords, userMessage, context);
    
    const response = await this.openAIService.chatCompletion({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: this.SYSTEM_PROMPT },
        { role: 'user', content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 500
    });

    return {
      message: response.choices[0].message.content,
      suggestions: this.extractSuggestions(response.choices[0].message.content),
      nextActions: this.generateNextActions(word, userMessage)
    };
  }

  private buildTutorPrompt(
    user: UserProfile,
    word: Word,
    recentRecords: StudyRecord[],
    userMessage: string,
    context?: ChatContext
  ): string {
    return `
用户画像:
- CEFR等级: ${user.cefrLevel}
- 学习目标: ${user.learningGoals.join(', ')}
- 薄弱点: ${user.weakPoints.join(', ')}

目标单词: ${word.text} (${word.partOfSpeech})
词义: ${word.definitions.map(d => d.meaning).join(', ')}

最近练习记录:
${recentRecords.map(record => 
  `- ${record.word}: ${record.practiceType} - ${record.score}/5`
).join('\n')}

用户消息: ${userMessage}

上下文: ${context ? JSON.stringify(context) : '无'}

请提供针对性的学习指导和练习建议。
`;
  }
}
```

## 6. 数据流设计

### 6.1 学习流程数据流
```
用户选择单词 → 获取单词详情 → 展示学习内容
    ↓
进行练习 → 记录练习结果 → 更新SRS计划
    ↓
AI分析 → 生成反馈 → 个性化建议
    ↓
更新用户画像 → 调整难度 → 推荐新内容
```

### 6.2 发音评分数据流
```
录音开始 → 音频预处理 → 特征提取
    ↓
语音转文字 → 文本对比 → 音素分析
    ↓
多维度评分 → 错误定位 → 改进建议
    ↓
存储评分记录 → 更新学习进度 → 生成报告
```

## 7. 性能优化策略

### 7.1 前端优化
- **代码分割**: 按路由和组件懒加载
- **图片优化**: WebP格式、响应式图片
- **缓存策略**: 浏览器缓存、Service Worker
- **预加载**: 关键资源预加载

### 7.2 后端优化
- **数据库优化**: 索引优化、查询优化
- **缓存策略**: Redis缓存、CDN缓存
- **连接池**: 数据库连接池管理
- **异步处理**: 消息队列处理耗时任务

### 7.3 AI服务优化
- **缓存机制**: 相似查询结果缓存
- **批量处理**: 批量API调用减少延迟
- **降级策略**: AI服务不可用时降级处理
- **限流控制**: API调用频率限制

## 8. 安全架构

### 8.1 认证授权
- **JWT认证**: 无状态认证机制
- **角色权限**: RBAC权限控制
- **API限流**: 防止恶意调用
- **CORS配置**: 跨域请求控制

### 8.2 数据安全
- **数据加密**: 敏感数据加密存储
- **传输加密**: HTTPS强制使用
- **输入验证**: 严格的数据验证
- **SQL注入防护**: 参数化查询

### 8.3 隐私保护
- **数据最小化**: 只收集必要数据
- **用户控制**: 数据查看、修改、删除权限
- **匿名化处理**: 分析数据匿名化
- **合规遵循**: GDPR、CCPA等法规遵循

## 9. 监控与运维

### 9.1 应用监控
- **性能监控**: 响应时间、错误率监控
- **业务监控**: 用户行为、学习效果跟踪
- **日志管理**: 结构化日志收集分析
- **告警机制**: 异常自动告警通知

### 9.2 基础设施监控
- **服务器监控**: CPU、内存、磁盘使用率
- **数据库监控**: 连接数、查询性能
- **网络监控**: 带宽使用、网络延迟
- **服务健康**: 服务可用性检查

## 10. 扩展性设计

### 10.1 水平扩展
- **无状态服务**: 服务无状态化设计
- **数据库分片**: 数据分片策略
- **负载均衡**: 多层负载均衡
- **CDN加速**: 全球内容分发

### 10.2 垂直扩展
- **模块化设计**: 功能模块独立部署
- **服务拆分**: 按业务领域拆分服务
- **技术栈升级**: 平滑的技术升级策略
- **容量规划**: 基于增长的容量规划