import { Inject, NotFoundException } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UnitOfWorkPort } from 'src/shared/application/ports/out/unit-of-work.port';
import { MuscleGroupRepositoryPort } from '../../ports/out/muscle-group.repository.port';
import { UpdateMuscleGroupCommand } from '../impl/update-muscle-group.command';

@CommandHandler(UpdateMuscleGroupCommand)
export class UpdateMuscleGroupHandler implements ICommandHandler<UpdateMuscleGroupCommand> {
  constructor(
    @Inject(MuscleGroupRepositoryPort)
    private readonly repository: MuscleGroupRepositoryPort,
    @Inject(UnitOfWorkPort)
    private readonly uow: UnitOfWorkPort,
  ) {}

  async execute(command: UpdateMuscleGroupCommand) {
    return this.uow.execute(async () => {
      const { id, port } = command;
      const updatedEntity = await this.repository.update(id, port);
      if (!updatedEntity) {
        throw new NotFoundException(`MuscleGroup with ID ${id} not found`);
      }
      return updatedEntity;
    });
  }
}
