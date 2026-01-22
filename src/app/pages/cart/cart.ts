import { Component, inject, OnInit } from '@angular/core';
import { AppState } from '../../state/app.state';
import { Store } from '@ngrx/store';
// import { selectAllCartItems } from '../../state/cart/cart.selectors';
import * as CartSelectors from '../../state/cart/cart.selectors';
import { CartItem } from '../../components/cart-item/cart-item';
import { TotalPriceBoard } from '../../components/total-price-board/total-price-board';

@Component({
  selector: 'app-cart',
  imports: [CartItem, TotalPriceBoard],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class Cart {
     private store = inject(Store<AppState>)
   
     // Signal from NgRx store (SSR-safe)
     cartItems = this.store.selectSignal(CartSelectors.selectAllCartItems);

 
    
     
}
