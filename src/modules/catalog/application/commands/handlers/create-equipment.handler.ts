import { Inject } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UnitOfWorkPort } from 'src/shared/application/ports/out/unit-of-work.port';
import { UuidPort } from 'src/shared/application/ports/out/uuid.port';
import { Equipment } from '../../../domain/entities/equipment.entity';
import { EquipmentRepositoryPort } from '../../ports/out/equipment.repository.port';
import { CreateEquipmentCommand } from '../impl/create-equipment.command';

@CommandHandler(CreateEquipmentCommand)
export class CreateEquipmentHandler
  implements ICommandHandler<CreateEquipmentCommand>
{
  constructor(
    @Inject(EquipmentRepositoryPort)
    private readonly repository: EquipmentRepositoryPort,
    @Inject(UuidPort)
    private readonly uuidPort: UuidPort,
    @Inject(UnitOfWorkPort)
    private readonly uow: UnitOfWorkPort,
  ) {}

  async execute(command: CreateEquipmentCommand): Promise<Equipment> {
    return this.uow.execute(async () => {
      const { port } = command;

      const entity = Equipment.create({
        id: this.uuidPort.generate(),
        name: port.name,
        category: port.category,
      });

      return Promise.resolve(this.repository.save(entity));
    });
  }
}
