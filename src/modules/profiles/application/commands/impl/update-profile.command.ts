import { UpdateProfilePort } from '../../ports/in/update-profile.port';

export class UpdateProfileCommand {
  constructor(
    public readonly id: string,
    public readonly updateProfilePort: UpdateProfilePort,
  ) {}
}
