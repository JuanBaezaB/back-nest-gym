import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseInterceptors,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { plainToInstance } from 'class-transformer';
import { CreateMuscleGroupCommand } from '../../application/commands/impl/create-muscle-group.command';
import { DeleteMuscleGroupCommand } from '../../application/commands/impl/delete-muscle-group.command';
import { UpdateMuscleGroupCommand } from '../../application/commands/impl/update-muscle-group.command';
import { FindAllMuscleGroupsQuery } from '../../application/queries/impl/find-all-muscle-groups.query';
import { FindMuscleGroupByIdQuery } from '../../application/queries/impl/find-muscle-group-by-id.query';
import { MuscleGroup } from '../../domain/entities/muscle-group.entity';
import { CreateMuscleGroupDto } from '../dto/create-muscle-group.dto';
import { MuscleGroupResponseDto } from '../dto/muscle-group.response.dto';
import { UpdateMuscleGroupDto } from '../dto/update-muscle-group.dto';

@Controller('catalog/muscle-groups') // <-- Ruta raíz más limpia
@UseInterceptors(ClassSerializerInterceptor)
export class MuscleGroupController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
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

  @Get()
  async findAllMuscleGroups(): Promise<MuscleGroupResponseDto[]> {
    const entities: MuscleGroup[] = await this.queryBus.execute(
      new FindAllMuscleGroupsQuery(),
    );
    return plainToInstance(MuscleGroupResponseDto, entities, {
      excludeExtraneousValues: true,
    });
  }

  @Get(':id')
  async findMuscleGroupById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<MuscleGroupResponseDto> {
    const entity: MuscleGroup = await this.queryBus.execute(
      new FindMuscleGroupByIdQuery(id),
    );
    return plainToInstance(MuscleGroupResponseDto, entity, {
      excludeExtraneousValues: true,
    });
  }

  @Patch(':id')
  async updateMuscleGroup(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateMuscleGroupDto,
  ): Promise<MuscleGroupResponseDto> {
    const entity: MuscleGroup = await this.commandBus.execute(
      new UpdateMuscleGroupCommand(id, dto),
    );
    return plainToInstance(MuscleGroupResponseDto, entity, {
      excludeExtraneousValues: true,
    });
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteMuscleGroup(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<void> {
    return this.commandBus.execute(new DeleteMuscleGroupCommand(id));
  }
}
