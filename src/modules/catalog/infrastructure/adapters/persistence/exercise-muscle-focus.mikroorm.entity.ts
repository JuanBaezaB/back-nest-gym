import { Entity, Enum, ManyToOne, PrimaryKey } from '@mikro-orm/core';
import { MuscleFocusRole } from '../../../domain/enums/muscle-focus-role.enum';
import { ExerciseMikroOrmEntity } from './exercise.mikroorm.entity';
import { MuscleGroupMikroOrmEntity } from './muscle-group.mikroorm.entity';

@Entity({ tableName: 'exercise_muscle_focus' })
export class ExerciseMuscleFocusMikroOrmEntity {
  @PrimaryKey({ type: 'uuid' })
  id: string;

  @ManyToOne(() => ExerciseMikroOrmEntity)
  exercise: ExerciseMikroOrmEntity;

  @ManyToOne(() => MuscleGroupMikroOrmEntity, { eager: true }) // Eager load
  muscleGroup: MuscleGroupMikroOrmEntity;

  @Enum(() => MuscleFocusRole)
  role: MuscleFocusRole;
}
