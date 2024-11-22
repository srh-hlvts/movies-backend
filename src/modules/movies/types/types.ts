import { Movie } from '@src/modules/movies/entities';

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
