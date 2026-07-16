export class Profile {
  private readonly _id: string;
  private _name: string;
  private _email: string;
  private readonly _createdAt: Date;

  private constructor(props: {
    id: string;
    name: string;
    email: string;
    createdAt: Date;
  }) {
    this._id = props.id;
    this._name = props.name;
    this._email = props.email;
    this._createdAt = props.createdAt;
  }

  static create(props: { id: string; name: string; email: string }): Profile {
    if (!props.name) {
      throw new Error('Invalid name');
    }

    return new Profile({
      id: props.id,
      name: props.name.trim(),
      email: props.email.trim(),
      createdAt: new Date(),
    });
  }

  public static fromPersistence(props: {
    id: string;
    name: string;
    email: string;
    createdAt: Date;
  }): Profile {
    return new Profile(props);
  }

  get id(): string {
    return this._id;
  }
  get name(): string {
    return this._name;
  }
  get email(): string {
    return this._email;
  }
  get createdAt(): Date {
    return this._createdAt;
  }

  public updateName(newName: string): void {
    if (!newName || newName.trim().length < 3) {
      throw new Error('Invalid name');
    }
    this._name = newName.trim();
  }
}
