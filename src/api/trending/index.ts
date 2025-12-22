import { useQuery } from "@tanstack/react-query";
import { api } from "..";

const useGetTrending = (date: Trending.DayWeek) => {
  return useQuery<Trending.GetTrendingResponse, Error>({
    queryKey: [`/trending/movie/${date}`],
    queryFn: async () => {
      const response = await api.get(`/trending/movie/${date}`);
      return response.data;
    },
  });
};
export { useGetTrending };
