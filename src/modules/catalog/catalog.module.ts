import { MikroOrmModule } from '@mikro-orm/nestjs';
import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { CommandHandlers } from './application/commands/handlers';
import { EquipmentRepositoryPort } from './application/ports/out/equipment.repository.port';
import { ExerciseRepositoryPort } from './application/ports/out/exercise.repository.port';
import { MuscleGroupRepositoryPort } from './application/ports/out/muscle-group.repository.port';
import { QueryHandlers } from './application/queries/handlers';
import { EquipmentMikroOrmEntity } from './infrastructure/adapters/persistence/equipment.mikroorm.entity';
import { EquipmentPersistenceAdapter } from './infrastructure/adapters/persistence/equipment.persistence.adapter';
import { ExerciseMuscleFocusMikroOrmEntity } from './infrastructure/adapters/persistence/exercise-muscle-focus.mikroorm.entity';
import { ExerciseMikroOrmEntity } from './infrastructure/adapters/persistence/exercise.mikroorm.entity';
import { ExercisePersistenceAdapter } from './infrastructure/adapters/persistence/exercise.persistence.adapter';
import { MuscleGroupMikroOrmEntity } from './infrastructure/adapters/persistence/muscle-group.mikroorm.entity';
import { MuscleGroupPersistenceAdapter } from './infrastructure/adapters/persistence/muscle-group.persistence.adapter';
import { EquipmentController } from './presentation/controllers/equipment.controller';
import { ExerciseController } from './presentation/controllers/exercise.controller';
import { MuscleGroupController } from './presentation/controllers/muscle-group.controller';

const RepositoryProviders = [
  {
    provide: MuscleGroupRepositoryPort,
    useClass: MuscleGroupPersistenceAdapter,
  },
  {
    provide: EquipmentRepositoryPort,
    useClass: EquipmentPersistenceAdapter,
  },
  {
    provide: ExerciseRepositoryPort,
    useClass: ExercisePersistenceAdapter,
  },
];

@Module({
  imports: [
    CqrsModule,
    MikroOrmModule.forFeature([
      MuscleGroupMikroOrmEntity,
      EquipmentMikroOrmEntity,
      ExerciseMikroOrmEntity,
      ExerciseMuscleFocusMikroOrmEntity,
    ]),
  ],
  controllers: [EquipmentController, MuscleGroupController, ExerciseController],
  providers: [...CommandHandlers, ...QueryHandlers, ...RepositoryProviders],
})
export class CatalogModule {}
