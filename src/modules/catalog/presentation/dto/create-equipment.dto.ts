import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { EquipmentCategory } from '../../domain/enums/equipment-category.enum';

export class CreateEquipmentDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEnum(EquipmentCategory)
  category: EquipmentCategory;
}
