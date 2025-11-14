import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, ManyToOne, JoinColumn } from 'typeorm'
import { User } from '../../users/entities/user.entity'
import { Word } from '../../words/entities/word.entity'

@Entity('pronunciation_scores')
@Index(['userId'])
@Index(['wordId'])
@Index(['createdAt'])
export class PronunciationScore {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column()
  userId: string

  @Column()
  wordId: string

  @Column({ type: 'int' })
  overallScore: number

  @Column({ type: 'jsonb', nullable: true })
  phonemeScores?: Record<string, any>[]

  @Column({ type: 'jsonb', nullable: true })
  feedback?: string[]

  @Column()
  audioUrl: string

  @Column({ type: 'jsonb', nullable: true })
  analysis?: Record<string, any>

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