import { Inject } from '@nestjs/common';
import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Equipment } from '../../../domain/entities/equipment.entity';
import { EquipmentRepositoryPort } from '../../ports/out/equipment.repository.port';
import { FindAllEquipmentQuery } from '../impl/find-all-equipment.query';

@QueryHandler(FindAllEquipmentQuery)
export class FindAllEquipmentHandler
  implements IQueryHandler<FindAllEquipmentQuery>
{
  constructor(
    @Inject(EquipmentRepositoryPort)
    private readonly repository: EquipmentRepositoryPort,
  ) {}

  async execute(): Promise<Equipment[]> {
    return this.repository.findAll();
  }
}
