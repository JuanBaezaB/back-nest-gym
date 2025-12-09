import { CreateEquipmentHandler } from './create-equipment.handler';
import { CreateExerciseHandler } from './create-exercise.handler';
import { CreateMuscleGroupHandler } from './create-muscle-group.handler';
import { DeleteMuscleGroupHandler } from './delete-muscle-group.handler';
import { UpdateMuscleGroupHandler } from './update-muscle-group.handler';

export const CommandHandlers = [
  CreateEquipmentHandler,
  CreateExerciseHandler,
  CreateMuscleGroupHandler,
  UpdateMuscleGroupHandler,
  DeleteMuscleGroupHandler,
];
