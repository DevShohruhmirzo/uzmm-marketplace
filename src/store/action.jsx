export const AddToCart = (product)=>{
    return {
        type:"Add_To_Cart",
        payload: product,
    }
}
export const removeFromCart = (product) =>{
    return{
        type:"Remove_From_Cart",
        payload:product,
    }
}




