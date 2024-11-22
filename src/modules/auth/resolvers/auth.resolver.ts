import { HttpException, HttpStatus, UseGuards } from '@nestjs/common';
import { UserAlreadyRegisteredGuard } from '@modules/users/guards';
import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { UsersService } from '@modules/users/services';
import { UserCreateDto } from '@modules/users/dto';
import { LoginResponse } from '@modules/auth/dto';
import { LoginDto } from '@modules/auth/dto';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';

@Resolver()
export class AuthResolver {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  @Mutation(() => LoginResponse)
  @UseGuards(UserAlreadyRegisteredGuard)
  async register(@Args('body') body: UserCreateDto): Promise<LoginResponse> {
    await this.usersService.create(body);

    const user = await this.usersService.findByEmail(body.email);

    return {
      access_token: await this.jwtService.signAsync({ id: user.id }),
    };
  }

  @Mutation(() => LoginResponse)
  async login(@Args('body') body: LoginDto): Promise<LoginResponse> {
    const { email, password } = body;

    const user = await this.usersService.findByEmail(email);

    if (!user) {
      throw new HttpException('User not found', HttpStatus.BAD_REQUEST);
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      throw new HttpException('Invalid credentials', HttpStatus.BAD_REQUEST);
    }

    return {
      access_token: await this.jwtService.signAsync({ id: user.id }),
    };
  }
}
