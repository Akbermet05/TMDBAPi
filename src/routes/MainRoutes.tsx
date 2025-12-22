import { Route, Routes } from "react-router-dom";
import HomePage from "../components/pages/home/HomePage";
import MoviesAll from "../components/pages/MoviesAll";
import ShowPage from "../components/pages/ShowPage";
import DetailPage from "../components/pages/DetailPage";
import PersonDetails from "../components/pages/home/sections/PersonDetails";

const MainRoutes = () => {
  let routes = [
    {
      path: "/",
      element: <HomePage />,
    },
    {
      path: "/movies",
      element: <MoviesAll />,
    },
    {
      path: "/details/:id",
      element: <DetailPage media="movie" />,
    },
    {
      path: "/tv/:id",
      element: <DetailPage media="tv" />,
    },
   
    {
      path: "/show",
      element: <ShowPage />,
    },
  ];
  return (
    <Routes>
      {routes.map((el, index) => (
        <Route path={el.path} key={index} element={el.element} />
      ))}
    </Routes>
  );
};

export default MainRoutes;
