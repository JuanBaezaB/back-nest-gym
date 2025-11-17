import { MuscleRegion } from '../enums/muscle-region.enum';

type MuscleGroupProps = {
  id: string;
  name: string;
  scientificName: string;
  region: MuscleRegion;
};

export class MuscleGroup {
  private readonly _id: string;
  private _name: string;
  private _scientificName: string;
  private _region: MuscleRegion; // 'upper' | 'lower' | 'core'

  private constructor(props: MuscleGroupProps) {
    this._id = props.id;
    this._name = props.name;
    this._scientificName = props.scientificName;
    this._region = props.region;
  }

  public static create(props: MuscleGroupProps): MuscleGroup {
    return new MuscleGroup(props);
  }

  public static fromPersistence(props: MuscleGroupProps): MuscleGroup {
    return new MuscleGroup(props);
  }

  get id(): string {
    return this._id;
  }
  get name(): string {
    return this._name;
  }
  get scientificName(): string {
    return this._scientificName;
  }
  get region(): MuscleRegion {
    return this._region;
  }
}
