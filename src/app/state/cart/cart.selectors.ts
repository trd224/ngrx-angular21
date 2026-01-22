import { createSelector } from "@ngrx/store";
import { AppState } from "../app.state";

export const selectCartState = (state: AppState) => state.cart;

export const selectAllCartItems = createSelector(
    selectCartState,
    (state) => state.products
)

export const selectSubTotal = createSelector(
    selectCartState,
    (state) => state.subTotal
)

export const selectCartDeliveryPrice = createSelector(
  selectCartState,
  state => state.deliveryPrice
);

export const selectCartDiscount = createSelector(
  selectCartState,
  state => state.discount
);

export const selectTotalPrice = createSelector(
    selectCartState,
    (state) => state.totalPrice
)