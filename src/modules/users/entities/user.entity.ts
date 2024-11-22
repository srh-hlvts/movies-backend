import { BaseEntity, Entity, PrimaryKey, Property } from '@mikro-orm/mysql';
import { Field, ObjectType } from '@nestjs/graphql';
import { v4 as uuidv4 } from 'uuid';

@ObjectType()
@Entity({ tableName: 'users' })
export class User extends BaseEntity {
  @Field()
  @PrimaryKey({ type: 'string', length: 36 })
  id: string = uuidv4();

  @Field()
  @Property()
  email: string;

  @Field()
  @Property()
  password: string;

  @Field()
  @Property()
  createdAt: Date = new Date();

  @Field()
  @Property({ onUpdate: () => new Date() })
  updatedAt: Date = new Date();
}
