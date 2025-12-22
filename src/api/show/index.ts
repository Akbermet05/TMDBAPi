import { useQuery } from "@tanstack/react-query";
import type { TVSHOW } from "./types";
import { api } from "..";

const TvShow = () => {
  return useQuery<TVSHOW.Show>({
    queryKey: [`/discover/tv`],
    queryFn: async () => {
      const response = await api.get(`/discover/tv`);
      return response.data;
    },
  });
};
export { TvShow };
