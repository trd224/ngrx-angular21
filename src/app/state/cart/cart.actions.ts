import { createAction, props } from "@ngrx/store";
import { IProduct } from "../../models/product.interface";

export const addToCart = createAction('[Cart] Add To Cart', props<{product: IProduct}>());

export const increment = createAction('[Cart] Increment', props<{itemId: number}>());

export const decrement = createAction('[Cart] decrement', props<{itemId: number}>());

export const removeItem = createAction('[Cart] Remove Item', props<{itemId: number}>());