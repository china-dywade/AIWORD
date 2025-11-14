import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { PracticeRecord } from './entities/practice-record.entity'
import { PronunciationScore } from './entities/pronunciation-score.entity'

@Injectable()
export class PracticeService {
  constructor(
    @InjectRepository(PracticeRecord)
    private practiceRecordRepository: Repository<PracticeRecord>,
    @InjectRepository(PronunciationScore)
    private pronunciationScoreRepository: Repository<PronunciationScore>
  ) {}

  async createPracticeRecord(data: {
    userId: string
    wordId: string
    practiceType: string
    score: number
    duration: number
    mistakes?: string[]
    details?: Record<string, any>
  }): Promise<PracticeRecord> {
    const record = this.practiceRecordRepository.create(data)
    return this.practiceRecordRepository.save(record)
  }

  async getPracticeRecords(options: {
    userId?: string
    wordId?: string
    practiceType?: string
    limit?: number
  }): Promise<PracticeRecord[]> {
    const query = this.practiceRecordRepository.createQueryBuilder('record')
    
    if (options.userId) {
      query.where('record.userId = :userId', { userId: options.userId })
    }
    
    if (options.wordId) {
      query.andWhere('record.wordId = :wordId', { wordId: options.wordId })
    }
    
    if (options.practiceType) {
      query.andWhere('record.practiceType = :practiceType', { practiceType: options.practiceType })
    }
    
    query.orderBy('record.createdAt', 'DESC')
    
    if (options.limit) {
      query.limit(options.limit)
    }
    
    return query.getMany()
  }

  async createPronunciationScore(data: {
    userId: string
    wordId: string
    overallScore: number
    phonemeScores?: Record<string, any>[]
    feedback?: string[]
    audioUrl: string
    analysis?: Record<string, any>
  }): Promise<PronunciationScore> {
    const score = this.pronunciationScoreRepository.create(data)
    return this.pronunciationScoreRepository.save(score)
  }

  async getPronunciationScores(userId: string, wordId?: string): Promise<PronunciationScore[]> {
    const query = this.pronunciationScoreRepository.createQueryBuilder('score')
      .where('score.userId = :userId', { userId })
    
    if (wordId) {
      query.andWhere('score.wordId = :wordId', { wordId })
    }
    
    query.orderBy('score.createdAt', 'DESC')
    
    return query.getMany()
  }
}