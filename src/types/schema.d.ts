//upcoming
export namespace BANNER {
  interface Movie {
    adult: boolean;
    backdrop_path: string;
    type: string;
    genre_ids: number[];
    id: number;
    original_language: string;
    original_title: string;
    overview: string;
    popularity: number;
    poster_path: string;
    release_date: string;
    title: string;
    video: boolean;
    vote_average: number;
    vote_count: number;
  }

  interface GetBannerResponse {
    dates: Dates;
    page: number;
    results: Movie[];
    total_pages: number;
    total_results: number;
  }

  interface Dates {
    maximum: string;
    minimum: string;
  }
  interface All {
    genres: {
      id: number;
      name: string;
    }[];
  }
}
//
