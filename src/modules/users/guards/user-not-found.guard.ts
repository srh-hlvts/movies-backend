import { UsersService } from '@modules/users/services';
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
export class UserNotFoundGuard implements CanActivate {
  @Inject(UsersService)
  private readonly usersService: UsersService;

  public async canActivate(context: ExecutionContext): Promise<boolean> {
    const gqlContext = GqlExecutionContext.create(context);
    const args = gqlContext.getArgs();
    const id = args?.id;

    if (!id) {
      throw new HttpException('User ID is required', HttpStatus.BAD_REQUEST);
    }

    const movie = await this.usersService.findById(id);
    if (!movie) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }

    return true;
  }
}
