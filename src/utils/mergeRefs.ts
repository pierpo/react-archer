import React from 'react';

type PossibleRef<T> = React.Ref<T> | undefined;

const isReact19OrLater = parseInt(React.version, 10) >= 19;

/**
 * Reads the ref set on an element by its parent.
 * React 19 moved it to `props.ref` and warns when `element.ref` is accessed.
 */
export const getElementRef = <T>(element: React.ReactElement<any>): PossibleRef<T> =>
  isReact19OrLater ? element.props?.ref : (element as any).ref;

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
