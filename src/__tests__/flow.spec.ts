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

  it('reveals the other one of two options after a disappointment', () => {
    const state: FlowState = { step: 'gutCheck', options: ['a', 'b'], picked: 'b' };
    expect(flowReducer(state, { type: 'disappointed' })).toEqual({
      step: 'finalReveal',
      options: ['a', 'b'],
      picked: 'a',
      rejected: 'b',
    });
  });

  it('asks for the wish when there are more options', () => {
    const wish = flowReducer(gutCheck, { type: 'disappointed' });
    expect(wish).toEqual({ step: 'wish', options, picked: 'b' });
    expect(flowReducer(wish, { type: 'wish', choice: 'c' })).toEqual({
      step: 'finalReveal',
      options,
      picked: 'c',
      rejected: 'b',
    });
  });

  it('ignores actions that belong to another step', () => {
    expect(flowReducer(gutCheck, { type: 'edit', options: [] })).toBe(gutCheck);
    expect(flowReducer(gutCheck, { type: 'wish', choice: 'a' })).toBe(gutCheck);
    expect(flowReducer(gutCheck, { type: 'continue' })).toBe(gutCheck);
    expect(flowReducer(gutCheck, { type: 'decide', options, picked: 'a' })).toBe(gutCheck);
    expect(flowReducer(initialState, { type: 'disappointed' })).toBe(initialState);
  });

  it('remembers at home whether a decision was made', () => {
    const decided = flowReducer(gutCheck, { type: 'home' });
    expect(decided).toEqual({ step: 'home', decided: true });
    expect(flowReducer(decided, { type: 'home' })).toBe(decided);

    const choices = flowReducer(decided, { type: 'start' });
    expect(flowReducer(choices, { type: 'home' })).toEqual({ step: 'home', decided: false });
  });
});
