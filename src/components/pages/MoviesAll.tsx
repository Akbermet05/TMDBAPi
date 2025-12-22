import { useState } from "react";
import scss from "./MoviesAll.module.scss";
import { useNavigate } from "react-router-dom";
import { moviesAll } from "../../api/cinema";
const Trending = () => {
  const [switchData, setSwitchData] = useState<"day" | "week">("day");
  const { data } = moviesAll();
  const navigate = useNavigate();
  return (
    <div className="container">
      <div className={scss.box}>
        <div className={scss.block}>
          <h1>Movies</h1>
        </div>
        <div className={scss.btns}>
          <button onClick={() => setSwitchData("week")}>this Week</button>
          <button onClick={() => setSwitchData("day")}>today</button>
        </div>
      </div>
      <div className={scss.trend_box}>
        {data?.results.map((el) => (
          <div key={el.id} className={scss.trend}>
            <img
              onClick={() => navigate(`/details/${el.id}`)}
              src={`https://image.tmdb.org/t/p/w500/${el.poster_path}`}
            />
            <h1>{el.original_title}</h1>
            <span>{el.release_date}</span>
            <p>{el.overview}</p>
            <p style={{ color: "black ", fontSize: "20px", fontWeight: "600" }}>
              {el.vote_average.toFixed(1)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Trending;
