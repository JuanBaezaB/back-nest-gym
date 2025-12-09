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
import { CreateExerciseCommand } from '../../application/commands/impl/create-exercise.command';
import { FindAllExercisesQuery } from '../../application/queries/impl/find-all-exercises.query';
import { Exercise } from '../../domain/entities/exercise.entity';
import { CreateExerciseDto } from '../dto/create-exercise.dto';
import { ExerciseResponseDto } from '../dto/exercise.response.dto';

@Controller('catalog/exercises')
@UseInterceptors(ClassSerializerInterceptor)
export class ExerciseController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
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

  @Get()
  async findAllExercises(): Promise<ExerciseResponseDto[]> {
    const entities: Exercise[] = await this.queryBus.execute(
      new FindAllExercisesQuery(),
    );
    return plainToInstance(ExerciseResponseDto, entities, {
      excludeExtraneousValues: true,
    });
  }
}
