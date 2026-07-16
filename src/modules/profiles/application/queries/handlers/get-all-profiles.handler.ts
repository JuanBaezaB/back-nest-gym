import { Inject } from '@nestjs/common';
import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Profile } from '../../../../profiles/domain/entities/profile.entity';
import { ProfileRepositoryPort } from '../../ports/out/profile.repository.port';
import { GetAllProfilesQuery } from '../impl/get-all-profiles.query';

@QueryHandler(GetAllProfilesQuery)
export class GetAllProfilesHandler implements IQueryHandler<GetAllProfilesQuery> {
  constructor(
    @Inject(ProfileRepositoryPort)
    private readonly profileRepository: ProfileRepositoryPort,
  ) {}

  async execute(): Promise<Profile[]> {
    return this.profileRepository.findAll();
  }
}
