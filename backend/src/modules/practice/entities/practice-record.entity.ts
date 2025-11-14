import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, ManyToOne, JoinColumn } from 'typeorm'
import { User } from '../../users/entities/user.entity'
import { Word } from '../../words/entities/word.entity'

@Entity('practice_records')
@Index(['userId'])
@Index(['wordId'])
@Index(['practiceType'])
@Index(['createdAt'])
export class PracticeRecord {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column()
  userId: string

  @Column()
  wordId: string

  @Column({ type: 'enum', enum: ['listening', 'speaking', 'reading', 'writing'] })
  practiceType: string

  @Column({ type: 'int' })
  score: number

  @Column({ type: 'int' })
  duration: number

  @Column({ type: 'jsonb', nullable: true })
  mistakes?: string[]

  @Column({ type: 'jsonb', nullable: true })
  details?: Record<string, any>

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