import { Entity, PrimaryKey, Property } from '@mikro-orm/postgresql';

@Entity({ tableName: 'profiles' })
export class ProfileMikroOrmEntity {
  @PrimaryKey({ type: 'uuid' })
  id: string;

  @Property()
  name: string;

  @Property({ unique: true })
  email: string;

  @Property({ name: 'created_at', onCreate: () => new Date() })
  createdAt: Date;
}
