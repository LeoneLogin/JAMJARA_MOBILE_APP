import { useSyncExternalStore } from 'react';

type BoundStore<T> = {
  (): T;
  <U>(selector: (state: T) => U): U;
  getState: () => T;
  setState: (
    partial: T | Partial<T> | ((state: T) => T | Partial<T>),
    replace?: boolean
  ) => void;
  getInitialState: () => T;
  subscribe: (listener: (state: T, previousState: T) => void) => () => void;
};

const identity = <T,>(state: T) => state;

type Initializer<T> = (
  setState: BoundStore<T>['setState'],
  getState: BoundStore<T>['getState'],
  store: Pick<BoundStore<T>, 'setState' | 'getState' | 'getInitialState' | 'subscribe'>
) => T;

export function createBoundStore<T>(initializer: Initializer<T>): BoundStore<T> {
  let state: T;
  const listeners = new Set<(state: T, previousState: T) => void>();

  const setState: BoundStore<T>['setState'] = (partial, replace) => {
    const nextState =
      typeof partial === 'function'
        ? (partial as (state: T) => T | Partial<T>)(state)
        : partial;
    if (Object.is(nextState, state)) {
      return;
    }

    const previousState = state;
    state =
      (replace ?? (typeof nextState !== 'object' || nextState === null))
        ? (nextState as T)
        : Object.assign({}, state, nextState);

    listeners.forEach((listener) => listener(state, previousState));
  };

  const getState: BoundStore<T>['getState'] = () => state;
  const subscribe: BoundStore<T>['subscribe'] = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };

  const storeApi = {
    setState,
    getState,
    getInitialState: () => initialState,
    subscribe,
  };

  const initialState = (state = initializer(setState, getState, storeApi));

  const useBoundStore = (<U>(selector?: (state: T) => U) => {
    const select = (selector ?? identity) as (state: T) => U;
    const snapshot = useSyncExternalStore(subscribe, getState, () => initialState);
    return select(snapshot);
  }) as BoundStore<T>;

  useBoundStore.getState = getState;
  useBoundStore.setState = setState;
  useBoundStore.getInitialState = () => initialState;
  useBoundStore.subscribe = subscribe;

  return useBoundStore;
}
