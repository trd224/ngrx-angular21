import { IProduct } from "../models/product.interface";
import { counterState } from "./counter/counter.reducer";

export interface AppState {
    counter: counterState,
    products: IProduct[]
}