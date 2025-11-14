import { Controller, Get, Post, Body, Query, UseGuards, Request } from '@nestjs/common'
import { AiService } from './ai.service'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'

@Controller('chat')
@UseGuards(JwtAuthGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('message')
  async sendMessage(
    @Request() req,
    @Body() messageDto: { 
      message: string
      wordId?: string
      context?: Record<string, any>
    }
  ) {
    return this.aiService.generateTutorResponse({
      userId: req.user.id,
      wordId: messageDto.wordId,
      userMessage: messageDto.message,
      context: messageDto.context
    })
  }

  @Get('history')
  getChatHistory(
    @Request() req,
    @Query('wordId') wordId?: string,
    @Query('limit') limit?: number
  ) {
    return this.aiService.getChatHistory(req.user.id, wordId, limit)
  }
}