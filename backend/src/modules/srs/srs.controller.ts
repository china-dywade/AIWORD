import { Controller, Get, Post, Body, Param, UseGuards, Request } from '@nestjs/common'
import { SrsService } from './srs.service'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'

@Controller('srs')
@UseGuards(JwtAuthGuard)
export class SrsController {
  constructor(private readonly srsService: SrsService) {}

  @Get('schedule/:userId')
  getSchedule(@Param('userId') userId: string) {
    return this.srsService.getSchedule(userId)
  }

  @Get('review/today/:userId')
  getTodayReview(@Param('userId') userId: string) {
    return this.srsService.getTodayReview(userId)
  }

  @Post('schedule')
  updateSchedule(@Request() req, @Body() updateDto: { wordId: string; quality: number }) {
    return this.srsService.updateSchedule(req.user.id, updateDto.wordId, updateDto.quality)
  }

  @Get('stats/:userId')
  getLearningStats(@Param('userId') userId: string) {
    return this.srsService.getLearningStats(userId)
  }
}