import { ExerciseMuscleFocus } from '../../../domain/entities/exercise-muscle-focus.entity';
import { Exercise } from '../../../domain/entities/exercise.entity';
import { ExerciseMuscleFocusMikroOrmEntity } from '../persistence/exercise-muscle-focus.mikroorm.entity';
import { ExerciseMikroOrmEntity } from '../persistence/exercise.mikroorm.entity';
import { EquipmentMapper } from './equipment.mapper';
import { MuscleGroupMapper } from './muscle-group.mapper';

export class ExerciseMapper {
  private static muscleFocusToDomain(
    ormEntity: ExerciseMuscleFocusMikroOrmEntity,
  ): ExerciseMuscleFocus {
    return ExerciseMuscleFocus.fromPersistence({
      id: ormEntity.id,
      role: ormEntity.role,
      muscleGroup: MuscleGroupMapper.toDomain(ormEntity.muscleGroup),
    });
  }

  public static toDomain(ormEntity: ExerciseMikroOrmEntity): Exercise {
    return Exercise.fromPersistence({
      id: ormEntity.id,
      name: ormEntity.name,
      description: ormEntity.description,
      type: ormEntity.type,
      movementPattern: ormEntity.movementPattern,
      equipment: EquipmentMapper.toDomain(ormEntity.equipment),
      muscleFocus: ormEntity.muscleFocus
        .getItems()
        .map((item) => ExerciseMapper.muscleFocusToDomain(item)),
      videoUrl: ormEntity.videoUrl,
    });
  }

  // Nota: toPersistence es complejo aquí.
  // El Handler se encargará de crear las entidades ORM por separado
  // y el UoW las persistirá.
  public static toPersistence(
    domainEntity: Partial<Exercise>,
  ): ExerciseMikroOrmEntity {
    const ormEntity = new ExerciseMikroOrmEntity();
    if (domainEntity.id) ormEntity.id = domainEntity.id;
    if (domainEntity.name) ormEntity.name = domainEntity.name;
    if (domainEntity.description)
      ormEntity.description = domainEntity.description;
    if (domainEntity.type) ormEntity.type = domainEntity.type;
    if (domainEntity.movementPattern)
      ormEntity.movementPattern = domainEntity.movementPattern;
    if (domainEntity.videoUrl) ormEntity.videoUrl = domainEntity.videoUrl;

    // Las relaciones (equipment, muscleFocus) se manejarán en el Handler/Adapter
    // ya que necesitamos instancias de ORM, no de dominio.
    //
    return ormEntity;
  }
}
