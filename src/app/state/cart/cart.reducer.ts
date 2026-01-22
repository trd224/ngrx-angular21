import { createReducer, on } from "@ngrx/store";
import { IProduct } from "../../models/product.interface";
import { addToCart, decrement, increment, removeItem } from "./cart.actions";

export interface CartState {
    products: IProduct[],
    subTotal: number;
    deliveryPrice: number;
    discount: number;
    totalPrice: number;
}

export const initialState: CartState = {
    products: [],
    subTotal: 0,
    deliveryPrice: 50,   // example fixed delivery charge
    discount: 0,
    totalPrice: 0
}

export function calculateSubTotal(products: IProduct[]){
    return products.reduce((total, product) => total + (product.price * product.quantity), 0);
}

export function calculateTotal(subTotal: number,deliveryPrice: number,discount: number) {
  return subTotal + deliveryPrice - discount;
}

export const cartReducer = createReducer(
    initialState,
    on(addToCart, (state, {product}) => {
        const updatedProducts = [...state.products, product];
        const subTotal = calculateSubTotal(updatedProducts);
        const totalPrice = calculateTotal(subTotal, state.deliveryPrice, state.discount);
        return {
            ...state, 
            products: updatedProducts,
            subTotal: subTotal,
            totalPrice: totalPrice
        }
    }),

   on(increment, (state, {itemId}) => {
    const updatedProducts = state.products.map((product) => {
        return product.id === itemId ? {...product, quantity: product.quantity + 1} : product
    })
     const subTotal = calculateSubTotal(updatedProducts);
     const totalPrice = calculateTotal(subTotal, state.deliveryPrice, state.discount);

    return {
        ...state,
        products: updatedProducts,
        subTotal: subTotal,
        totalPrice: totalPrice
    }

   }),

   on(decrement, (state, {itemId}) => {
    const updatedProducts = state.products.map((product) => {
        return product.id === itemId ? {...product, quantity: product.quantity - 1} : product
    })
    const subTotal = calculateSubTotal(updatedProducts);
    const totalPrice = calculateTotal(subTotal, state.deliveryPrice, state.discount);
    return {
        ...state,
        products: updatedProducts,
        subTotal: subTotal,
        totalPrice: totalPrice
    }
   }),

   on(removeItem, (state, {itemId}) => {
    const updatedProducts = state.products.filter((product) => {
        return product.id !== itemId 
    })
    const subTotal = calculateSubTotal(updatedProducts);
    const totalPrice = calculateTotal(subTotal, state.deliveryPrice, state.discount);
    return {
        ...state,
        products: updatedProducts,
        subTotal: subTotal,
        totalPrice: totalPrice
    }
   })
)