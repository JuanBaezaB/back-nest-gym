import { Equipment } from '../../../domain/entities/equipment.entity';

export abstract class EquipmentRepositoryPort {
  abstract save(equipment: Equipment): Equipment;
  abstract findOneById(id: string): Promise<Equipment | null>;
  abstract findAll(): Promise<Equipment[]>;
}
