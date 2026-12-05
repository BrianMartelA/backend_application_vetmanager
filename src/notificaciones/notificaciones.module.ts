import { Module } from '@nestjs/common';
import { NotificacionesService } from './notificaciones.service.js';
import { NotificacionesController } from './notificaciones.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Dueno } from '../duenos/entities/dueno.entity.js';
import { Notificaciones } from './entities/notificacione.entity.js';
import { Cita } from '../citas/entities/cita.entity.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  controllers: [NotificacionesController],
  providers: [NotificacionesService],
  imports:[AuthModule,TypeOrmModule.forFeature([Dueno,Notificaciones,Cita])]
})
export class NotificacionesModule {}
