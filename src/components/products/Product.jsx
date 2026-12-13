import React from 'react'
import { TbShoppingBagPlus } from "react-icons/tb";
import { CiHeart } from "react-icons/ci";
import DATA from "../../static/Products"
import './Product.css'
import { useDispatch } from 'react-redux';
import { AddToCart } from '../../store/action';


function Product() {
  const dispatch = useDispatch()


  const handleAddToCart = (product)=>{
    dispatch(AddToCart(product))
  }


  return (
    <div className='product container'>
        <h1>Mashxur</h1>
        <div className="prod__main">
           {DATA?.map((item, index)=> {
            return (
              <div className="prod__card">
              <div key={item.id} className="img__card">
                <img src={item.img} alt="" />
                <span className='p_icon'><CiHeart /></span>
              </div>
              <div className="text__card">
                <h3>{item.price} <img width={17} height={11} src="https://cdn.viberu.ru/products/jyxdo3uudij_320x203.jpg" alt="" /></h3>
                <del className='cdd'>{Math.trunc(item.price * 1.4)}</del>
                <br />
                <mark><small>{Math.trunc(item.price / 12)} so'm/oyiga</small></mark>
                <p>{item.text}</p>
                <small className='star'>⭐{item.star}   ({item.comment} sharxlar)</small>
                <br />
                <button onClick={()=> handleAddToCart(item)} className='card__btnP'> <TbShoppingBagPlus size={17}/> Ertaga</button>
              </div>
          </div>
            )
           })}
            
        </div>
    </div>
  )
}

export default Product