import { EquipmentCategory } from '../../../domain/enums/equipment-category.enum';

export type CreateEquipmentPort = {
  name: string;
  category: EquipmentCategory;
};
