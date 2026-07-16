import { Inject, NotFoundException } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UnitOfWorkPort } from 'src/shared/application/ports/out/unit-of-work.port';
import { ProfileRepositoryPort } from '../../ports/out/profile.repository.port';
import { UpdateProfileCommand } from '../impl/update-profile.command';

@CommandHandler(UpdateProfileCommand)
export class UpdateProfileHandler implements ICommandHandler<UpdateProfileCommand> {
  constructor(
    @Inject(ProfileRepositoryPort)
    private readonly ProfileRepository: ProfileRepositoryPort,
    @Inject(UnitOfWorkPort)
    private readonly uow: UnitOfWorkPort,
  ) {}

  async execute(command: UpdateProfileCommand) {
    return this.uow.execute(async () => {
      const { id, updateProfilePort: updateProfileDto } = command;
      const updatedProfile = await this.ProfileRepository.update(
        id,
        updateProfileDto,
      );
      if (!updatedProfile) {
        throw new NotFoundException(`Profile with ID ${id} not found`);
      }
      return updatedProfile;
    });
  }
}
