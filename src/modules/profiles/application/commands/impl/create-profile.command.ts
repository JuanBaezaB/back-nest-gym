import { CreateProfilePort } from '../../../application/ports/in/create-profile.port';

export class CreateProfileCommand {
  constructor(public readonly createProfilePort: CreateProfilePort) {}
}
