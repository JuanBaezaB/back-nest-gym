import { MuscleGroup } from '../../../domain/entities/muscle-group.entity';

export abstract class MuscleGroupRepositoryPort {
  abstract save(muscleGroup: MuscleGroup): MuscleGroup;
  abstract findOneById(id: string): Promise<MuscleGroup | null>;
  abstract findAll(): Promise<MuscleGroup[]>;
}
