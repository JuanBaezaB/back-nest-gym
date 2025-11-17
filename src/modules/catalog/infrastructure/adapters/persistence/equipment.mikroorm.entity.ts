import { Entity, Enum, PrimaryKey, Property } from '@mikro-orm/core';
import { EquipmentCategory } from '../../../domain/enums/equipment-category.enum';

@Entity({ tableName: 'equipment' })
export class EquipmentMikroOrmEntity {
  @PrimaryKey({ type: 'uuid' })
  id: string;

  @Property()
  name: string;

  @Enum(() => EquipmentCategory)
  category: EquipmentCategory;
}
