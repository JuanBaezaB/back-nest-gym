import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  UseInterceptors,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { plainToInstance } from 'class-transformer';
import { CreateEquipmentCommand } from '../../application/commands/impl/create-equipment.command';
import { FindAllEquipmentQuery } from '../../application/queries/impl/find-all-equipment.query';
import { Equipment } from '../../domain/entities/equipment.entity';
import { CreateEquipmentDto } from '../dto/create-equipment.dto';
import { EquipmentResponseDto } from '../dto/equipment.response.dto';

@Controller('catalog/equipment')
@UseInterceptors(ClassSerializerInterceptor)
export class EquipmentController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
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

  @Get()
  async findAllEquipment(): Promise<EquipmentResponseDto[]> {
    const entities: Equipment[] = await this.queryBus.execute(
      new FindAllEquipmentQuery(),
    );
    return plainToInstance(EquipmentResponseDto, entities, {
      excludeExtraneousValues: true,
    });
  }
}
