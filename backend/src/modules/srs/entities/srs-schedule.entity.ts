import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, ManyToOne, JoinColumn } from 'typeorm'
import { User } from '../../users/entities/user.entity'
import { Word } from '../../words/entities/word.entity'

@Entity('srs_schedules')
@Index(['userId'])
@Index(['wordId'])
@Index(['nextReview'])
@Index(['userId', 'nextReview'])
export class SrsSchedule {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column()
  userId: string

  @Column()
  wordId: string

  @Column({ type: 'float', default: 2.5 })
  easeFactor: number

  @Column({ type: 'int', default: 0 })
  repetitions: number

  @Column({ type: 'int', default: 1 })
  interval: number

  @Column({ type: 'timestamp' })
  nextReview: Date

  @Column({ type: 'timestamp', nullable: true })
  lastReviewed?: Date

  @Column({ type: 'int', default: 0 })
  reviewCount: number

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date

  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user: User

  @ManyToOne(() => Word)
  @JoinColumn({ name: 'wordId' })
  word: Word
}