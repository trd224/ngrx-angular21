import { Component, computed, inject } from '@angular/core';
import { AppState } from '../../state/app.state';
import { Store } from '@ngrx/store';
import * as CartSelectors from '../../state/cart/cart.selectors';
import { Router } from '@angular/router';


@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {

  private store = inject(Store<AppState>)
  private router = inject(Router);
  cartItems$ = this.store.selectSignal(CartSelectors.selectAllCartItems);

  cartCount$ = computed(() => this.cartItems$().length);

  goToCart(){
    this.router.navigate(['/cart'])
  }

}
