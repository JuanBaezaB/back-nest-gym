import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { MuscleRegion } from '../../domain/enums/muscle-region.enum';

export class CreateMuscleGroupDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  scientificName: string;

  @IsEnum(MuscleRegion)
  region: MuscleRegion;
}
