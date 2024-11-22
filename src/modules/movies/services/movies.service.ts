import { MovieUpdateDto } from '@modules/movies/dto';
import { EntityManager, EntityRepository } from '@mikro-orm/mysql';
import { InjectRepository } from '@mikro-orm/nestjs';
import { Movie } from '@modules/movies/entities';
import { Injectable } from '@nestjs/common';
import {
  ListParams,
  MovieCreateBody,
  MovieListResponse,
} from '@src/modules/movies/types';

@Injectable()
export class MoviesService {
  constructor(
    @InjectRepository(Movie)
    private readonly movieRepo: EntityRepository<Movie>,
    private readonly em: EntityManager,
  ) {}

  public async create(movie: MovieCreateBody): Promise<Movie> {
    const newMovie = this.movieRepo.create(movie);

    await this.em.persistAndFlush(newMovie);
    return newMovie;
  }

  public async findAll(params: ListParams): Promise<MovieListResponse> {
    const { page, perPage, userId } = params;

    const [movies, total] = await this.em.findAndCount(
      Movie,
      { user_id: userId },
      {
        limit: perPage,
        offset: (page - 1) * perPage,
        orderBy: { createdAt: 'ASC' },
      },
    );

    return { movies, total };
  }

  public findById(id: string): Promise<Movie> {
    return this.movieRepo.findOne({ id });
  }

  public findByTitle(title: string): Promise<Movie> {
    return this.movieRepo.findOne({ title });
  }

  public async update(id: string, updateData: MovieUpdateDto): Promise<Movie> {
    const movie = await this.findById(id);

    this.movieRepo.assign(movie, updateData);
    await this.em.persistAndFlush(movie);
    return movie;
  }

  public async delete(id: string): Promise<Movie> {
    const movie = await this.findById(id);

    await this.em.removeAndFlush(movie);
    return movie;
  }
}
