import React, { useEffect, useState } from "react";
import scss from "./Welcome.module.scss";
import { FaStar } from "react-icons/fa";
import { BiCaretLeft } from "react-icons/bi";
import { Switch } from "antd";
import { useGetBannerQuery } from "..";

const IMAGE_BASE = "https://image.tmdb.org/t/p/original";
const onChange = (checked: boolean) => {
  console.log(`switch to ${checked}`);
};
export const Welcome: React.FC = () => {
  <Switch defaultChecked onChange={onChange} />;
  const { data, isLoading, error } = useGetBannerQuery();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!data?.results?.length) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1 < data.results.length ? prev + 1 : 0));
    }, 3000);
    return () => clearInterval(interval);
  }, [data]);

  if (isLoading) return <div className={scss.loading}>Загрузка...</div>;
  if (error) return <div className={scss.error}>Ошибка: {error.message}</div>;

  const movie = data?.results?.[index];
  if (!movie) return null;

  return (
    <section
      className={scss.welcome}
      style={{
        backgroundImage: `url(${IMAGE_BASE}${movie.backdrop_path})`,
      }}
    >
      <div className={scss.overlay}>
        <div className="container">
          <div
            style={{ display: "flex", alignItems: "flex-start", gap: "120px" }}
          >
            <div className={scss.box}>
              <div className={scss.times}>
                <h3>Фильм</h3>
                <p>18+</p>
                <p>2025</p>
                <span>США</span>
              </div>
              <h1>{movie.title}</h1>
              <h4>{movie.overview}</h4>
              <div className={scss.popularity}>
                <p>{movie.popularity.toFixed(1)}</p>
                <p>{movie.vote_average.toFixed(1)}</p>
                <strong>{movie.release_date}</strong>
              </div>
              <div className={scss.btn}>
                <button>
                  <span>
                    <BiCaretLeft />
                  </span>
                  Перейти к фильму
                </button>
                <h2>
                  <span>
                    <FaStar />
                  </span>
                  В избранное
                </h2>
              </div>
            </div>
            <img
              src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
              alt={movie.original_title}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Welcome;
