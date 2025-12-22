import Popular from "./sections/Popular";
import TopRated from "./sections/TopRated";
import Trending from "./sections/Trending";
import { Welcome } from "./sections/Welcome";

const HomePage = () => {
  return (
    <div>
      <Welcome />
      <Trending />
      <Popular />
      <TopRated />
    </div>
  );
};

export default HomePage;
