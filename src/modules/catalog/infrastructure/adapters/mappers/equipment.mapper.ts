import { Equipment } from '../../../domain/entities/equipment.entity';
import { EquipmentMikroOrmEntity } from '../persistence/equipment.mikroorm.entity';

export class EquipmentMapper {
  public static toDomain(ormEntity: EquipmentMikroOrmEntity): Equipment {
    return Equipment.fromPersistence({
      id: ormEntity.id,
      name: ormEntity.name,
      category: ormEntity.category,
    });
  }

  public static toPersistence(
    domainEntity: Partial<Equipment>,
  ): EquipmentMikroOrmEntity {
    const ormEntity = new EquipmentMikroOrmEntity();
    if (domainEntity.id) ormEntity.id = domainEntity.id;
    if (domainEntity.name) ormEntity.name = domainEntity.name;
    if (domainEntity.category) ormEntity.category = domainEntity.category;
    return ormEntity;
  }
}
