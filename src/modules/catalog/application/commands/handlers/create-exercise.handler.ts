import { EntityManager } from '@mikro-orm/postgresql';
import { Inject, NotFoundException } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UnitOfWorkPort } from 'src/shared/application/ports/out/unit-of-work.port';
import { UuidPort } from 'src/shared/application/ports/out/uuid.port';
import { ExerciseMuscleFocus } from '../../../domain/entities/exercise-muscle-focus.entity';
import { Exercise } from '../../../domain/entities/exercise.entity';
import { EquipmentMikroOrmEntity } from '../../../infrastructure/adapters/persistence/equipment.mikroorm.entity';
import { ExerciseMuscleFocusMikroOrmEntity } from '../../../infrastructure/adapters/persistence/exercise-muscle-focus.mikroorm.entity';
import { ExerciseMikroOrmEntity } from '../../../infrastructure/adapters/persistence/exercise.mikroorm.entity';
import { MuscleGroupMikroOrmEntity } from '../../../infrastructure/adapters/persistence/muscle-group.mikroorm.entity';
import { EquipmentRepositoryPort } from '../../ports/out/equipment.repository.port';
import { ExerciseRepositoryPort } from '../../ports/out/exercise.repository.port';
import { MuscleGroupRepositoryPort } from '../../ports/out/muscle-group.repository.port';
import { CreateExerciseCommand } from '../impl/create-exercise.command';

@CommandHandler(CreateExerciseCommand)
export class CreateExerciseHandler
  implements ICommandHandler<CreateExerciseCommand>
{
  constructor(
    @Inject(ExerciseRepositoryPort)
    private readonly exerciseRepo: ExerciseRepositoryPort,
    @Inject(EquipmentRepositoryPort)
    private readonly equipmentRepo: EquipmentRepositoryPort,
    @Inject(MuscleGroupRepositoryPort)
    private readonly muscleGroupRepo: MuscleGroupRepositoryPort,
    @Inject(UuidPort)
    private readonly uuidPort: UuidPort,
    @Inject(UnitOfWorkPort)
    private readonly uow: UnitOfWorkPort,
    private readonly em: EntityManager, // Necesitamos el EM para las relaciones
  ) {}

  async execute(command: CreateExerciseCommand): Promise<Exercise> {
    return this.uow.execute(async () => {
      const { port } = command;

      // 1. Validar que las entidades relacionadas existan (Dominio)
      const equipment = await this.equipmentRepo.findOneById(port.equipmentId);
      if (!equipment) {
        throw new NotFoundException('Equipment not found');
      }

      // 2. Crear las entidades de dominio anidadas
      const muscleFocusEntities: ExerciseMuscleFocus[] = await Promise.all(
        port.muscleFocus.map(async (focus) => {
          const muscleGroup = await this.muscleGroupRepo.findOneById(
            focus.muscleGroupId,
          );
          if (!muscleGroup) {
            throw new NotFoundException(
              `MuscleGroup ${focus.muscleGroupId} not found`,
            );
          }
          return ExerciseMuscleFocus.create({
            id: this.uuidPort.generate(),
            muscleGroup: muscleGroup,
            role: focus.role,
          });
        }),
      );

      // 3. Crear la entidad de dominio principal
      const exerciseId = this.uuidPort.generate();
      const exercise = Exercise.create({
        id: exerciseId,
        name: port.name,
        description: port.description,
        type: port.type,
        movementPattern: port.movementPattern,
        equipment: equipment,
        muscleFocus: muscleFocusEntities,
        videoUrl: port.videoUrl,
      });

      // 4. Crear las entidades ORM para persistir (Infraestructura)
      // Este es el "truco" para manejar relaciones en el UoW
      const ormExercise = this.em.create(ExerciseMikroOrmEntity, {
        id: exerciseId,
        name: exercise.name,
        description: exercise.description,
        type: exercise.type,
        movementPattern: exercise.movementPattern,
        equipment: this.em.getReference(EquipmentMikroOrmEntity, equipment.id),
        videoUrl: exercise.videoUrl,
      });

      for (const focus of exercise.muscleFocus) {
        const ormFocus = this.em.create(ExerciseMuscleFocusMikroOrmEntity, {
          id: focus.id,
          exercise: ormExercise,
          muscleGroup: this.em.getReference(
            MuscleGroupMikroOrmEntity,
            focus.muscleGroup.id,
          ),
          role: focus.role,
        });
        ormExercise.muscleFocus.add(ormFocus);
        this.em.persist(ormFocus);
      }

      this.em.persist(ormExercise);
      return exercise;
    });
  }
}
