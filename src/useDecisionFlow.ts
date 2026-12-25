import { useEffect, useReducer } from 'react';
import { BackHandler } from 'react-native';
import { otherOptions, pickOne } from './decide';
import { flowReducer, initialState } from './flow';

// Randomness stays here so the reducer remains pure.
export function useDecisionFlow() {
  const [state, dispatch] = useReducer(flowReducer, initialState);
  const atHome = state.step === 'home';

  // Android's back button returns home instead of closing the app mid-decision.
  useEffect(() => {
    if (atHome) return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      dispatch({ type: 'home' });
      return true;
    });
    return () => subscription.remove();
  }, [atHome]);

  return {
    state,
    start: () => dispatch({ type: 'start' }),
    goHome: () => dispatch({ type: 'home' }),
    editOptions: (options: string[]) => dispatch({ type: 'edit', options }),
    decide: (options: string[]) => dispatch({ type: 'decide', options, picked: pickOne(options) }),
    showGutCheck: () => dispatch({ type: 'continue' }),
    showAlternatives: () => {
      if (state.step !== 'gutCheck') return;
      dispatch({ type: 'disappointed', choice: pickOne(otherOptions(state.options, state.picked)) });
    },
  };
}
