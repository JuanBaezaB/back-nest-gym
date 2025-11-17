import { Exercise } from '../../../domain/entities/exercise.entity';

export abstract class ExerciseRepositoryPort {
  abstract save(exercise: Exercise): Exercise;
  abstract findOneById(id: string): Promise<Exercise | null>;
  abstract findAll(): Promise<Exercise[]>;
}
