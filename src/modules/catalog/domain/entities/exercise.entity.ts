import { ExerciseType } from '../enums/exercise-type.enum';
import { MovementPattern } from '../enums/movement-pattern.enum';
import { Equipment } from './equipment.entity';
import { ExerciseMuscleFocus } from './exercise-muscle-focus.entity';

type ExerciseProps = {
  id: string;
  name: string;
  description: string;
  type: ExerciseType;
  movementPattern: MovementPattern;
  equipment: Equipment;
  muscleFocus: ExerciseMuscleFocus[];
  videoUrl?: string;
};

export class Exercise {
  private readonly _id: string;
  private _name: string;
  private _description: string;
  private _type: ExerciseType;
  private _movementPattern: MovementPattern;
  private _equipment: Equipment;
  private _muscleFocus: ExerciseMuscleFocus[];
  private _videoUrl?: string;

  private constructor(props: ExerciseProps) {
    this._id = props.id;
    this._name = props.name;
    this._description = props.description;
    this._type = props.type;
    this._movementPattern = props.movementPattern;
    this._equipment = props.equipment;
    this._muscleFocus = props.muscleFocus;
    this._videoUrl = props.videoUrl;
  }

  public static create(props: ExerciseProps): Exercise {
    return new Exercise(props);
  }

  public static fromPersistence(props: ExerciseProps): Exercise {
    return new Exercise(props);
  }

  get id(): string {
    return this._id;
  }
  get name(): string {
    return this._name;
  }
  get description(): string {
    return this._description;
  }
  get type(): ExerciseType {
    return this._type;
  }
  get movementPattern(): MovementPattern {
    return this._movementPattern;
  }
  get equipment(): Equipment {
    return this._equipment;
  }
  get muscleFocus(): ExerciseMuscleFocus[] {
    return this._muscleFocus;
  }
  get videoUrl(): string | undefined {
    return this._videoUrl;
  }
}
