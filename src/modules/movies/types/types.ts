import { Movie } from '@src/modules/movies/entities';
import type { Request } from 'express';

export interface ListParams {
  userId: string;
  page: number;
  perPage: number;
}

export interface MovieListResponse {
  movies: Movie[];
  total: number;
}

export interface MovieCreateBody {
  title: string;
  publishing_year: number;
  poster?: string;
  user_id: string;
}

export interface GqlContext {
  req: Request & { user: { id: string } };
}
