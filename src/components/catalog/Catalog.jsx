import React from 'react'
import './Catalog.css'
function Catalog() {
  return (
    <div className='catalog container'>
        <div className="catalog__box">
            <img src="https://static.uzum.uz/static/promo_images/756b6f56-9d2d-414c-a9d3-37d40d1c808b" alt="" />
            Onlar va bolalar uchun
        </div>
        <div className="catalog__box">
            <img src="https://static.uzum.uz/static/promo_images/a266cae1-db3a-4b40-a984-cf9220d9b2e8" alt="" />
            Arzon narxlar kafolati
        </div>
        <div className="catalog__box">
            <img src="https://static.uzum.uz/static/promo_images/a64b835e-8bc5-4ada-9f56-aa7f0c96d792" alt="" />
            Zamonaviy bozor
        </div>
        <div className="catalog__box">
            <img src="https://static.uzum.uz/static/promo_images/2c466ce9-8269-4e1c-8ab9-99569258898a" alt="" />
            Maktab <br /> bozori
        </div>
    </div>
  )
}

export default Catalog