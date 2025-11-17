import { Expose } from 'class-transformer';
import { EquipmentCategory } from '../../domain/enums/equipment-category.enum';

export class EquipmentResponseDto {
  @Expose()
  id: string;

  @Expose()
  name: string;

  @Expose()
  category: EquipmentCategory;
}
