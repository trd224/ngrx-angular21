import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from '../../state/app.state';
import { decrement, increment, reset } from '../../state/counter/counter.actions';
import { Observable } from 'rxjs';
import { selectCount } from '../../state/counter/counter.selector';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-counter',
  imports: [AsyncPipe],
  templateUrl: './counter.html',
  styleUrl: './counter.scss',
})
export class Counter {

  count$: Observable<number>
  constructor(private store: Store<AppState>){
    this.count$ = this.store.select(selectCount)
  }

  increment(){
    this.store.dispatch(increment())
  }

  decrement(){
    this.store.dispatch(decrement())
  }

  reset(){
    this.store.dispatch(reset())
  }

}
