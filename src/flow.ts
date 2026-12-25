import { otherOptions } from './decide';
import { MIN_OPTIONS } from './rules';

export type FlowState =
  | { step: 'home' }
  | { step: 'choices'; options: string[] }
  | { step: 'reveal'; options: string[]; picked: string }
  | { step: 'gutCheck'; options: string[]; picked: string }
  | { step: 'finalReveal'; options: string[]; picked: string; rejected: string };

type FlowAction =
  | { type: 'start' }
  | { type: 'edit'; options: string[] }
  | { type: 'decide'; options: string[]; picked: string }
  | { type: 'continue' }
  | { type: 'disappointed'; choice: string }
  | { type: 'home' };

export const initialState: FlowState = { step: 'home' };

// Actions that don't belong to the current step are ignored, e.g. a double tap.
export function flowReducer(state: FlowState, action: FlowAction): FlowState {
  switch (action.type) {
    case 'start':
      return { step: 'choices', options: Array<string>(MIN_OPTIONS).fill('') };
    case 'edit':
      return state.step === 'choices' ? { ...state, options: action.options } : state;
    case 'decide':
      return state.step === 'choices'
        ? { step: 'reveal', options: action.options, picked: action.picked }
        : state;
    case 'continue':
      return state.step === 'reveal' ? { ...state, step: 'gutCheck' } : state;
    case 'disappointed': {
      if (state.step !== 'gutCheck') return state;
      const alternatives = otherOptions(state.options, state.picked);
      if (!alternatives.includes(action.choice)) return state;
      return {
        step: 'finalReveal',
        options: state.options,
        picked: action.choice,
        rejected: state.picked,
      };
    }
    case 'home':
      return initialState;
  }
}
