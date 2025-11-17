import { InjectRepository } from '@mikro-orm/nestjs';
import { EntityManager, EntityRepository } from '@mikro-orm/postgresql';
import { Injectable } from '@nestjs/common';
import { EquipmentRepositoryPort } from '../../../application/ports/out/equipment.repository.port';
import { Equipment } from '../../../domain/entities/equipment.entity';
import { EquipmentMapper } from '../mappers/equipment.mapper';
import { EquipmentMikroOrmEntity } from './equipment.mikroorm.entity';

@Injectable()
export class EquipmentPersistenceAdapter implements EquipmentRepositoryPort {
  constructor(
    @InjectRepository(EquipmentMikroOrmEntity)
    private readonly repository: EntityRepository<EquipmentMikroOrmEntity>,
    private readonly em: EntityManager,
  ) {}

  save(equipment: Equipment): Equipment {
    const ormEntity = EquipmentMapper.toPersistence(equipment);
    this.em.persist(ormEntity);
    return EquipmentMapper.toDomain(ormEntity);
  }

  async findOneById(id: string): Promise<Equipment | null> {
    const ormEntity = await this.repository.findOne({ id });
    return ormEntity ? EquipmentMapper.toDomain(ormEntity) : null;
  }

  async findAll(): Promise<Equipment[]> {
    const ormEntities = await this.repository.findAll();
    return ormEntities.map((item) => EquipmentMapper.toDomain(item));
  }
}
