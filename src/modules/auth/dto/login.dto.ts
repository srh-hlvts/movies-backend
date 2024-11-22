import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class LoginDto {
  @Field()
  email: string;

  @Field()
  password: string;

  @Field({ nullable: true })
  remember_me?: boolean;
}
