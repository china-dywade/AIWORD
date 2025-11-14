import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Word } from './entities/word.entity'

@Injectable()
export class WordsService {
  constructor(
    @InjectRepository(Word)
    private wordsRepository: Repository<Word>
  ) {}

  async findAll(options?: { level?: string; limit?: number; page?: number }): Promise<Word[]> {
    const query = this.wordsRepository.createQueryBuilder('word')
    
    if (options?.level) {
      query.where('word.level = :level', { level: options.level })
    }
    
    if (options?.limit) {
      query.take(options.limit)
    }
    
    if (options?.page && options?.limit) {
      query.skip((options.page - 1) * options.limit)
    }
    
    query.orderBy('word.frequency', 'DESC')
    
    return query.getMany()
  }

  async findOne(id: string): Promise<Word | null> {
    return this.wordsRepository.findOne({ where: { id } })
  }

  async findByText(text: string): Promise<Word | null> {
    return this.wordsRepository.findOne({ where: { text } })
  }

  async findSimilarWords(wordId: string, limit: number = 5): Promise<Word[]> {
    // TODO: 实现基于向量相似度的词汇推荐
    // 这里先用简单的随机推荐作为示例
    const currentWord = await this.findOne(wordId)
    if (!currentWord) return []

    return this.wordsRepository
      .createQueryBuilder('word')
      .where('word.id != :wordId', { wordId })
      .andWhere('word.level = :level', { level: currentWord.level })
      .orderBy('RANDOM()')
      .limit(limit)
      .getMany()
  }

  async searchWords(query: string): Promise<Word[]> {
    return this.wordsRepository
      .createQueryBuilder('word')
      .where('word.text ILIKE :query', { query: `%${query}%` })
      .orWhere('word.definitions::text ILIKE :query', { query: `%${query}%` })
      .limit(20)
      .getMany()
  }
}