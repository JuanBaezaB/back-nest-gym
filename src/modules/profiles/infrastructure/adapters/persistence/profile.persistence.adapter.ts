import { InjectRepository } from '@mikro-orm/nestjs';
import { EntityManager, EntityRepository } from '@mikro-orm/postgresql';
import { Injectable } from '@nestjs/common';
import { Profile } from 'src/modules/profiles/domain/entities/profile.entity';
import { ProfileRepositoryPort } from '../../../application/ports/out/profile.repository.port';
import { ProfileMapper } from '../mappers/profile.mapper';
import { ProfileMikroOrmEntity } from './profile.mikroorm.entity';

@Injectable()
export class ProfilePersistenceAdapter implements ProfileRepositoryPort {
  constructor(
    @InjectRepository(ProfileMikroOrmEntity)
    private readonly ProfileOrmRepository: EntityRepository<ProfileMikroOrmEntity>,
    private readonly em: EntityManager,
  ) {}

  save(Profile: Profile): Profile {
    const ormEntity = ProfileMapper.toPersistence(Profile);
    this.em.persist(ormEntity);
    return ProfileMapper.toDomain(ormEntity);
  }

  async findOneById(id: string): Promise<Profile | null> {
    const ormEntity = await this.ProfileOrmRepository.findOne({ id });
    return ormEntity ? ProfileMapper.toDomain(ormEntity) : null;
  }

  async findAll(): Promise<Profile[]> {
    const ormEntities = await this.ProfileOrmRepository.findAll();
    return ormEntities.map((Profile) => ProfileMapper.toDomain(Profile));
  }

  async update(id: string, Profile: Partial<Profile>): Promise<Profile | null> {
    const ormEntity = await this.ProfileOrmRepository.findOne({ id });
    if (!ormEntity) return null;

    const partial = ProfileMapper.toPersistence(Profile);

    this.em.assign(ormEntity, partial);

    return ProfileMapper.toDomain(ormEntity);
  }

  async deleteById(id: string): Promise<boolean> {
    const affected = await this.em.nativeDelete(ProfileMikroOrmEntity, { id });
    return affected > 0;
  }
}
