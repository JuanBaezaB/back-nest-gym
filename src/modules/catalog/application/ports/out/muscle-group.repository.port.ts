import { MuscleGroup } from '../../../domain/entities/muscle-group.entity';
import { UpdateMuscleGroupPort } from '../in/update-muscle-group.port';

export abstract class MuscleGroupRepositoryPort {
  abstract save(muscleGroup: MuscleGroup): MuscleGroup;
  abstract findOneById(id: string): Promise<MuscleGroup | null>;
  abstract findAll(): Promise<MuscleGroup[]>;
  abstract update(
    id: string,
    data: UpdateMuscleGroupPort,
  ): Promise<MuscleGroup | null>;
  abstract deleteById(id: string): Promise<boolean>;
}
