import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common'
import { WordsService } from './words.service'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'

@Controller('words')
@UseGuards(JwtAuthGuard)
export class WordsController {
  constructor(private readonly wordsService: WordsService) {}

  @Get()
  findAll(@Query() query: { level?: string; limit?: number; page?: number }) {
    return this.wordsService.findAll(query)
  }

  @Get('search')
  searchWords(@Query('q') query: string) {
    return this.wordsService.searchWords(query)
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.wordsService.findOne(id)
  }

  @Get(':id/similar')
  findSimilarWords(@Param('id') id: string, @Query('limit') limit?: number) {
    return this.wordsService.findSimilarWords(id, limit)
  }
}