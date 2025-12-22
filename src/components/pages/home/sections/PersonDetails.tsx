import { usePerson } from "../../../../api/person";

const PersonDetails = () => {
  const { data } = usePerson();
  console.log(data);

  return <div></div>;
};

export default PersonDetails;
