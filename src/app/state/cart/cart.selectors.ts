import { createSelector } from "@ngrx/store";
import { AppState } from "../app.state";

export const selectCartState = (state: AppState) => state.cart;

export const selectAllCartItems = createSelector(
    selectCartState,
    (state) => state.products
)