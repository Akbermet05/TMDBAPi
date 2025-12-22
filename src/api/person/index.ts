import { useQuery } from "@tanstack/react-query";
import { api } from "..";

const usePerson = () => {
  return useQuery<PERSON.Person, Error>({
    queryKey: ["person"],
    queryFn: async (person_id) => {
      const response = await api.get(`/person/${person_id}`);
      console.log(response.data);
      return response.data;
    },
  });
};
export { usePerson };
