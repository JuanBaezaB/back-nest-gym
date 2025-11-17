import { Inject } from '@nestjs/common';
import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Exercise } from '../../../domain/entities/exercise.entity';
import { ExerciseRepositoryPort } from '../../ports/out/exercise.repository.port';
import { FindAllExercisesQuery } from '../impl/find-all-exercises.query';

@QueryHandler(FindAllExercisesQuery)
export class FindAllExercisesHandler
  implements IQueryHandler<FindAllExercisesQuery>
{
  constructor(
    @Inject(ExerciseRepositoryPort)
    private readonly repository: ExerciseRepositoryPort,
  ) {}

  async execute(): Promise<Exercise[]> {
    return this.repository.findAll();
  }
}
