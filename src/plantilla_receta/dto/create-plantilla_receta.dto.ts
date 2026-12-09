import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsString,
} from 'class-validator';

export class CreatePlantillaRecetaDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsString()
  @IsNotEmpty()
  dosis: string;

  @IsString()
  @IsNotEmpty()
  frecuencia: string;

  @IsString()
  @IsNotEmpty()
  duracion: string;

  @IsString()
  @IsNotEmpty()
  unidad_duracion: string;

  @IsString()
  @IsNotEmpty()
  instrucciones: string;

  @IsNumber()
  precio: number;

  @IsBoolean()
  antiparasitario: boolean;
}