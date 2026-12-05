import { Module } from '@nestjs/common';
import { EmailService } from './email.service.js';
import { EmailController } from './email.controller.js';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  controllers: [EmailController],
  providers: [EmailService],
  imports:[AuthModule,ConfigModule],
  exports:[EmailService]
})
export class EmailModule {}
