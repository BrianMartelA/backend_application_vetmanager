import { Body, Controller, Post } from '@nestjs/common';
import { EmailService } from './email.service.js';
import { sendEmailDto } from './dto/email.dto.js';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-guard.auth.js';

@Controller('email')
@UseGuards(JwtAuthGuard)
export class EmailController {
  constructor(private readonly emailService: EmailService) {}
  @Post('send')
  async sendMail(@Body()dto:sendEmailDto){
    await this.emailService.sendEmail(dto);
    return {message:'Email Sent Succesfully'};
  }
}
