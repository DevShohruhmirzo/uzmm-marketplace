import { createStore } from "redux";

  const initialState = {
    cart:[],
  }

  const cartReduser = (state = initialState , action)=>{
       switch (action.type) {
        case "Add_To_Cart":
            return {
                ...state,
                cart: [...state.cart, action.payload ]
            }
             case "Remove_From_Cart":
            return {
                ...state,
                cart: state.cart.filter((item) => item.id !== action.payload.id)
            }
       
        default:
            return state
       }
  }
  const store = createStore(cartReduser)
  export default store



