import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ModuleRef } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '@modules/users/services';
import { GqlExecutionContext } from '@nestjs/graphql';

@Injectable()
export class AuthGuard implements CanActivate {
  public constructor(
    private moduleRef: ModuleRef,
    private configService: ConfigService,
    private usersService: UsersService,
  ) {}

  public async canActivate(context: ExecutionContext): Promise<boolean> {
    const ctx = GqlExecutionContext.create(context);
    const request = ctx.getContext().req;
    const authorization = request.headers['authorization'];
    const [type, token] = authorization ? authorization.split(' ') : [];
    const secret = this.configService.get<string>('JWT_SECRET');

    if (type !== 'Bearer' || !token) {
      throw new UnauthorizedException();
    }

    const jwtService = this.moduleRef.get(JwtService, { strict: false });

    const reqUserData = await jwtService.verifyAsync<any>(token, { secret });

    const user = await this.usersService.findById(reqUserData.id);

    if(!user) {
      throw new UnauthorizedException();
    }

    request['user'] = reqUserData;

    return true;
  }
}
