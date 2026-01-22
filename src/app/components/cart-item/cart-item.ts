import { Component, inject, input } from '@angular/core';
import { IProduct } from '../../models/product.interface';
import { AppState } from '../../state/app.state';
import { Store } from '@ngrx/store';
import { decrement, increment, removeItem } from '../../state/cart/cart.actions';

@Component({
  selector: 'app-cart-item',
  imports: [],
  templateUrl: './cart-item.html',
  styleUrl: './cart-item.scss',
})
export class CartItem {
  item = input<IProduct | undefined>();
  store = inject(Store<AppState>);

  increment(itemId: number | undefined){
     if (!itemId) {
      return;
    }
    this.store.dispatch(increment({itemId}) )
  }

  decrement(itemId: number | undefined){
     if (!itemId) {
      return;
    }
    this.store.dispatch(decrement({itemId}) )
  }

  removeItem(itemId: number | undefined){
    if (!itemId) {
      return;
    }
    this.store.dispatch(removeItem({itemId}))
  }
}
