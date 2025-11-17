import { Expose } from 'class-transformer';
import { MuscleRegion } from '../../domain/enums/muscle-region.enum';

export class MuscleGroupResponseDto {
  @Expose()
  id: string;

  @Expose()
  name: string;

  @Expose()
  scientificName: string;

  @Expose()
  region: MuscleRegion;
}
