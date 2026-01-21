import { Component, inject } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { IProduct } from '../../models/product.interface';
import { Product } from '../../components/product/product';
import { toSignal } from '@angular/core/rxjs-interop';
import { AppState } from '../../state/app.state';
import { Store } from '@ngrx/store';
import * as ProductSelectors from '../../state/product/product.selectors';
import * as ProductActions from '../../state/product/product.actions';

@Component({
  selector: 'app-products',
  imports: [Product],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class Products {

  //private productService = inject(ProductService);

  // // Angular will WAIT for this during SSR
  // products$ = toSignal(
  //   this.productService.getAllProduct(),
  //   { initialValue: [] as IProduct[] }
  // );


  private store = inject(Store<AppState>)

  // Signal from NgRx store (SSR-safe)
  products$ = this.store.selectSignal(ProductSelectors.selectAllProduct);
  error$ = this.store.selectSignal(ProductSelectors.selectProductError);

  constructor(){
    this.store.dispatch(ProductActions.loadProducts());
  }

}


