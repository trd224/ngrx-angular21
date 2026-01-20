import { createReducer, on } from "@ngrx/store";
import { IProduct } from "../../models/product.interface";
import { loadProducts, loadProductsFailure, loadProductsSuccess } from "./product.actions";

export interface ProductState {
    products: IProduct[];
    loading: boolean;
    error: any
}

export const initialState: ProductState = {
    products: [],
    loading: false,
    error: null
}

export const productReducer = createReducer(
    initialState,
    on(loadProducts, (state: ProductState) => ({...state, loading: true})),

    on(loadProductsSuccess, (state: ProductState, { products }) => ({...state, products: products, loading: false})),

    on(loadProductsFailure, (state: ProductState, { error }) => ({...state,   error: error, loading: false}))
)