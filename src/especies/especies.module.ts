import { Module } from '@nestjs/common';
import { EspeciesService } from './especies.service.js';
import { EspeciesController } from './especies.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Especy } from './entities/especy.entity.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  controllers: [EspeciesController],
  providers: [EspeciesService],
    imports:[AuthModule,TypeOrmModule.forFeature([Especy])]
  
})
export class EspeciesModule {}
