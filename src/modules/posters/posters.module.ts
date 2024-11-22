import { Module } from '@nestjs/common';
import { PostersService } from '@src/modules/posters/services';
import { PostersController } from '@src/modules/posters/controllers/';

@Module({
  controllers: [PostersController],
  providers: [PostersService],
  exports: [PostersService],
})
export class PostersModule {}
