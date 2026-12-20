import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { WordsModule } from './words/words.module.js';

@Module({
  imports: [WordsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
