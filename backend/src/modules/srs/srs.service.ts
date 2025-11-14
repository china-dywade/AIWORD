import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { SrsSchedule } from './entities/srs-schedule.entity'

@Injectable()
export class SrsService {
  private readonly SM2_PARAMS = {
    INITIAL_EASE: 2.5,
    MIN_EASE: 1.3,
    MAX_EASE: 2.5,
    INTERVAL_MULTIPLIERS: [1, 6, 12, 24, 48] // 天
  }

  constructor(
    @InjectRepository(SrsSchedule)
    private srsRepository: Repository<SrsSchedule>
  ) {}

  async getSchedule(userId: string): Promise<SrsSchedule[]> {
    return this.srsRepository.find({
      where: { userId },
      order: { nextReview: 'ASC' }
    })
  }

  async getTodayReview(userId: string): Promise<SrsSchedule[]> {
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    return this.srsRepository
      .createQueryBuilder('schedule')
      .where('schedule.userId = :userId', { userId })
      .andWhere('schedule.nextReview <= :tomorrow', { tomorrow })
      .orderBy('schedule.nextReview', 'ASC')
      .getMany()
  }

  async updateSchedule(userId: string, wordId: string, quality: number): Promise<SrsSchedule> {
    const schedule = await this.srsRepository.findOne({
      where: { userId, wordId }
    }) || this.createNewSchedule(userId, wordId)

    // SM-2算法核心逻辑
    const updatedSchedule = this.calculateSm2Interval(schedule, quality)
    
    await this.srsRepository.save(updatedSchedule)
    
    return updatedSchedule
  }

  private createNewSchedule(userId: string, wordId: string): SrsSchedule {
    const now = new Date()
    const nextReview = new Date(now)
    nextReview.setDate(nextReview.getDate() + 1)

    return this.srsRepository.create({
      userId,
      wordId,
      easeFactor: this.SM2_PARAMS.INITIAL_EASE,
      repetitions: 0,
      interval: 1,
      nextReview,
      reviewCount: 0
    })
  }

  private calculateSm2Interval(schedule: SrsSchedule, quality: number): SrsSchedule {
    let { easeFactor, repetitions, interval } = schedule

    if (quality >= 3) {
      if (repetitions === 0) {
        interval = 1
      } else if (repetitions === 1) {
        interval = 6
      } else {
        interval = Math.round(interval * easeFactor)
      }
      repetitions += 1
    } else {
      repetitions = 0
      interval = 1
    }

    // 调整难度系数
    easeFactor = Math.max(
      this.SM2_PARAMS.MIN_EASE,
      Math.min(
        this.SM2_PARAMS.MAX_EASE,
        easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
      )
    )

    const nextReview = new Date()
    nextReview.setDate(nextReview.getDate() + interval)

    return {
      ...schedule,
      easeFactor,
      repetitions,
      interval,
      nextReview,
      lastReviewed: new Date(),
      reviewCount: schedule.reviewCount + 1
    }
  }

  async getLearningStats(userId: string): Promise<{
    totalWords: number
    masteredWords: number
    learningWords: number
    newWords: number
    averageEaseFactor: number
  }> {
    const schedules = await this.getSchedule(userId)
    
    const totalWords = schedules.length
    const masteredWords = schedules.filter(s => s.repetitions >= 5).length
    const learningWords = schedules.filter(s => s.repetitions > 0 && s.repetitions < 5).length
    const newWords = schedules.filter(s => s.repetitions === 0).length
    const averageEaseFactor = schedules.length > 0 
      ? schedules.reduce((sum, s) => sum + s.easeFactor, 0) / schedules.length
      : 0

    return {
      totalWords,
      masteredWords,
      learningWords,
      newWords,
      averageEaseFactor: Math.round(averageEaseFactor * 100) / 100
    }
  }
}