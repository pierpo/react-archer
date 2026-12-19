import React from 'react';

const isReact19OrLater = parseInt(React.version, 10) >= 19;

/**
 * Reads the ref set on an element by its parent.
 * React 19 moved it to `props.ref` and warns when `element.ref` is accessed.
 */
export const getElementRef = <T>(element: React.ReactElement<any>): React.Ref<T> | undefined =>
  isReact19OrLater ? element.props?.ref : (element as any).ref;
