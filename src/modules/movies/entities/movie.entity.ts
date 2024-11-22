import { Field, ObjectType } from '@nestjs/graphql';
import { BaseEntity, Entity, PrimaryKey, Property } from '@mikro-orm/mysql';
import { v4 as uuidv4 } from 'uuid';

@ObjectType()
@Entity({ tableName: 'movies' })
export class Movie extends BaseEntity {
  @Field()
  @PrimaryKey({ type: 'string', length: 36 })
  id: string = uuidv4();

  @Field()
  @Property()
  title: string;

  @Field()
  @Property()
  user_id: string;

  @Field()
  @Property()
  publishing_year: number;

  @Field({ nullable: true })
  @Property({ nullable: true })
  poster?: string;

  @Field()
  @Property()
  createdAt: Date = new Date();

  @Field()
  @Property({ onUpdate: () => new Date() })
  updatedAt: Date = new Date();
}
