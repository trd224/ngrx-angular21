import { Component, effect, input, Input } from '@angular/core';
import { IProduct } from '../../models/product.interface';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.scss',
})
export class Product {

  // @Input() product!: IProduct;
  product = input<IProduct>();

    constructor() {
      // effect(() => {
      //   console.log('Product input value:', this.product());
      // });
  }

  //  ngOnInit() {
  //   console.log('Product in ngOnInit:', this.product());
  // }

}
