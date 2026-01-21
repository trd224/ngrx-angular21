import { createAction, props } from "@ngrx/store";
import { IProduct } from "../../models/product.interface";

export const addToCart = createAction('[Cart] Add To Cart', props<{product: IProduct}>());