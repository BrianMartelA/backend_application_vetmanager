import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Usuario } from '../../usuarios/entities/usuario.entity.js';
import type { Relation } from 'typeorm';

@Entity()
export class PlantillaReceta {
  @PrimaryGeneratedColumn({ type: 'int' })
  id_plantilla_receta: number;

  @Column({ type: 'varchar', length: 255 })
  nombre: string;

  @Column({ type: 'varchar', length: 255 })
  dosis: string;

  @Column({ type: 'varchar', length: 255 })
  frecuencia: string;

  @Column({ type: 'varchar', length: 255 })
  duracion: string;

  @Column({ type: 'varchar', length: 255 })
  unidad_duracion: string;

  @Column({ type: 'text' })
  instrucciones: string;

  @Column({ type: 'int' })
  precio: number;

  @Column({ type: 'boolean' })
  antiparasitario: boolean;

  @ManyToOne(()=>Usuario,(usuario)=>usuario.plantillaReceta)
  @JoinColumn({name:'id_usuario'})
  usuario:Relation<Usuario>
}
