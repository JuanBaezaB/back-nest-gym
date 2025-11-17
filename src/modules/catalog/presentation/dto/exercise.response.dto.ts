import { Expose, Type } from 'class-transformer';
import { ExerciseType } from '../../domain/enums/exercise-type.enum';
import { MovementPattern } from '../../domain/enums/movement-pattern.enum';
import { MuscleFocusRole } from '../../domain/enums/muscle-focus-role.enum';
import { EquipmentResponseDto } from './equipment.response.dto';

class MuscleGroupBasicResponseDto {
  @Expose()
  id: string;
  @Expose()
  name: string;
}
class MuscleFocusResponseDto {
  @Expose()
  id: string;
  @Expose()
  @Type(() => MuscleGroupBasicResponseDto)
  muscleGroup: MuscleGroupBasicResponseDto;
  @Expose()
  role: MuscleFocusRole;
}

export class ExerciseResponseDto {
  @Expose()
  id: string;
  @Expose()
  name: string;
  @Expose()
  description: string;
  @Expose()
  type: ExerciseType;
  @Expose()
  movementPattern: MovementPattern;
  @Expose()
  @Type(() => EquipmentResponseDto)
  equipment: EquipmentResponseDto;
  @Expose()
  @Type(() => MuscleFocusResponseDto)
  muscleFocus: MuscleFocusResponseDto[];
  @Expose()
  videoUrl?: string;
}
