import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  Post,
  UseInterceptors,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { plainToInstance } from 'class-transformer';
import { CreateEquipmentCommand } from '../../application/commands/impl/create-equipment.command';
import { CreateExerciseCommand } from '../../application/commands/impl/create-exercise.command';
import { CreateMuscleGroupCommand } from '../../application/commands/impl/create-muscle-group.command';
import { FindAllEquipmentQuery } from '../../application/queries/impl/find-all-equipment.query';
import { FindAllExercisesQuery } from '../../application/queries/impl/find-all-exercises.query';
import { FindAllMuscleGroupsQuery } from '../../application/queries/impl/find-all-muscle-groups.query';
import { Equipment } from '../../domain/entities/equipment.entity';
import { Exercise } from '../../domain/entities/exercise.entity';
import { MuscleGroup } from '../../domain/entities/muscle-group.entity';
import { CreateEquipmentDto } from '../dto/create-equipment.dto';
import { CreateExerciseDto } from '../dto/create-exercise.dto';
import { CreateMuscleGroupDto } from '../dto/create-muscle-group.dto';
import { EquipmentResponseDto } from '../dto/equipment.response.dto';
import { ExerciseResponseDto } from '../dto/exercise.response.dto';
import { MuscleGroupResponseDto } from '../dto/muscle-group.response.dto';

@Controller('catalog')
@UseInterceptors(ClassSerializerInterceptor)
export class CatalogController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  // --- Muscle Groups ---
  @Post('muscle-groups')
  async createMuscleGroup(
    @Body() dto: CreateMuscleGroupDto,
  ): Promise<MuscleGroupResponseDto> {
    const entity: MuscleGroup = await this.commandBus.execute(
      new CreateMuscleGroupCommand(dto),
    );
    return plainToInstance(MuscleGroupResponseDto, entity, {
      excludeExtraneousValues: true,
    });
  }

  @Get('muscle-groups')
  async findAllMuscleGroups(): Promise<MuscleGroupResponseDto[]> {
    const entities: MuscleGroup[] = await this.queryBus.execute(
      new FindAllMuscleGroupsQuery(),
    );
    return plainToInstance(MuscleGroupResponseDto, entities, {
      excludeExtraneousValues: true,
    });
  }

  // --- Equipment ---
  @Post('equipment')
  async createEquipment(
    @Body() dto: CreateEquipmentDto,
  ): Promise<EquipmentResponseDto> {
    const entity: Equipment = await this.commandBus.execute(
      new CreateEquipmentCommand(dto),
    );
    return plainToInstance(EquipmentResponseDto, entity, {
      excludeExtraneousValues: true,
    });
  }

  @Get('equipment')
  async findAllEquipment(): Promise<EquipmentResponseDto[]> {
    const entities: Equipment[] = await this.queryBus.execute(
      new FindAllEquipmentQuery(),
    );
    return plainToInstance(EquipmentResponseDto, entities, {
      excludeExtraneousValues: true,
    });
  }

  // --- Exercises ---
  @Post('exercises')
  async createExercise(
    @Body() dto: CreateExerciseDto,
  ): Promise<ExerciseResponseDto> {
    const entity: Exercise = await this.commandBus.execute(
      new CreateExerciseCommand(dto),
    );
    return plainToInstance(ExerciseResponseDto, entity, {
      excludeExtraneousValues: true,
    });
  }

  @Get('exercises')
  async findAllExercises(): Promise<ExerciseResponseDto[]> {
    const entities: Exercise[] = await this.queryBus.execute(
      new FindAllExercisesQuery(),
    );
    return plainToInstance(ExerciseResponseDto, entities, {
      excludeExtraneousValues: true,
    });
  }
}
