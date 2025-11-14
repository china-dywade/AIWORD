import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { PracticeService } from './practice.service'
import { PracticeController } from './practice.controller'
import { PracticeRecord } from './entities/practice-record.entity'
import { PronunciationScore } from './entities/pronunciation-score.entity'

@Module({
  imports: [TypeOrmModule.forFeature([PracticeRecord, PronunciationScore])],
  controllers: [PracticeController],
  providers: [PracticeService]
})
export class PracticeModule {}