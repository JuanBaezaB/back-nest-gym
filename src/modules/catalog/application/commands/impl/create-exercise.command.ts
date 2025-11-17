import { CreateExercisePort } from '../../ports/in/create-exercise.port';

export class CreateExerciseCommand {
  constructor(public readonly port: CreateExercisePort) {}
}
