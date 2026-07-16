import { Profile } from '../../../../profiles/domain/entities/profile.entity';
import { ProfileMikroOrmEntity } from '../persistence/profile.mikroorm.entity';

export class ProfileMapper {
  public static toDomain(ormEntity: ProfileMikroOrmEntity): Profile {
    return Profile.fromPersistence({
      id: ormEntity.id,
      name: ormEntity.name,
      email: ormEntity.email,
      createdAt: ormEntity.createdAt,
    });
  }

  public static toPersistence(
    domainEntity: Partial<Profile>,
  ): ProfileMikroOrmEntity {
    const ormEntity = new ProfileMikroOrmEntity();
    if (domainEntity.id) ormEntity.id = domainEntity.id;
    if (domainEntity.name) ormEntity.name = domainEntity.name;
    if (domainEntity.email) ormEntity.email = domainEntity.email;
    if (domainEntity.createdAt) ormEntity.createdAt = domainEntity.createdAt;
    return ormEntity;
  }
}
