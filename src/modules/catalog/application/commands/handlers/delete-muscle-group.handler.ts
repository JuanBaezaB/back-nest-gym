import { Inject, NotFoundException } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UnitOfWorkPort } from 'src/shared/application/ports/out/unit-of-work.port';
import { MuscleGroupRepositoryPort } from '../../ports/out/muscle-group.repository.port';
import { DeleteMuscleGroupCommand } from '../impl/delete-muscle-group.command';

@CommandHandler(DeleteMuscleGroupCommand)
export class DeleteMuscleGroupHandler implements ICommandHandler<DeleteMuscleGroupCommand> {
  constructor(
    @Inject(MuscleGroupRepositoryPort)
    private readonly repository: MuscleGroupRepositoryPort,
    @Inject(UnitOfWorkPort)
    private readonly uow: UnitOfWorkPort, // Usamos UoW para la transacción
  ) {}

  async execute(command: DeleteMuscleGroupCommand): Promise<void> {
    return this.uow.execute(async () => {
      const { id } = command;
      const deleted = await this.repository.deleteById(id);
      if (!deleted) {
        throw new NotFoundException(`MuscleGroup with ID ${id} not found`);
      }
    });
  }
}
