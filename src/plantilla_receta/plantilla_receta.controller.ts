import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseIntPipe, Req } from '@nestjs/common';
import { PlantillaRecetaService } from './plantilla_receta.service.js';
import { CreatePlantillaRecetaDto } from './dto/create-plantilla_receta.dto.js';
import { UpdatePlantillaRecetaDto } from './dto/update-plantilla_receta.dto.js';
import { JwtAuthGuard } from '../auth/jwt-guard.auth.js';

@Controller('plantilla-receta')
@UseGuards(JwtAuthGuard)

export class PlantillaRecetaController {
  constructor(private readonly plantillaRecetaService: PlantillaRecetaService) {}

  @Post('/:id_usuario')
  create(
    @Body() createPlantillaRecetaDto: CreatePlantillaRecetaDto,
    @Req() req: any,) {
    const id_usuario = req.user.sub;

    return this.plantillaRecetaService.create(createPlantillaRecetaDto,id_usuario);
  }

  @Get()
  findAll(@Req() req: any) {
    return this.plantillaRecetaService.findAll(req.user.negocioId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.plantillaRecetaService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePlantillaRecetaDto: UpdatePlantillaRecetaDto) {
    return this.plantillaRecetaService.update(+id, updatePlantillaRecetaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.plantillaRecetaService.remove(+id);
  }
}
