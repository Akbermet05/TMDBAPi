import { useQuery } from "@tanstack/react-query";
import { api } from "..";

const useTop = (movie: TOPRATED.Movies) => {
  return useQuery({
    queryKey: [`/movie/top_rated/${movie}`],
    queryFn: async () => {
      const response = await api.get(`/${movie}/top_rated`);
      return response.data;
    },
  });
};
export { useTop };
