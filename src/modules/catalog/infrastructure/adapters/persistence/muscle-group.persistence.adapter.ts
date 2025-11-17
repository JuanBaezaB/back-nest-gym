import { InjectRepository } from '@mikro-orm/nestjs';
import { EntityManager, EntityRepository } from '@mikro-orm/postgresql';
import { Injectable } from '@nestjs/common';
import { MuscleGroupRepositoryPort } from '../../../application/ports/out/muscle-group.repository.port';
import { MuscleGroup } from '../../../domain/entities/muscle-group.entity';
import { MuscleGroupMapper } from '../mappers/muscle-group.mapper';
import { MuscleGroupMikroOrmEntity } from './muscle-group.mikroorm.entity';

@Injectable()
export class MuscleGroupPersistenceAdapter
  implements MuscleGroupRepositoryPort
{
  constructor(
    @InjectRepository(MuscleGroupMikroOrmEntity)
    private readonly repository: EntityRepository<MuscleGroupMikroOrmEntity>,
    private readonly em: EntityManager,
  ) {}

  save(muscleGroup: MuscleGroup): MuscleGroup {
    const ormEntity = MuscleGroupMapper.toPersistence(muscleGroup);
    this.em.persist(ormEntity);
    return MuscleGroupMapper.toDomain(ormEntity);
  }

  async findOneById(id: string): Promise<MuscleGroup | null> {
    const ormEntity = await this.repository.findOne({ id });
    return ormEntity ? MuscleGroupMapper.toDomain(ormEntity) : null;
  }

  async findAll(): Promise<MuscleGroup[]> {
    const ormEntities = await this.repository.findAll();
    return ormEntities.map((ormEntity) =>
      MuscleGroupMapper.toDomain(ormEntity),
    );
  }
}
