import { createReducer, on } from "@ngrx/store";
import { IProduct } from "../../models/product.interface";
import * as ProductActions from './product.actions';

export interface ProductState {
    products: IProduct[];
    loading: boolean;
    error: any | null
}

export const initialState: ProductState = {
    products: [],
    loading: false,
    error: null
}

export const productReducer = createReducer(
    initialState,
    on(ProductActions.loadProducts, (state: ProductState) => ({...state, loading: true})),

    on(ProductActions.loadProductsSuccess, (state: ProductState, { products }) => ({...state, products: products, loading: false})),

    on(ProductActions.loadProductsFailure, (state: ProductState, { error }) => ({...state,   error: error, loading: false}))
)