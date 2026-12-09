import { IsBoolean, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreatePlantillaRecetaDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsString()
  dosis: string;

  @IsString()
  frecuencia: string;

  @IsString()
  duracion: string;

  @IsString()
  unidad_duracion: string;

  @IsString()
  instrucciones: string;

  @IsNumber()
  @IsNotEmpty()
  precio: number;

  @IsBoolean()
  antiparasitario: boolean;
}
