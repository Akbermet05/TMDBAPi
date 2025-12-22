 namespace POPULAR {
  interface GetPopularRessponse {
    page: number;
    results: {
      id: number;
      title: string;
      original_language: string;
      original_title: string;
      overview: string;
      popularity: number;
      poster_path: string;
      release_date: string;
      vote_average: number;
    }[];
    total_pages: number;
    total_results: number;
  }
  type DayWeek = "movie" | "tv";
}
