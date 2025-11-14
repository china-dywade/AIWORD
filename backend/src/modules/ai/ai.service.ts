import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import OpenAI from 'openai'
import { ChatMessage } from './entities/chat-message.entity'

@Injectable()
export class AiService {
  private openai: OpenAI

  constructor(
    @InjectRepository(ChatMessage)
    private chatMessageRepository: Repository<ChatMessage>
  ) {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    })
  }

  async generateTutorResponse(options: {
    userId: string
    wordId?: string
    userMessage: string
    context?: Record<string, any>
  }): Promise<{
    message: string
    suggestions: string[]
    nextActions: string[]
  }> {
    const systemPrompt = `你是英语词汇学习导师。读取用户画像与最近练习记录，针对目标单词生成听说读写任务。
优先处理用户的错误类型，提供循序渐进的提示、对比示例和简洁的规则总结；所有反馈可操作、可量化。
避免一次输出过多信息，遵循"先练后讲"的节奏。`

    // 保存用户消息
    await this.saveMessage({
      userId: options.userId,
      wordId: options.wordId,
      role: 'user',
      content: options.userMessage,
      context: options.context
    })

    const response = await this.openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: options.userMessage }
      ],
      temperature: 0.7,
      max_tokens: 500
    })

    const assistantMessage = response.choices[0].message.content || ''

    // 保存助手回复
    await this.saveMessage({
      userId: options.userId,
      wordId: options.wordId,
      role: 'assistant',
      content: assistantMessage,
      context: options.context
    })

    return {
      message: assistantMessage,
      suggestions: this.extractSuggestions(assistantMessage),
      nextActions: this.generateNextActions(assistantMessage)
    }
  }

  async createEmbedding(text: string): Promise<number[]> {
    const response = await this.openai.embeddings.create({
      model: 'text-embedding-ada-002',
      input: text
    })

    return response.data[0].embedding
  }

  async transcribeAudio(audioBuffer: Buffer): Promise<string> {
    // 使用Whisper API进行语音识别
    const uint8Array = new Uint8Array(audioBuffer)
    const file = new File([uint8Array], 'audio.wav', { type: 'audio/wav' })
    const response = await this.openai.audio.transcriptions.create({
      file: file,
      model: 'whisper-1'
    })

    return response.text
  }

  private async saveMessage(data: {
    userId: string
    wordId?: string
    role: string
    content: string
    context?: Record<string, any>
  }): Promise<ChatMessage> {
    const message = this.chatMessageRepository.create(data)
    return this.chatMessageRepository.save(message)
  }

  private extractSuggestions(message: string): string[] {
    // 从AI回复中提取学习建议
    const suggestions: string[] = []
    
    // 简单的关键词匹配提取建议
    if (message.includes('发音')) {
      suggestions.push('注意发音的准确性')
    }
    if (message.includes('语调')) {
      suggestions.push('练习正确的语调')
    }
    if (message.includes('重音')) {
      suggestions.push('掌握正确的重音位置')
    }

    return suggestions.length > 0 ? suggestions : ['继续练习']
  }

  private generateNextActions(message: string): string[] {
    // 生成下一步学习行动建议
    const actions: string[] = []
    
    if (message.includes('听力')) {
      actions.push('进行听力练习')
    }
    if (message.includes('口语')) {
      actions.push('练习发音')
    }
    if (message.includes('阅读')) {
      actions.push('阅读相关例句')
    }
    if (message.includes('写作')) {
      actions.push('尝试造句练习')
    }

    return actions.length > 0 ? actions : ['继续学习']
  }

  async getChatHistory(userId: string, wordId?: string, limit: number = 50): Promise<ChatMessage[]> {
    const query = this.chatMessageRepository
      .createQueryBuilder('message')
      .where('message.userId = :userId', { userId })
      .orderBy('message.createdAt', 'DESC')
      .limit(limit)

    if (wordId) {
      query.andWhere('message.wordId = :wordId', { wordId })
    }

    return query.getMany()
  }
}