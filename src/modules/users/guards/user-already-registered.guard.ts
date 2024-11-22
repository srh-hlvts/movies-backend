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
export class UserAlreadyRegisteredGuard implements CanActivate {
  @Inject(UsersService)
  private readonly usersService: UsersService;

  public async canActivate(context: ExecutionContext): Promise<boolean> {
    const gqlContext = GqlExecutionContext.create(context);
    const args = gqlContext.getArgs();
    const email = args?.body.email;

    if (!email) {
      throw new HttpException('User email is required', HttpStatus.BAD_REQUEST);
    }

    const user = await this.usersService.findByEmail(email);

    if (user) {
      throw new HttpException('User already registered', HttpStatus.NOT_FOUND);
    }

    return true;
  }
}
