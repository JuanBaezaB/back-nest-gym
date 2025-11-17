import { Inject } from '@nestjs/common';
import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { MuscleGroup } from '../../../domain/entities/muscle-group.entity';
import { MuscleGroupRepositoryPort } from '../../ports/out/muscle-group.repository.port';
import { FindAllMuscleGroupsQuery } from '../impl/find-all-muscle-groups.query';

@QueryHandler(FindAllMuscleGroupsQuery)
export class FindAllMuscleGroupsHandler
  implements IQueryHandler<FindAllMuscleGroupsQuery>
{
  constructor(
    @Inject(MuscleGroupRepositoryPort)
    private readonly repository: MuscleGroupRepositoryPort,
  ) {}

  async execute(): Promise<MuscleGroup[]> {
    return this.repository.findAll();
  }
}
