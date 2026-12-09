import { Module } from '@nestjs/common';
import { PlantillaRecetaService } from './plantilla_receta.service.js';
import { PlantillaRecetaController } from './plantilla_receta.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Usuario } from '../usuarios/entities/usuario.entity.js';
import { AuthModule } from '../auth/auth.module.js';
import { PlantillaReceta } from './entities/plantilla_receta.entity.js';

@Module({
  controllers: [PlantillaRecetaController],
  providers: [PlantillaRecetaService],
  imports:[TypeOrmModule.forFeature([Usuario,PlantillaReceta]),AuthModule]
})
export class PlantillaRecetaModule {}
