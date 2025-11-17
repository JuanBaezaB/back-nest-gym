import { ExerciseType } from '../../../domain/enums/exercise-type.enum';
import { MovementPattern } from '../../../domain/enums/movement-pattern.enum';
import { MuscleFocusRole } from '../../../domain/enums/muscle-focus-role.enum';

export type CreateExerciseMuscleFocusPort = {
  muscleGroupId: string;
  role: MuscleFocusRole;
};

export type CreateExercisePort = {
  name: string;
  description: string;
  type: ExerciseType;
  movementPattern: MovementPattern;
  equipmentId: string;
  muscleFocus: CreateExerciseMuscleFocusPort[];
  videoUrl?: string;
};
