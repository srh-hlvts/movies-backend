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
 * Guard ensuring a movie with the provided `title` exists.
 *
 * Failures:
 * - Missing `title` → 400 Bad Request.
 * - Title already exists → 400 Bad Request.
 */
export class MovieExistsGuard implements CanActivate {
  @Inject(MoviesService)
  private readonly moviesService: MoviesService;

  public async canActivate(context: ExecutionContext): Promise<boolean> {
    const gqlContext = GqlExecutionContext.create(context);
    const args = gqlContext.getArgs();
    const title = args?.body.title;

    if (!title) {
      throw new HttpException(
        'Movie Title is required',
        HttpStatus.BAD_REQUEST,
      );
    }

    const movie = await this.moviesService.findByTitle(title);

    if (movie) {
      throw new HttpException('Movie already exists', HttpStatus.BAD_REQUEST);
    }

    return true;
  }
}
