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
import { MOVIES_PER_PAGE } from '@modules/movies/constants';
import { GqlContext } from '@modules/movies/types';

@UseGuards(AuthGuard)
@Resolver(() => Movie)
export class MoviesResolver {
  constructor(
    private readonly moviesService: MoviesService,
    private readonly postersService: PostersService,
  ) {}

  /**
   * Returns paginated list of movies owned by the authenticated user.
   *
   * Notes:
   * - Reads `user.id` from the GraphQL context (populated by `AuthGuard`).
   * - Uses a fixed page size for simplicity.
   */
  @Query(() => MoviesListResponse, { name: 'movies' })
  public async getAllMovies(
    @Context() context: GqlContext,
    @Args('page', { type: () => String }) page: string,
  ): Promise<MoviesListResponse> {
    const userId = context.req.user.id;
    const result = await this.moviesService.findAll({
      userId,
      page: Number(page),
      perPage: MOVIES_PER_PAGE,
    });
    return {
      movies: result.movies,
      meta: {
        page: Number(page),
        total: result.total,
        perPage: MOVIES_PER_PAGE,
      },
    };
  }

  /**
   * Returns a single movie by id.
   *
   * Guard:
   * - `MovieNotFoundGuard` ensures the movie exists (throws if missing).
   */
  @Query(() => Movie, { name: 'movie' })
  @UseGuards(MovieNotFoundGuard)
  public getById(@Args('id', { type: () => String }) id: string) {
    return this.moviesService.findById(id);
  }

  /**
   * Creates a new movie owned by the authenticated user.
   *
   * Guard:
   * - `MovieExistsGuard` prevents duplicate titles or conflicting constraints.
   *
   * Ownership:
   * - Sets `user_id` from the authenticated context;
   */
  @Mutation(() => Movie)
  @UseGuards(MovieExistsGuard)
  public createMovie(
    @Context() context: GqlContext,
    @Args('body') body: MovieCreateDto,
  ) {
    const userId = context.req.user.id;
    return this.moviesService.create({
      ...body,
      user_id: userId,
    });
  }

  /**
   * Updates an existing movie by id.
   *
   * Guard:
   * - `MovieNotFoundGuard` ensures the target movie exists.
   */
  @Mutation(() => Movie)
  @UseGuards(MovieNotFoundGuard)
  public updateMovie(
    @Args('id', { type: () => String }) id: string,
    @Args('body') body: MovieUpdateDto,
  ) {
    return this.moviesService.update(id, body);
  }

  /**
   * Deletes a movie by id and removes its poster from disk if present.
   *
   * Guard:
   * - `MovieNotFoundGuard` ensures the target movie exists.
   */
  @Mutation(() => Movie)
  @UseGuards(MovieNotFoundGuard)
  public async deleteMovie(@Args('id', { type: () => String }) id: string) {
    const movie = await this.moviesService.findById(id);

    if (movie.poster) {
      this.postersService.delete(movie.poster);
    }

    return this.moviesService.delete(id);
  }
}
