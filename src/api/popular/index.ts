import { useQuery } from "@tanstack/react-query";
import { api } from "..";

const useGetPopular = (date: POPULAR.DayWeek) => {
  return useQuery<POPULAR.GetPopularRessponse, Error>({
    queryKey: ["popular", date],
    queryFn: async () => {
      const responce = await api.get(`/${date}/popular`);
      return responce.data;
    },
  });
};
export { useGetPopular };
