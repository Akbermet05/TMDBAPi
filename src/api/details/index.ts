import { useQuery } from "@tanstack/react-query";
import { api } from "..";

type MediaType = "movie" | "tv";

const useGetDetails = (media: MediaType, id: string | number) => {
  return useQuery<any, Error>({
    queryKey: ["details", media, id],
    queryFn: async () => {
      const response = await api.get(
        `/${media}/${id}?append_to_response=credits,videos,images`
      );
      return response.data;
    },
  });
};

export { useGetDetails };
