import {
  MovieCreateDto,
  MovieUpdateDto,
  MoviesListResponse,
} from '@modules/movies/dto';
import { Args, Context, Mutation, Query, Resolver } from '@nestjs/graphql';
import { MovieExistsGuard, MovieNotFoundGuard } from '@modules/movies/guards';
import { MoviesService } from '@modules/movies/services';
import { Movie } from '@modules/movies/entities';
import { UseGuards } from '@nestjs/common';
import { PostersService } from '@modules/posters/services';
import { AuthGuard } from '@modules/auth/guards';

@UseGuards(AuthGuard)
@Resolver(() => Movie)
export class MoviesResolver {
  constructor(
    private readonly moviesService: MoviesService,
    private readonly postersService: PostersService,
  ) {}

  @Query(() => MoviesListResponse, { name: 'movies' })
  public async getAllMovies(
    @Context() context: any,
    @Args('page', { type: () => String }) page: string,
  ): Promise<MoviesListResponse> {
    const userId = context.req.user.id;
    const result = await this.moviesService.findAll({
      userId,
      page: Number(page),
      perPage: 8,
    });
    return {
      movies: result.movies,
      meta: {
        page: Number(page),
        total: result.total,
        perPage: 8,
      },
    };
  }

  @Query(() => Movie, { name: 'movie' })
  @UseGuards(MovieNotFoundGuard)
  public getById(@Args('id', { type: () => String }) id: string) {
    return this.moviesService.findById(id);
  }

  @Mutation(() => Movie)
  @UseGuards(MovieExistsGuard)
  public createMovie(
    @Context() context: any,
    @Args('body') body: MovieCreateDto,
  ) {
    const userId = context.req.user.id;
    return this.moviesService.create({
      ...body,
      user_id: userId,
    });
  }

  @Mutation(() => Movie)
  @UseGuards(MovieNotFoundGuard)
  public updateMovie(
    @Args('id', { type: () => String }) id: string,
    @Args('body') body: MovieUpdateDto,
  ) {
    return this.moviesService.update(id, body);
  }

  @Mutation(() => Movie)
  @UseGuards(MovieNotFoundGuard)
  public async deleteMovie(@Args('id', { type: () => String }) id: string) {
    const movie = await this.moviesService.findById(id);
    if (movie.poster) {
      void this.postersService.delete(movie.poster);
    }

    return this.moviesService.delete(id);
  }
}
