import { Component, inject } from '@angular/core';
import { AppState } from '../../state/app.state';
import { Store } from '@ngrx/store';
import * as CartSelectors from '../../state/cart/cart.selectors';

@Component({
  selector: 'app-total-price-board',
  imports: [],
  templateUrl: './total-price-board.html',
  styleUrl: './total-price-board.scss',
})
export class TotalPriceBoard {
  private store = inject(Store<AppState>);
  subTotal = this.store.selectSignal(CartSelectors.selectSubTotal);
  deliveryPrice = this.store.selectSignal(CartSelectors.selectCartDeliveryPrice);
  discount = this.store.selectSignal(CartSelectors.selectCartDiscount);
  totalPrice = this.store.selectSignal(CartSelectors.selectTotalPrice);
 
}
