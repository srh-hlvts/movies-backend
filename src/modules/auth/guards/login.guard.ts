import { GqlExecutionContext } from '@nestjs/graphql';
import {
  CanActivate,
  ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable,
  Inject,
} from '@nestjs/common';
import { UsersService } from '@modules/users/services';
import * as bcrypt from 'bcryptjs';

@Injectable()
/**
 * Guard validating credentials for the login mutation.
 *
 * Flow:
 * - Ensures both fields are present.
 * - Looks up the user by email and compares password with bcrypt.
 * - Attaches `{ id }` to `request.user` for the resolver to sign a token.
 *
 * Failures:
 * - Missing fields → 400 Bad Request.
 * - User not found → 400 Bad Request.
 * - Invalid password → 400 Bad Request.
 */
export class LoginGuard implements CanActivate {
  @Inject(UsersService)
  private readonly usersService: UsersService;

  public async canActivate(context: ExecutionContext): Promise<boolean> {
    const gqlContext = GqlExecutionContext.create(context);
    const args = gqlContext.getArgs();
    const request = gqlContext.getContext().req;

    const email: string | undefined = args?.body?.email;
    const password: string | undefined = args?.body?.password;

    if (!email || !password) {
      throw new HttpException(
        'Email and password are required',
        HttpStatus.BAD_REQUEST,
      );
    }

    const user = await this.usersService.findByEmail(email);

    if (!user) {
      throw new HttpException('User not found', HttpStatus.BAD_REQUEST);
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      throw new HttpException('Invalid credentials', HttpStatus.BAD_REQUEST);
    }

    // Attach minimal payload for downstream resolver
    request['user'] = { id: user.id };

    return true;
  }
}
