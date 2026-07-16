import { Profile } from '../../../domain/entities/profile.entity';

export abstract class ProfileRepositoryPort {
  abstract save(Profile: Profile): Profile;
  abstract findOneById(id: string): Promise<Profile | null>;
  abstract findAll(): Promise<Profile[]>;
  abstract update(
    id: string,
    Profile: Partial<Profile>,
  ): Promise<Profile | null>;
  abstract deleteById(id: string): Promise<boolean>;
}
