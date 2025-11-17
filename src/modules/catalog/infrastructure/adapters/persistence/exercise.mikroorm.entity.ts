import {
  Cascade,
  Collection,
  Entity,
  Enum,
  ManyToOne,
  OneToMany,
  PrimaryKey,
  Property,
} from '@mikro-orm/core';
import { ExerciseType } from '../../../domain/enums/exercise-type.enum';
import { MovementPattern } from '../../../domain/enums/movement-pattern.enum';
import { EquipmentMikroOrmEntity } from './equipment.mikroorm.entity';
import { ExerciseMuscleFocusMikroOrmEntity } from './exercise-muscle-focus.mikroorm.entity';

@Entity({ tableName: 'exercises' })
export class ExerciseMikroOrmEntity {
  @PrimaryKey({ type: 'uuid' })
  id: string;

  @Property()
  name: string;

  @Property({ type: 'text' })
  description: string;

  @Enum(() => ExerciseType)
  type: ExerciseType;

  @Enum(() => MovementPattern)
  movementPattern: MovementPattern;

  @ManyToOne(() => EquipmentMikroOrmEntity)
  equipment: EquipmentMikroOrmEntity;

  @OneToMany(
    () => ExerciseMuscleFocusMikroOrmEntity,
    (focus) => focus.exercise,
    { cascade: [Cascade.ALL], eager: true }, // Eager load
  )
  muscleFocus = new Collection<ExerciseMuscleFocusMikroOrmEntity>(this);

  @Property({ name: 'video_url', nullable: true })
  videoUrl?: string;
}
