// 修复 crypto 未定义错误
import { randomUUID } from 'crypto';

// 为旧版本Node.js提供兼容性
global.crypto = {
  randomUUID: randomUUID
} as any;

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
