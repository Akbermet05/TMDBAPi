import { useState } from "react";
import scss from "./TopRated.module.scss";
import { useTop } from "../../../../api/topRated";
import { useNavigate } from "react-router-dom";
const TopRated = () => {
  const [switchData, setSwitchData] = useState<"movie" | "tv">("movie");
  const { data: datalist } = useTop(switchData);
  const navigate = useNavigate();
  return (
    <div className="container">
      <div className={scss.box}>
        <div className={scss.block}>
          <h1>Top Rated</h1>
          <p>Highest rated content by critics and audiences</p>
        </div>
        <div className={scss.btns}>
          <button onClick={() => setSwitchData("movie")}>Movies</button>
          <button onClick={() => setSwitchData("tv")}>Show</button>
        </div>
      </div>
      <div className={scss.trend_box}>
        {datalist?.results?.map((el: any) => (
          <div key={el.id} className={scss.trend}>
            <img
              onClick={() =>
                navigate(
                  switchData == "movie" ? `/details/${el.id}` : `/tv/${el.id}`
                )
              }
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

export default TopRated;
