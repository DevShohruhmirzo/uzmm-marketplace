import React from 'react'
import { FaApple } from "react-icons/fa";
import './Footer.css'
function Footer() {
  return (
    <div className='footer container'>
        <div className="footer-top">
            <div className="footer-card">
                <p className="footer-card-text-one">Biz haqimizda</p>
                <p className="footer-card-text">Topshirish punktlari</p>
                <p className="footer-card-text">Vakansiyalar</p>
                
            </div>
            <div className="footer-card">
                <p className="footer-card-text-one">Foydalanuvchilarga</p>
                <p className="footer-card-text">Biz bilan bogʻlanish</p>
                <p className="footer-card-text">Savol-Javob</p>
                
            </div>
            <div className="footer-card">
                <p className="footer-card-text-one">Tadbirkorlarga</p>
                <p className="footer-card-text">Uzumda soting</p>
                <p className="footer-card-text">Sotuvchi kabinetiga kirish</p>
                <p className="footer-card-text">Topshirish punktini ochish</p>
                
            </div>
            <div className="footer-card">
                <p className="footer-card-text-one">Ilovani yuklab olish</p>
                <div className="footer-card-top">
                <p className="footer-card-textss"><FaApple size={23} color='#000'/>    AppStore</p>
                <p className="footer-card-textss"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBKScauR0LLsHEilig6gZpseBRk0Da2F6Szg&s" className='google' alt="" /> Google Play</p>
                </div>
                <div className="footer-card-down">
                    <p className="footer-card-text-ones">Uzum ijtimoiy tarmoqlarda</p>
                    <div className="logox">
                        <img className='logox-logo' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqPhu9abiw3ay9y2OzkxvyNHMVZR8W2gC1qw&s" alt="" />
                        <img className='logox-logo' src="https://cdn.pixabay.com/photo/2021/12/27/10/50/telegram-6896827_1280.png" alt="" />
                        <img className='logox-logo' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQxOMUNq_G-2Tqqcm2l1UYB3WCjRHx6KI2xg&s" alt="" />
                        <img className='logox-logo' src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/YouTube_full-color_icon_%282017%29.svg/2560px-YouTube_full-color_icon_%282017%29.svg.png" alt="" />
                    </div>
                </div>
            </div>
        </div>
        <hr className='footer-hr' />
        <div className="footer-content">
            <div className="footer-right">
                <p className="footer-card-text-one">Maxfiylik kelishuvi</p>
                <p className="footer-card-text-one">Foydalanuvchi kelishuvi</p>
            </div>
            <div className="footer-left">
                <p className="footer-texts">«2025© XK MCHJ «UZUM MARKET». STIR 309376127. Barcha huquqlar himoyalangan»</p>
            </div>
        </div>
    </div>
  )
}

export default Footer