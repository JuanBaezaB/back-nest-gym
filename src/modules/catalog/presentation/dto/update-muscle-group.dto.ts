// src/modules/catalog/presentation/dto/update-muscle-group.dto.ts

import { PartialType } from '@nestjs/swagger'; // O '@nestjs/mapped-types'
import { CreateMuscleGroupDto } from './create-muscle-group.dto';

export class UpdateMuscleGroupDto extends PartialType(CreateMuscleGroupDto) {}
