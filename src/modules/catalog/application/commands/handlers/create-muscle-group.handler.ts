import { Inject } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UnitOfWorkPort } from 'src/shared/application/ports/out/unit-of-work.port';
import { UuidPort } from 'src/shared/application/ports/out/uuid.port';
import { MuscleGroup } from '../../../domain/entities/muscle-group.entity';
import { MuscleGroupRepositoryPort } from '../../ports/out/muscle-group.repository.port';
import { CreateMuscleGroupCommand } from '../impl/create-muscle-group.command';

@CommandHandler(CreateMuscleGroupCommand)
export class CreateMuscleGroupHandler
  implements ICommandHandler<CreateMuscleGroupCommand>
{
  constructor(
    @Inject(MuscleGroupRepositoryPort)
    private readonly repository: MuscleGroupRepositoryPort,
    @Inject(UuidPort)
    private readonly uuidPort: UuidPort,
    @Inject(UnitOfWorkPort)
    private readonly uow: UnitOfWorkPort,
  ) {}

  async execute(command: CreateMuscleGroupCommand): Promise<MuscleGroup> {
    return this.uow.execute(async () => {
      const { port } = command;

      const entity = MuscleGroup.create({
        id: this.uuidPort.generate(),
        name: port.name,
        scientificName: port.scientificName,
        region: port.region,
      });

      return Promise.resolve(this.repository.save(entity));
    });
  }
}
