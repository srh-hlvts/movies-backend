import { InputType, PartialType } from '@nestjs/graphql';
import { UserCreateDto } from '@modules/users/dto';

@InputType()
export class UserUpdateDto extends PartialType(UserCreateDto) {}
