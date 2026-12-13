import React from "react";
import "./Navbar.css";
import { HiMiniBars3 } from "react-icons/hi2";
import { IoIosSearch } from "react-icons/io";
import { CiUser } from "react-icons/ci";
import { CiHeart } from "react-icons/ci";
import { IoBagHandleOutline } from "react-icons/io5";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <div>
      <nav className="container">
        <div className="nav__top">
         <NavLink to="/">
         <h2 className="logo">
            <img width={32} src="https://uzum.com/images/services/market-logo.png" alt=""/>
            uzum market
          </h2>
         </NavLink>
          <button className="nav__btn"> <HiMiniBars3 /> Katalog</button>
          <div className="search">
            <input type="search" placeholder="Mahsulotlar turkumlar izlash" />
            <span> <IoIosSearch /> </span>
          </div>
          <Link to="/user"> <span className="nav__icon">
               <CiUser />
               Kirish
            </span></Link>
            <Link to="/heart"><span className="nav__icon1">
               <CiHeart />
              Saralanganlar
            </span>
            </Link>
            <Link to="/cart"><span className="nav__icon2">
              <IoBagHandleOutline />
               Savat
            </span>
            </Link>


        </div>
        <div className="nav__bottom">
          <a href="">
            <img src="https://static.uzum.uz/fast_categories/Topsales.png" width={24} height={24} alt="" /> Hafta tovarlari
          </a>
          <a href="">Elektronika</a>
          <a href="">Maishiy texnika</a>
          <a href="">Kiyim</a>
          <a href="">Poyavzallar</a>
          <a href="">Aksesuarlar</a>
          <a href="">Go'zallik va parvarish</a>
          <a href="">Salomatlik</a>
          <a href="">Uy ro'zg'or buyumlari</a>
          <a href="">Qurilish va ta'mirlash</a>
          <a href="">Yana</a>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
