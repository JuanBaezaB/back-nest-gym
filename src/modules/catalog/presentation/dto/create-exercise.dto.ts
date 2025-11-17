import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  IsUrl,
  ValidateNested,
} from 'class-validator';
import { ExerciseType } from '../../domain/enums/exercise-type.enum';
import { MovementPattern } from '../../domain/enums/movement-pattern.enum';
import { MuscleFocusRole } from '../../domain/enums/muscle-focus-role.enum';

class MuscleFocusDto {
  @IsUUID()
  muscleGroupId: string;

  @IsEnum(MuscleFocusRole)
  role: MuscleFocusRole;
}

export class CreateExerciseDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsEnum(ExerciseType)
  type: ExerciseType;

  @IsEnum(MovementPattern)
  movementPattern: MovementPattern;

  @IsUUID()
  equipmentId: string;

  @IsArray()
  @ValidateNested({ each: true })
  @ArrayMinSize(1)
  @Type(() => MuscleFocusDto)
  muscleFocus: MuscleFocusDto[];

  @IsUrl()
  @IsOptional()
  videoUrl?: string;
}
