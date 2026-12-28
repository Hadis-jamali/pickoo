import { useReducer } from 'react';
import { pickOne } from './decide';
import { flowReducer, initialState } from './flow';

// Randomness stays here so the reducer remains pure.
export function useDecisionFlow() {
  const [state, dispatch] = useReducer(flowReducer, initialState);

  return {
    state,
    start: () => dispatch({ type: 'start' }),
    goHome: () => dispatch({ type: 'home' }),
    editOptions: (options: string[]) => dispatch({ type: 'edit', options }),
    decide: (options: string[]) => dispatch({ type: 'decide', options, picked: pickOne(options) }),
    showGutCheck: () => dispatch({ type: 'continue' }),
    disappointed: () => dispatch({ type: 'disappointed' }),
    choose: (choice: string) => dispatch({ type: 'wish', choice }),
  };
}
