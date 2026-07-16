import { Inject } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Profile } from 'src/modules/profiles/domain/entities/profile.entity';
import { UnitOfWorkPort } from 'src/shared/application/ports/out/unit-of-work.port';
import { UuidPort } from 'src/shared/application/ports/out/uuid.port';
import { ProfileRepositoryPort } from '../../ports/out/profile.repository.port';
import { CreateProfileCommand } from '../impl/create-profile.command';

@CommandHandler(CreateProfileCommand)
export class CreateProfileHandler implements ICommandHandler<CreateProfileCommand> {
  constructor(
    @Inject(ProfileRepositoryPort)
    private readonly ProfileRepository: ProfileRepositoryPort,
    @Inject(UuidPort)
    private readonly uuidPort: UuidPort,
    @Inject(UnitOfWorkPort)
    private readonly uow: UnitOfWorkPort,
  ) {}

  async execute(command: CreateProfileCommand): Promise<Profile> {
    return this.uow.execute(async () => {
      const { createProfilePort: createUserDto } = command;

      const newProfile = Profile.create({
        id: this.uuidPort.generate(),
        name: createUserDto.name,
        email: createUserDto.email,
      });

      return Promise.resolve(this.ProfileRepository.save(newProfile));
    });
  }
}
