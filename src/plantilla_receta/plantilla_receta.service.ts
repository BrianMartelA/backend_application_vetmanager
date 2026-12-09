import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePlantillaRecetaDto } from './dto/create-plantilla_receta.dto.js';
import { UpdatePlantillaRecetaDto } from './dto/update-plantilla_receta.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { PlantillaReceta } from './entities/plantilla_receta.entity.js';
import { Repository } from 'typeorm';
import { Usuario } from '../usuarios/entities/usuario.entity.js';

@Injectable()
export class PlantillaRecetaService {
constructor(
  @InjectRepository(PlantillaReceta) private recetaPlantillaRepository:Repository<PlantillaReceta>
){}
  
  create(createPlantillaRecetaDto: CreatePlantillaRecetaDto,id_usuario:number) {
  const plantillaReceta = new PlantillaReceta();

  plantillaReceta.nombre = createPlantillaRecetaDto.nombre;
  plantillaReceta.dosis = createPlantillaRecetaDto.dosis;
  plantillaReceta.frecuencia = createPlantillaRecetaDto.frecuencia;
  plantillaReceta.duracion = createPlantillaRecetaDto.duracion;
  plantillaReceta.unidad_duracion =
    createPlantillaRecetaDto.unidad_duracion;
  plantillaReceta.instrucciones =
    createPlantillaRecetaDto.instrucciones;
  plantillaReceta.precio = createPlantillaRecetaDto.precio;
  plantillaReceta.antiparasitario =
    createPlantillaRecetaDto.antiparasitario;
  plantillaReceta.usuario = { idUsuario: id_usuario } as Usuario;

  return this.recetaPlantillaRepository.save(plantillaReceta);
  }

  findAll(negocioId:number) {
    return this.recetaPlantillaRepository.find({
      where:{usuario:{negocioId}}
    });
  }

  findOne(id: number) {
    return `This action returns a #${id} plantillaReceta`;
  }

  update(id: number, updatePlantillaRecetaDto: UpdatePlantillaRecetaDto) {
    return `This action updates a #${id} plantillaReceta`;
  }

  async remove(id: number) {
    const plantilla = await this.recetaPlantillaRepository.findOne({
      where:{id_plantilla_receta:id}
    }
    )
    if(!plantilla) throw new NotFoundException('plantilla no enocntrada')
    await this.recetaPlantillaRepository.remove(plantilla)
    return `Se elimino la plantilla #${id} `;
  }
}
