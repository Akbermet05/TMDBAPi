import { useState } from "react";
import scss from "./ShowPage.module.scss";
import { useNavigate } from "react-router-dom";
import { TvShow } from "../../api/show";
const Trending = () => {
  const { data } = TvShow();
  const [switchData, setSwitchData] = useState<"day" | "week">("day");
  const navigate = useNavigate();
  return (
    <div className="container">
      <div className={scss.box}>
        <div className={scss.block}>
          <h1>TV SHOW</h1>
        </div>
        <div className={scss.btns}>
          <button onClick={() => setSwitchData("week")}>this Week</button>
          <button onClick={() => setSwitchData("day")}>today</button>
        </div>
      </div>
      <div className={scss.trend_box}>
        {data?.results.map((el: any) => (
          <div key={el.id} className={scss.trend}>
            <img
              onClick={() => navigate(`/tv/${el.id}`)}
              src={`https://image.tmdb.org/t/p/w500/${el.poster_path}`}
            />
            <h1>{el.name}</h1>
            <span>{el.first_air_date}</span>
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
