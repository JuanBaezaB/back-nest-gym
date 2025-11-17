import { MuscleGroup } from '../../../domain/entities/muscle-group.entity';
import { MuscleGroupMikroOrmEntity } from '../persistence/muscle-group.mikroorm.entity';

export class MuscleGroupMapper {
  public static toDomain(ormEntity: MuscleGroupMikroOrmEntity): MuscleGroup {
    return MuscleGroup.fromPersistence({
      id: ormEntity.id,
      name: ormEntity.name,
      scientificName: ormEntity.scientificName,
      region: ormEntity.region,
    });
  }

  public static toPersistence(
    domainEntity: Partial<MuscleGroup>,
  ): MuscleGroupMikroOrmEntity {
    const ormEntity = new MuscleGroupMikroOrmEntity();
    if (domainEntity.id) ormEntity.id = domainEntity.id;
    if (domainEntity.name) ormEntity.name = domainEntity.name;
    if (domainEntity.scientificName)
      ormEntity.scientificName = domainEntity.scientificName;
    if (domainEntity.region) ormEntity.region = domainEntity.region;
    return ormEntity;
  }
}
