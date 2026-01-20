import { createAction, props } from "@ngrx/store";
import { IProduct } from "../../models/product.interface";

export const loadProducts = createAction('[Product] Load Products');

export const loadProductsSuccess = createAction(
    '[Product] Load Product Success',
    props<{products: IProduct[]}>()
)

export const loadProductsFailure = createAction(
    '[Product] Load Product Failure',
    props<{error: any}>()
)