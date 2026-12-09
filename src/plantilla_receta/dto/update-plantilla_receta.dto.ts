import { PartialType } from '@nestjs/mapped-types';
import { CreatePlantillaRecetaDto } from './create-plantilla_receta.dto.js';

export class UpdatePlantillaRecetaDto extends PartialType(CreatePlantillaRecetaDto) {}
