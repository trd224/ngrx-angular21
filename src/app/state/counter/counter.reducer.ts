import { createReducer, on } from "@ngrx/store"
import { decrement, increment, reset } from "./counter.actions"

export interface counterState {
 count: number
}

export const initialCounterState : counterState= {
    count: 0
}

export const counterReducer = createReducer(
    initialCounterState,
    on(increment, (state: counterState) => {
        console.log(state)
        return {
            ...state,
            count: state.count + 1
        }
    }),
    on(decrement, (state: counterState ) => ({...state, count: state.count - 1})),
    on(reset, (state: counterState) => ({...state, count: 0})),


)