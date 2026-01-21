import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideState, provideStore } from '@ngrx/store';
import { counterReducer } from './state/counter/counter.reducer';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { productReducer } from './state/product/product.reducer';
import { ProductEffects } from './state/product/product.effects';
import { provideEffects } from '@ngrx/effects';
import { cartReducer } from './state/cart/cart.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes), provideClientHydration(withEventReplay()),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch()),
    provideStore(),
    provideState({name: "counter", reducer: counterReducer}),
    provideState({ name: 'products', reducer: productReducer }),
    provideState({ name: 'cart', reducer: cartReducer }),
    provideEffects([ProductEffects]),
]
};
