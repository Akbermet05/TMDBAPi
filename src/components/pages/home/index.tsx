import { useQuery } from "@tanstack/react-query";
import type { BANNER } from "../../../types/schema";
import { api } from "../../../api";

const useGetBannerQuery = () => {
  return useQuery<BANNER.GetBannerResponse, Error>({
    queryKey: ["banner"],
    queryFn: async () => {
      const { data } = await api.get("/movie/now_playing");
      return data;
    },
  });
};

export { useGetBannerQuery };
