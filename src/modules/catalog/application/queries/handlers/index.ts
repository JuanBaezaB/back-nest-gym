import { FindAllEquipmentHandler } from './find-all-equipment.handler';
import { FindAllExercisesHandler } from './find-all-exercises.handler';
import { FindAllMuscleGroupsHandler } from './find-all-muscle-groups.handler';
import { FindMuscleGroupByIdHandler } from './find-muscle-group-by-id.handler';

export const QueryHandlers = [
  FindAllEquipmentHandler,
  FindAllExercisesHandler,
  FindAllMuscleGroupsHandler,
  FindMuscleGroupByIdHandler,
];
