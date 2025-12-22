import { useState } from "react";
import logo from "../../../assets/l.png";
import scss from "./Header.module.scss";
import { IoSearchOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { useSearch } from "../../../api/search";
import { useDebounce } from "use-debounce";

const Header = () => {
  const [modal, setModal] = useState(false);
  const [searchValue, setSearchValue] = useState<string>("");
  const [debouncedValue] = useDebounce(searchValue, 500);
  const navigate = useNavigate();

  const { data: searchData, isLoading } = useSearch({
    query: debouncedValue,
    language: "en-EN",
  });

  return (
    <div className="container">
      <header className={scss.headerWrapper}>
        <div className={scss.container}>
          <div className={scss.header}>
            <div className={scss.logo}>
              <img src={logo} alt="CinemaHub Logo" />
              <h1>CinemaHub</h1>
            </div>

            <nav className={scss.nav}>
              <a onClick={() => navigate("/")} href="">
                Главная
              </a>
              <a onClick={() => navigate("/movies")} href="">
                Фильмы
              </a>
              <a onClick={() => navigate("/show")} href="">
                TV шоу
              </a>
            </nav>

            <div className={scss.search}>
              <div className={scss.searchWrapper}>
                <input
                  type="text"
                  placeholder="Нажми сюда..."
                  onFocus={() => setModal(true)}
                />
                {modal && (
                  <div className={scss.modal}>
                    <div className={scss.modalContent}>
                      <div className={scss.modalHeader}>
                        <h2>Поиск</h2>
                        <button onClick={() => setModal(false)}>Закрыть</button>
                      </div>

                      <input
                        ref={(input) => {
                          if (input) input.focus();
                        }}
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        type="text"
                        placeholder="Введи текст..."
                      />
                      {isLoading && <p className={scss.loading}>Загрузка...</p>}
                      {searchData?.results.length ? (
                        <ul className={scss.results}>
                          {searchData.results?.map((item) => (
                            <li
                              key={item.id}
                              onClick={() => {
                                navigate(
                                  item.media_type === "movie"
                                    ? `/movie/${item.id}`
                                    : `/tv/${item.id}`
                                );
                                setModal(false);
                              }}
                            >
                              {item.title || item.name}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        debouncedValue && (
                          <p className={scss.noResults}>Ничего не найдено</p>
                        )
                      )}
                    </div>
                  </div>
                )}
              </div>
              <span className={scss.searchIcon}>
                <IoSearchOutline />
              </span>
            </div>

            <div className={scss.authButtons}>
              <button>Войти</button>
              <button>Регистрация</button>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;
