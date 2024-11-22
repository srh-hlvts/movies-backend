import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Movie } from '@src/modules/movies/entities';

@ObjectType()
class MetaData {
  @Field(() => Int)
  perPage: number;

  @Field(() => Int)
  page: number;

  @Field(() => Int)
  total: number;
}

@ObjectType()
export class MoviesListResponse {
  @Field(() => [Movie])
  movies: Movie[];

  @Field(() => MetaData)
  meta: MetaData;
}
