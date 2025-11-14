import { Controller, Get, Post, Body, Query, UseGuards, Request, UseInterceptors, UploadedFile } from '@nestjs/common'
import { FileInterceptor } from '@nestjs/platform-express'
import { PracticeService } from './practice.service'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'

@Controller('practice')
@UseGuards(JwtAuthGuard)
export class PracticeController {
  constructor(private readonly practiceService: PracticeService) {}

  @Post('records')
  createRecord(@Request() req, @Body() createPracticeDto: any) {
    return this.practiceService.createPracticeRecord({
      ...createPracticeDto,
      userId: req.user.id
    })
  }

  @Get('records')
  getRecords(@Request() req, @Query() query: { wordId?: string; practiceType?: string }) {
    return this.practiceService.getPracticeRecords({
      userId: req.user.id,
      ...query
    })
  }

  @Post('pronunciation')
  @UseInterceptors(FileInterceptor('audio'))
  async createPronunciationScore(
    @Request() req,
    @UploadedFile() audio: Express.Multer.File,
    @Body() data: { wordId: string }
  ) {
    // TODO: 实现音频文件上传和语音识别
    // 这里先返回模拟数据
    return this.practiceService.createPronunciationScore({
      userId: req.user.id,
      wordId: data.wordId,
      overallScore: Math.floor(Math.random() * 30) + 70,
      audioUrl: 'https://example.com/audio/test.wav',
      phonemeScores: [
        { phoneme: 'ə', score: 85, issues: [] },
        { phoneme: 'ˈkʌm', score: 78, issues: ['stress'] },
        { phoneme: 'plɪʃ', score: 82, issues: [] }
      ],
      feedback: ['注意重音位置', '发音清晰度良好']
    })
  }

  @Get('pronunciation')
  getPronunciationScores(@Request() req, @Query('wordId') wordId?: string) {
    return this.practiceService.getPronunciationScores(req.user.id, wordId)
  }
}