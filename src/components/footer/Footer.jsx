import React from "react";

import "./footer.scss";

import { Link } from "react-router-dom";

import bg from "./../../assets/footer-bg.jpg";
import logo from "./../../assets/logo.png";

import * as Config from "./../../constants/Config";

const Footer = () => {
  return (
    <div className="footer" style={{ backgroundImage: `url(${bg})` }}>
      <div className="footer__content container">
        <div className="footer__content__logo">
          <div className="logo">
            <img src={logo} alt="logo" />
            <Link to={`/${Config.HOME_PAGE}`}>Movie Central</Link>
          </div>
        </div>

        <div className="footer__content__menus">
          <div className="footer__content__menu">
            <Link to={`/${Config.HOME_PAGE}`}>Home</Link>
            <Link to={`/${Config.HOME_PAGE}`}>About</Link>
            <Link to={`/${Config.HOME_PAGE}`}>Contact Us</Link>
            <Link to={`/${Config.HOME_PAGE}`}></Link>
            <p>© 2024 Movie Central. Built by Kabir.</p>
          </div>
          <div className="footer__content__menu">
            <Link to={`/${Config.HOME_PAGE}`}></Link>
            <Link to={`/${Config.HOME_PAGE}`}></Link>
            <Link to={`/${Config.HOME_PAGE}`}></Link>
            <Link to={`/${Config.HOME_PAGE}`}></Link>
          </div>
          <div className="footer__content__menu">
            <Link to={`/${Config.HOME_PAGE}`}></Link>
            <Link to={`/${Config.HOME_PAGE}`}></Link>
            <Link to={`/${Config.HOME_PAGE}`}></Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
