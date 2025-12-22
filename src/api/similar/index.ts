import { useQuery } from "@tanstack/react-query";
import { api } from "..";
import type { SIMILAR } from "./types";

const useSimilar = (movie_id: number) => {
  return useQuery<SIMILAR.Similar, Error>({
    queryKey: ["similar", movie_id],
    queryFn: async () => {
      const response = await api.get(`/movie/${movie_id}/similar`);
      return response.data;
    },
    enabled: !!movie_id,
  });
};

export { useSimilar };
