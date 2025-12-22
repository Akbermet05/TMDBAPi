import { useState } from "react";
import scss from "./Popular.module.scss";
import { useGetPopular } from "../../../../api/popular";
import { useNavigate } from "react-router-dom";
const Popular = () => {
  const [switchData, setSwitchData] = useState<"movie" | "tv">("movie");
  const { data: dataList } = useGetPopular(switchData);
  const navigate = useNavigate();
  return (
    <div className="container">
      <div className={scss.box}>
        <div className={scss.block}>
          <h1>What's Popular</h1>
          <p>Most loved content by audiences</p>
        </div>
        <div className={scss.btns}>
          <button onClick={() => setSwitchData("movie")}>movies</button>
          <button onClick={() => setSwitchData("tv")}> Show</button>
        </div>
      </div>
      <div className={scss.trend_box}>
        {dataList?.results?.map((el) => (
          <div key={el.id} className={scss.trend}>
            <img
              onClick={() =>
                navigate(
                  switchData == "movie" ? `/details/${el.id}` : `/tv/${el.id}`
                )
              }
              style={{ width: "100%", maxWidth: "340px" }}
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

export default Popular;
