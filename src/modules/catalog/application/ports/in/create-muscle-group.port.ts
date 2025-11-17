import { MuscleRegion } from '../../../domain/enums/muscle-region.enum';

export type CreateMuscleGroupPort = {
  name: string;
  scientificName: string;
  region: MuscleRegion;
};
