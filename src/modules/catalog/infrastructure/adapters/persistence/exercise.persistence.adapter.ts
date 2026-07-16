import { InjectRepository } from '@mikro-orm/nestjs';
import { EntityManager, EntityRepository } from '@mikro-orm/postgresql';
import { Injectable } from '@nestjs/common';
import { ExerciseRepositoryPort } from '../../../application/ports/out/exercise.repository.port';
import { Exercise } from '../../../domain/entities/exercise.entity';
import { ExerciseMapper } from '../mappers/exercise.mapper';
import { EquipmentMikroOrmEntity } from './equipment.mikroorm.entity';
import { ExerciseMuscleFocusMikroOrmEntity } from './exercise-muscle-focus.mikroorm.entity';
import { ExerciseMikroOrmEntity } from './exercise.mikroorm.entity';
import { MuscleGroupMikroOrmEntity } from './muscle-group.mikroorm.entity';

@Injectable()
export class ExercisePersistenceAdapter implements ExerciseRepositoryPort {
  constructor(
    @InjectRepository(ExerciseMikroOrmEntity)
    private readonly repository: EntityRepository<ExerciseMikroOrmEntity>,
    private readonly em: EntityManager,
  ) {}

  // El "save" es complejo debido a las relaciones.
  // El Handler se encargará de crear la entidad ORM.
  // Este método solo la persiste.
  save(exercise: Exercise): Exercise {
    // 1. Convertir datos primitivos del Root (usando el Mapper estático existente)
    const exerciseOrm = ExerciseMapper.toPersistence(exercise);

    // 2. Gestionar Relación con Equipment (Many-to-One)
    // Usamos getReference: crea un proxy con el ID, no hace SELECT a la BD.
    exerciseOrm.equipment = this.em.getReference(
      EquipmentMikroOrmEntity,
      exercise.equipment.id,
    );

    // 3. Gestionar Colección Anidada (One-to-Many) - ExerciseMuscleFocus
    // Mapeamos manualmente las entidades hijas porque requieren referencias al padre y a otros catálogos
    for (const focus of exercise.muscleFocus) {
      const ormFocus = this.em.create(ExerciseMuscleFocusMikroOrmEntity, {
        id: focus.id,
        exercise: exerciseOrm,
        muscleGroup: this.em.getReference(
          MuscleGroupMikroOrmEntity,
          focus.muscleGroup.id,
        ),
        role: focus.role,
      });
      exerciseOrm.muscleFocus.add(ormFocus);
      this.em.persist(ormFocus);
    }

    this.em.persist(exerciseOrm);

    return exercise;
  }

  async findOneById(id: string): Promise<Exercise | null> {
    const ormEntity = await this.repository.findOne(
      { id },
      { populate: ['equipment', 'muscleFocus.muscleGroup'] },
    );
    return ormEntity ? ExerciseMapper.toDomain(ormEntity) : null;
  }

  async findAll(): Promise<Exercise[]> {
    const ormEntities = await this.repository.findAll({
      populate: ['equipment', 'muscleFocus.muscleGroup'],
    });
    return ormEntities.map((item) => ExerciseMapper.toDomain(item));
  }
}
