import scss from "./Footer.module.scss";
import logo from "../../../assets/l.png";
import { FaYoutube } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="container">
      <div className={scss.block}>
        <div className={scss.box}>
          <div className={scss.img}>
            <img src={logo} alt="" />
            <h1>CinemaHub</h1>
          </div>
          <p>
            Ваш идеальный спутник в мире кино и сериалов. Откройте для себя
            новые горизонты развлечений.
          </p>
          <div className={scss.given}>
            <span>
              <FaYoutube />
              <FaInstagramSquare />
              <FaFacebook />
            </span>
          </div>
        </div>
        <div className={scss.ul}>
          <h1>Навигация</h1>
          <ul>
            <li>Главная</li>
            <li>Новинки</li>
            <li>Топ 100</li>
            <li>Рекомендации</li>
            <li>Избранное</li>
          </ul>
        </div>
        <div className={scss.ul}>
          <h1>Навигация</h1>
          <ul>
            <li>Главная</li>
            <li>Новинки</li>
            <li>Топ 100</li>
            <li>Рекомендации</li>
            <li>Избранное</li>
          </ul>
        </div>
        <div className={scss.ul}>
          <h1>Навигация</h1>
          <ul>
            <li>Главная</li>
            <li>Новинки</li>
            <li>Топ 100</li>
            <li>Рекомендации</li>
            <li>Избранное</li>
          </ul>
        </div>
        <div className={scss.email}>
          <h1>Навигация</h1>
          <p>
            Подпишитесь на новости и получайте информацию о новинках первыми
          </p>
          <input type="text" placeholder="Your email" />
          <span>
            <FaTelegram />
          </span>
        </div>
      </div>
      <div className={scss.footer_p}>
        <p>© 2025 CinemaHub. Все права защищены.</p>
        <div className={scss.p}>
          <p>Политика конфиденциальности</p>
          <p>Пользовательское соглашение</p>
          <p>Поддержка</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
