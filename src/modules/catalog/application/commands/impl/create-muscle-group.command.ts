import { CreateMuscleGroupPort } from '../../ports/in/create-muscle-group.port';

export class CreateMuscleGroupCommand {
  constructor(public readonly port: CreateMuscleGroupPort) {}
}
