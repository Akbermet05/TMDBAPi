import { useQuery } from "@tanstack/react-query";
import type { SEARCH } from "./types";
import { api } from "..";

export const useSearch = (params: SEARCH.SearchRequest) => {
  return useQuery<SEARCH.SearchResponse, Error>({
    queryKey: [`/search/multi`, params],
    queryFn: async () => {
      const response = await api.get(`/search/multi`, { params });
      return response.data;
    },
  });
};
  