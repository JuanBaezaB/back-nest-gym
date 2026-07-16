export class MuscleGroupNotFoundException extends Error {
  constructor(id: string) {
    super(`MuscleGroup with ID ${id} not found`);
    this.name = 'MuscleGroupNotFoundException';
  }
}

export class MuscleGroupAlreadyExistsException extends Error {
  constructor(name: string) {
    super(`MuscleGroup with name ${name} already exists`);
    this.name = 'MuscleGroupAlreadyExistsException';
  }
}
