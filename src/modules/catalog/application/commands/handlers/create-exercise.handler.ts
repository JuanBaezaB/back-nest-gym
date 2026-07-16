import { Inject, NotFoundException } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UnitOfWorkPort } from 'src/shared/application/ports/out/unit-of-work.port';
import { UuidPort } from 'src/shared/application/ports/out/uuid.port';
import { ExerciseMuscleFocus } from '../../../domain/entities/exercise-muscle-focus.entity';
import { Exercise } from '../../../domain/entities/exercise.entity';
import { EquipmentRepositoryPort } from '../../ports/out/equipment.repository.port';
import { ExerciseRepositoryPort } from '../../ports/out/exercise.repository.port';
import { MuscleGroupRepositoryPort } from '../../ports/out/muscle-group.repository.port';
import { CreateExerciseCommand } from '../impl/create-exercise.command';

@CommandHandler(CreateExerciseCommand)
export class CreateExerciseHandler implements ICommandHandler<CreateExerciseCommand> {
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
  ) {}

  async execute(command: CreateExerciseCommand): Promise<Exercise> {
    return this.uow.execute(async () => {
      const { port } = command;

      // 1. Validación de Dominio: Verificar existencia de Equipamiento
      const equipment = await this.equipmentRepo.findOneById(port.equipmentId);
      if (!equipment) {
        throw new NotFoundException(
          `Equipment with ID ${port.equipmentId} not found`,
        );
      }

      // 2. Validación y Construcción de Value Objects (MuscleFocus)
      // Usamos Promise.all para validar todos los grupos musculares en paralelo
      const muscleFocusEntities = await Promise.all(
        port.muscleFocus.map(async (focus) => {
          const muscleGroup = await this.muscleGroupRepo.findOneById(
            focus.muscleGroupId,
          );
          if (!muscleGroup) {
            throw new NotFoundException(
              `MuscleGroup with ID ${focus.muscleGroupId} not found`,
            );
          }

          return ExerciseMuscleFocus.create({
            id: this.uuidPort.generate(),
            muscleGroup: muscleGroup,
            role: focus.role,
          });
        }),
      );

      // 3. Construcción del Agregado Raíz (Exercise)
      // El dominio está completo y validado antes de intentar guardar
      const exercise = Exercise.create({
        id: this.uuidPort.generate(),
        name: port.name,
        description: port.description,
        type: port.type,
        movementPattern: port.movementPattern,
        equipment: equipment,
        muscleFocus: muscleFocusEntities,
        videoUrl: port.videoUrl,
      });

      // 4. Persistencia
      // El repositorio recibe el objeto de dominio puro. No sabe de ORMs.
      this.exerciseRepo.save(exercise);

      return exercise;
    });
  }
}
