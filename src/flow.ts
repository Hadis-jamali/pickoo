import { otherOptions, type Result } from './decide';
import { MIN_OPTIONS } from './rules';

export type FlowState =
  | { step: 'home'; decided: boolean }
  | { step: 'choices'; options: string[] }
  | ({ step: 'reveal' | 'gutCheck' | 'wish' | 'finalReveal' } & Result);

type FlowAction =
  | { type: 'start' }
  | { type: 'edit'; options: string[] }
  | { type: 'decide'; options: string[]; picked: string }
  | { type: 'continue' }
  | { type: 'disappointed' }
  | { type: 'wish'; choice: string }
  | { type: 'home' };

export const initialState: FlowState = { step: 'home', decided: false };

const revealWish = ({ options, picked }: Result, wish: string): FlowState => ({
  step: 'finalReveal',
  options,
  picked: wish,
  rejected: picked,
});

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
      const others = otherOptions(state.options, state.picked);
      return others.length === 1 ? revealWish(state, others[0]) : { ...state, step: 'wish' };
    }
    case 'wish':
      return state.step === 'wish' ? revealWish(state, action.choice) : state;
    case 'home':
      return state.step === 'home' ? state : { step: 'home', decided: 'picked' in state };
  }
}
