import React from 'react';

type PossibleRef<T> = React.Ref<T> | undefined;

const setRef = <T>(ref: PossibleRef<T>, value: T | null) => {
  if (typeof ref === 'function') {
    ref(value);
  } else if (ref) {
    (ref as React.MutableRefObject<T | null>).current = value;
  }
};

export const mergeRefs =
  <T>(...refs: Array<PossibleRef<T>>) =>
  (value: T | null) => {
    refs.forEach((ref) => setRef(ref, value));
  };
