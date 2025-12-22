import { useQuery } from "@tanstack/react-query";
import { api } from "..";

const moviesAll = () => {
  return useQuery<CINEMA.MoviesAll>({
    queryKey: [`/discover/movie`],
    queryFn: async () => {
      const response = await api.get(`/discover/movie`);
      console.log(response.data);

      return response.data;
    },
  });
};
export { moviesAll };
