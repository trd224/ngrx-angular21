import { createReducer, on } from "@ngrx/store";
import { IProduct } from "../../models/product.interface";
import { addToCart } from "./cart.actions";

export interface CartState {
    products: IProduct[],
    //totalPrice: number
}

export const initialState: CartState = {
    products: [],
    //totalPrice: 0
}

export const cartReducer = createReducer(
    initialState,
    on(addToCart, (state, {product}) => {
        const updatedCart = [...state.products, product];
        return {
            ...state, 
            products: updatedCart
        }
    })
)