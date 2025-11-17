import { InjectRepository } from '@mikro-orm/nestjs';
import { EntityManager, EntityRepository } from '@mikro-orm/postgresql';
import { Injectable } from '@nestjs/common';
import { ExerciseRepositoryPort } from '../../../application/ports/out/exercise.repository.port';
import { Exercise } from '../../../domain/entities/exercise.entity';
import { ExerciseMapper } from '../mappers/exercise.mapper';
import { ExerciseMikroOrmEntity } from './exercise.mikroorm.entity';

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
    // Esta implementación asume que el Handler ya ha creado la
    // entidad ORM de Exercise con sus relaciones ORM anidadas.
    // Lo simplificaremos asumiendo que el 'em.persist' maneja
    // las entidades anidadas creadas por el handler.
    const ormEntity = this.em.getReference(ExerciseMikroOrmEntity, exercise.id);
    this.em.persist(ormEntity);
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
