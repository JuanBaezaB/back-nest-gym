import { CreateProfileHandler } from './create-profile.handler';
import { DeleteProfileHandler } from './delete-profile.handler';
import { UpdateProfileHandler } from './update-profile.handler';

export const CommandHandlers = [
  CreateProfileHandler,
  UpdateProfileHandler,
  DeleteProfileHandler,
];
