import { Entity, Enum, PrimaryKey, Property } from '@mikro-orm/core';
import { MuscleRegion } from '../../../domain/enums/muscle-region.enum';

@Entity({ tableName: 'muscle_groups' })
export class MuscleGroupMikroOrmEntity {
  @PrimaryKey({ type: 'uuid' })
  id: string;

  @Property()
  name: string;

  @Property({ name: 'scientific_name' })
  scientificName: string;

  @Enum(() => MuscleRegion)
  region: MuscleRegion;
}
