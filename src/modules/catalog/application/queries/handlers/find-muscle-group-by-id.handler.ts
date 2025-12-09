import { Inject, NotFoundException } from '@nestjs/common';
import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { MuscleGroup } from '../../../domain/entities/muscle-group.entity';
import { MuscleGroupRepositoryPort } from '../../ports/out/muscle-group.repository.port';
import { FindMuscleGroupByIdQuery } from '../impl/find-muscle-group-by-id.query';

@QueryHandler(FindMuscleGroupByIdQuery)
export class FindMuscleGroupByIdHandler implements IQueryHandler<FindMuscleGroupByIdQuery> {
  constructor(
    @Inject(MuscleGroupRepositoryPort)
    private readonly repository: MuscleGroupRepositoryPort,
  ) {}

  async execute(query: FindMuscleGroupByIdQuery): Promise<MuscleGroup> {
    const { id } = query;
    const muscleGroup = await this.repository.findOneById(id);
    if (!muscleGroup) {
      throw new NotFoundException(`MuscleGroup with ID ${id} not found`);
    }
    return muscleGroup;
  }
}
