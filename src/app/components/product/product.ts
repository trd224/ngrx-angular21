import { Component, effect, input, Input } from '@angular/core';
import { IProduct } from '../../models/product.interface';
import { AppState } from '../../state/app.state';
import { Store } from '@ngrx/store';
import { addToCart } from '../../state/cart/cart.actions';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.scss',
})
export class Product {

  // @Input() product!: IProduct;
  product = input<IProduct | undefined>();



  constructor(private store: Store<AppState>) {
      // effect(() => {
      //   console.log('Product input value:', this.product());
      // });
  }

  //  ngOnInit() {
  //   console.log('Product in ngOnInit:', this.product());
  // }

  addToCart(product: IProduct | undefined){
    // console.log("kkk")
     if (!product) {
      return; // or show error / disable button
    }
    console.log(product);
    this.store.dispatch(addToCart({product}))

  }

}
