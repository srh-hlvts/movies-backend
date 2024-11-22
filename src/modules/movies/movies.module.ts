import { MoviesResolver } from '@modules/movies/resolvers/movies.resolver';
import { MoviesService } from '@modules/movies/services';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { Movie } from '@modules/movies/entities';
import { Module } from '@nestjs/common';
import { PostersModule } from '@modules/posters/posters.module';
import { UsersModule } from '@modules/users/users.module';

@Module({
  imports: [
    PostersModule,
    UsersModule,
    MikroOrmModule.forFeature({
      entities: [Movie],
    }),
  ],
  providers: [MoviesResolver, MoviesService],
})
export class MoviesModule {}
