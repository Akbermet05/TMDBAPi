import scss from "./Similar.module.scss";
import { useNavigate } from "react-router-dom";
import { useSimilar } from "../../../../api/similar";
const Similar = () => {
  const { data: datalist } = useSimilar(123);
  const navigate = useNavigate();
  return (
    <div className="container">
      <div className={scss.box}>
        <div className={scss.block}>
          <h1>Top Rated</h1>
          <p>Highest rated content by critics and audiences</p>
        </div>
      </div>
      <div className={scss.trend_box}>
        {datalist?.results.map((el: any) => (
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

export default Similar;
