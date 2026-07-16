import { Inject, NotFoundException } from '@nestjs/common';
import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Profile } from '../../../../profiles/domain/entities/profile.entity';
import { ProfileRepositoryPort } from '../../ports/out/profile.repository.port';
import { GetProfileByIdQuery } from '../impl/get-profile-by-id.query';

@QueryHandler(GetProfileByIdQuery)
export class GetProfileByIdHandler implements IQueryHandler<GetProfileByIdQuery> {
  constructor(
    @Inject(ProfileRepositoryPort)
    private readonly profileRepository: ProfileRepositoryPort,
  ) {}

  async execute(query: GetProfileByIdQuery): Promise<Profile> {
    const { id } = query;
    const profile = await this.profileRepository.findOneById(id);
    if (!profile) {
      throw new NotFoundException(`Profile with ID ${id} not found`);
    }
    return profile;
  }
}
