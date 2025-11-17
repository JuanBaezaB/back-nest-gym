import { EquipmentCategory } from '../enums/equipment-category.enum';

type EquipmentProps = {
  id: string;
  name: string;
  category: EquipmentCategory;
};

export class Equipment {
  private readonly _id: string;
  private _name: string;
  private _category: EquipmentCategory;

  private constructor(props: EquipmentProps) {
    this._id = props.id;
    this._name = props.name;
    this._category = props.category;
  }

  public static create(props: EquipmentProps): Equipment {
    return new Equipment(props);
  }

  public static fromPersistence(props: EquipmentProps): Equipment {
    return new Equipment(props);
  }

  get id(): string {
    return this._id;
  }
  get name(): string {
    return this._name;
  }
  get category(): EquipmentCategory {
    return this._category;
  }
}
