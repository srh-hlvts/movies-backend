import { MoviesService } from '@modules/movies/services';
import { GqlExecutionContext } from '@nestjs/graphql';
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  HttpException,
  HttpStatus,
  Inject,
} from '@nestjs/common';

@Injectable()
/**
 * Guard ensuring a movie with the provided `id` exists.
 *
 * Failures:
 * - Missing `id` → 400 Bad Request.
 * - Movie not found → 404 Not Found.
 */
export class MovieNotFoundGuard implements CanActivate {
  @Inject(MoviesService)
  private readonly moviesService: MoviesService;

  public async canActivate(context: ExecutionContext): Promise<boolean> {
    const gqlContext = GqlExecutionContext.create(context);
    const args = gqlContext.getArgs();
    const id = args?.id;

    if (!id) {
      throw new HttpException('Movie ID is required', HttpStatus.BAD_REQUEST);
    }

    const movie = await this.moviesService.findById(id);

    if (!movie) {
      throw new HttpException('Movie not found', HttpStatus.NOT_FOUND);
    }

    return true;
  }
}
