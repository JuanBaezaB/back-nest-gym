import { CreateEquipmentPort } from '../../ports/in/create-equipment.port';

export class CreateEquipmentCommand {
  constructor(public readonly port: CreateEquipmentPort) {}
}
