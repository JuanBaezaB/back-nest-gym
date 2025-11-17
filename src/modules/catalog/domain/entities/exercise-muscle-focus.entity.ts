import { MuscleFocusRole } from '../enums/muscle-focus-role.enum';
import { MuscleGroup } from './muscle-group.entity';

type ExerciseMuscleFocusProps = {
  id: string;
  muscleGroup: MuscleGroup;
  role: MuscleFocusRole;
};

export class ExerciseMuscleFocus {
  private readonly _id: string;
  private _muscleGroup: MuscleGroup;
  private _role: MuscleFocusRole;

  private constructor(props: ExerciseMuscleFocusProps) {
    this._id = props.id;
    this._muscleGroup = props.muscleGroup;
    this._role = props.role;
  }

  public static create(props: {
    id: string;
    muscleGroup: MuscleGroup;
    role: MuscleFocusRole;
  }): ExerciseMuscleFocus {
    return new ExerciseMuscleFocus(props);
  }

  public static fromPersistence(
    props: ExerciseMuscleFocusProps,
  ): ExerciseMuscleFocus {
    return new ExerciseMuscleFocus(props);
  }

  get id(): string {
    return this._id;
  }
  get muscleGroup(): MuscleGroup {
    return this._muscleGroup;
  }
  get role(): MuscleFocusRole {
    return this._role;
  }
}
