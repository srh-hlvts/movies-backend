import { UseGuards } from '@nestjs/common';
import { UserAlreadyRegisteredGuard } from '@modules/users/guards';
import { Args, Context, Mutation, Resolver } from '@nestjs/graphql';
import { UsersService } from '@modules/users/services';
import { UserCreateDto } from '@modules/users/dto';
import { LoginResponse } from '@modules/auth/dto';
import { LoginDto } from '@modules/auth/dto';
import { JwtService } from '@nestjs/jwt';
import { LoginGuard } from '@modules/auth/guards';
import { GqlContext } from '@modules/movies/types';

@Resolver()
export class AuthResolver {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  /**
   * Registers a new user account and returns a JWT.
   *
   * Guard:
   * - `UserAlreadyRegisteredGuard` ensures `email` is not taken before creation.
   */
  @Mutation(() => LoginResponse)
  @UseGuards(UserAlreadyRegisteredGuard)
  async register(@Args('body') body: UserCreateDto): Promise<LoginResponse> {
    await this.usersService.create(body);

    const user = await this.usersService.findByEmail(body.email);

    return {
      access_token: await this.jwtService.signAsync({ id: user.id }),
    };
  }

  /**
   * Authenticates a user by email/password and returns a JWT.
   *
   * Guard:
   * - `LoginGuard` validates credentials and attaches `{ id }` to `request.user`.
   */
  @Mutation(() => LoginResponse)
  @UseGuards(LoginGuard)
  async login(
    @Args('body') _body: LoginDto,
    @Context() context: GqlContext,
  ): Promise<LoginResponse> {
    const userId = context.req.user.id;
    return {
      access_token: await this.jwtService.signAsync({ id: userId }),
    };
  }
}
