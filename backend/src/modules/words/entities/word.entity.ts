import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm'

@Entity('words')
@Index(['text'])
@Index(['level'])
@Index(['frequency'])
export class Word {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column({ unique: true })
  text: string

  @Column()
  partOfSpeech: string

  @Column()
  phonetic: string

  @Column({ type: 'int' })
  frequency: number

  @Column({ type: 'enum', enum: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] })
  level: string

  @Column({ nullable: true })
  audioUrl?: string

  @Column({ nullable: true })
  imageUrl?: string

  @Column({ type: 'jsonb', nullable: true })
  definitions?: Record<string, any>[]

  @Column({ type: 'jsonb', nullable: true })
  examples?: Record<string, any>[]

  @Column({ type: 'simple-array', nullable: true })
  tags?: string[]

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}