// src/modules/catalog/application/commands/impl/update-muscle-group.command.ts

import { UpdateMuscleGroupPort } from '../../ports/in/update-muscle-group.port';

export class UpdateMuscleGroupCommand {
  constructor(
    public readonly id: string,
    public readonly port: UpdateMuscleGroupPort,
  ) {}
}
