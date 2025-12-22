export namespace SEARCH {
  export interface SearchResult {
    adult: boolean;
    id: number;
    name?: string;
    original_name?: string;
    media_type: string;
    popularity: number;
    gender?: number;
    known_for_department?: string;
    profile_path: string | null;
    known_for?: {
      adult: boolean;
      backdrop_path: string | null;
      id: number;
      title: string;
      original_title: string;
      overview: string;
      poster_path: string;
      media_type: string;
      original_language: string;
      genre_ids: number[];
      popularity: number;
      release_date: string;
      video: boolean;
      vote_average: number;
      vote_count: number;
    }[];
    backdrop_path?: string;
    title?: string;
    original_title?: string;
    overview?: string;
    poster_path?: string;
    original_language?: string;
    genre_ids?: number[];
    release_date?: string;
    video?: boolean;
    vote_average?: number;
    vote_count?: number;
    first_air_date?: string;
    origin_country?: string[];
  }

  export interface SearchResponse {
    page: number;
    total_pages: number;
    total_results: number;
    results: SearchResult[];
  }

  export type SearchRequest = {
    query: string;
    language: string;
  };
}
