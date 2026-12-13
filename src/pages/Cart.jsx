import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromCart } from '../store/action'

function Cart() {

  const dispatch = useDispatch()
  const cart = useSelector(state => state.cart)
    
  const handleRemove = (product) =>{
    dispatch(removeFromCart(product))
  }

  return (
    <div className='container cart-container'>
      {/* <img src="https://uzum.uz/static/img/shopocat.490a4a1.png" alt="" />
      <h1 >Savatingiz hozircha bo‘sh
      </h1>
      <p>Bosh sahifadan boshlang — kerakli tovarni qidiruv orqali topishingiz yoki to‘plamlarni ko‘rishingiz mumkin</p>
      <button>Bosh sahifa</button> */}
      {
        cart.map((item)=>{
          return(
            <div key={item.id}>
                    <img src={item.img} alt="" />
                    <h3>{item.price}</h3>
                    <p>{item.text}</p>
                    <button onClick={()=> handleRemove(item)}>delete</button>
            </div>
          )
        })
      }



    </div>
  )
}

export default Cart