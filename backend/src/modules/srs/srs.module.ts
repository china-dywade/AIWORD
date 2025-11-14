import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { SrsService } from './srs.service'
import { SrsController } from './srs.controller'
import { SrsSchedule } from './entities/srs-schedule.entity'

@Module({
  imports: [TypeOrmModule.forFeature([SrsSchedule])],
  controllers: [SrsController],
  providers: [SrsService]
})
export class SrsModule {}