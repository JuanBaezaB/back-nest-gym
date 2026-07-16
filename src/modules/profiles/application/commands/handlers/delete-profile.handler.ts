import { Inject, NotFoundException } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { ProfileRepositoryPort } from '../../ports/out/profile.repository.port';
import { DeleteProfileCommand } from '../impl/delete-profile.command';

@CommandHandler(DeleteProfileCommand)
export class DeleteProfileHandler implements ICommandHandler<DeleteProfileCommand> {
  constructor(
    @Inject(ProfileRepositoryPort)
    private readonly ProfileRepository: ProfileRepositoryPort,
  ) {}

  async execute(command: DeleteProfileCommand): Promise<void> {
    const { id } = command;
    const deleted = await this.ProfileRepository.deleteById(id);
    if (!deleted) {
      throw new NotFoundException(`Profile with ID ${id} not found`);
    }
  }
}
