import { NestFactory } from '@nestjs/core';
import { ChatModule } from './chat.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(ChatModule);
  
  const configService = app.get(ConfigService);
  const port = configService.get<number>('CHAT_PORT', 4001);
  
  app.enableCors({
    origin: configService.get<string>('FRONTEND_URL', 'http://localhost:3000'),
    credentials: true,
  });
  
  await app.listen(port);
  console.log(`💬 Chirp Chat Service running on http://localhost:${port}`);
}

bootstrap();
