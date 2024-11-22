import { UsersService } from '@modules/users/services';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { User } from '@modules/users/entities';
import { Module } from '@nestjs/common';

@Module({
  imports: [
    MikroOrmModule.forFeature({
      entities: [User],
    }),
  ],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
