import { InputType, PartialType } from '@nestjs/graphql';
import { MovieCreateDto } from './movies-create.dto';

@InputType()
export class MovieUpdateDto extends PartialType(MovieCreateDto) {}
