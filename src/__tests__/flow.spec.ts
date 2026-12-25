import { flowReducer, initialState, type FlowState } from '../flow';

const options = ['a', 'b', 'c'];
const gutCheck: FlowState = { step: 'gutCheck', options, picked: 'b' };

describe('flowReducer', () => {
  it('goes from home to the gut check', () => {
    const choices = flowReducer(initialState, { type: 'start' });
    expect(choices).toEqual({ step: 'choices', options: ['', ''] });

    const reveal = flowReducer(choices, { type: 'decide', options, picked: 'b' });
    expect(reveal).toEqual({ step: 'reveal', options, picked: 'b' });

    expect(flowReducer(reveal, { type: 'continue' })).toEqual(gutCheck);
  });

  it('keeps edited options', () => {
    const state: FlowState = { step: 'choices', options: ['', ''] };
    expect(flowReducer(state, { type: 'edit', options })).toEqual({ step: 'choices', options });
  });

  it.each(['a', 'c'])('reveals the alternative "%s" after a disappointment', (choice) => {
    expect(flowReducer(gutCheck, { type: 'disappointed', choice })).toEqual({
      step: 'finalReveal',
      options,
      picked: choice,
      rejected: 'b',
    });
  });

  it.each(['b', 'not an option'])('refuses "%s" as an alternative', (choice) => {
    expect(flowReducer(gutCheck, { type: 'disappointed', choice })).toBe(gutCheck);
  });

  it('ignores actions that belong to another step', () => {
    expect(flowReducer(gutCheck, { type: 'edit', options: [] })).toBe(gutCheck);
    expect(flowReducer(gutCheck, { type: 'continue' })).toBe(gutCheck);
    expect(flowReducer(gutCheck, { type: 'decide', options, picked: 'a' })).toBe(gutCheck);
    expect(flowReducer(initialState, { type: 'disappointed', choice: 'a' })).toBe(initialState);
  });

  it('can return home', () => {
    expect(flowReducer(gutCheck, { type: 'home' })).toEqual(initialState);
  });
});
