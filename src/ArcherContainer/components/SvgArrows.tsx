import React from 'react';
import { Property } from 'csstype';
import Vector2 from '../../geometry/Vector2';
import {
  getPointCoordinatesFromAnchorPosition,
  resolveAutoAnchor,
} from '../../geometry/rectHelper';
import SvgArrow from '../../SvgArrow/SvgArrow';
import { SourceToTargetType } from '../../types';
import {
  createShapeObj,
  getMarkerId,
  getSourceToTargets,
  getStartMarkerId,
  getStartShapeInputs,
  hasOwnStartShape,
} from '../ArcherContainer.helpers';
import { ArcherContainerProps, SourceToTargetsArrayType } from '../ArcherContainer.types';
import { ElementRects } from '../ArcherContainer.hooks';

interface CommonProps {
  startMarker: ArcherContainerProps['startMarker'];
  endMarker: ArcherContainerProps['endMarker'];
  endShape: NonNullable<ArcherContainerProps['endShape']>;
  startShape: ArcherContainerProps['startShape'];
  strokeColor: NonNullable<ArcherContainerProps['strokeColor']>;
  strokeWidth: NonNullable<ArcherContainerProps['strokeWidth']>;
  strokeDasharray: ArcherContainerProps['strokeDasharray'];
  noCurves: ArcherContainerProps['noCurves'];
  lineStyle: ArcherContainerProps['lineStyle'];
  offset: ArcherContainerProps['offset'];
  uniqueId: string;
  rects: ElementRects;
  hitSlop?: number;
  cursor?: Property.Cursor;
}

const AdaptedArrow = (
  props: Omit<SourceToTargetType, 'order'> &
    CommonProps & {
      parentCoordinates: Vector2;
    },
) => {
  const style = props.style || {};
  const newStartMarker = style.startMarker || props.startMarker;
  const newEndMarker = style.endMarker ?? props.endMarker ?? true;

  const newEndShape = createShapeObj(style, props.endShape);
  const startShapeInputs = getStartShapeInputs(style, props.endShape, props.startShape);
  const newStartShape = createShapeObj(startShapeInputs.style, startShapeInputs.endShape);
  const endMarkerId = getMarkerId(props.uniqueId, props.source, props.target);
  // Without its own start shape, the start reuses the end marker (orient="auto-start-reverse").
  const startMarkerId = hasOwnStartShape(style, props.startShape)
    ? getStartMarkerId(props.uniqueId, props.source, props.target)
    : endMarkerId;

  const domAttributes = props.domAttributes;
  const cursor = props.cursor;
  const hitSlop = props.hitSlop;
  const newStrokeColor = style.strokeColor || props.strokeColor;
  const newStrokeWidth = style.strokeWidth || props.strokeWidth;
  const newStrokeDasharray = style.strokeDasharray || props.strokeDasharray;
  const newNoCurves = !!(style.noCurves || props.noCurves);
  const newLineStyle = style.lineStyle || props.lineStyle || (newNoCurves ? 'angle' : 'curve');
  const newOffset = props.offset || 0;

  const sourceRect = props.rects[props.source.id];
  const targetRect = props.rects[props.target.id];

  // Resolve 'auto' anchors here, where both rects are available: each endpoint anchors to
  // the edge that faces the other element, so arrows re-orient as elements move.
  const startingAnchorOrientation =
    props.source.anchor === 'auto'
      ? resolveAutoAnchor(sourceRect, targetRect)
      : props.source.anchor;

  const startingPoint = getPointCoordinatesFromAnchorPosition(
    startingAnchorOrientation,
    props.parentCoordinates,
    sourceRect,
  );

  const endingAnchorOrientation =
    props.target.anchor === 'auto'
      ? resolveAutoAnchor(targetRect, sourceRect)
      : props.target.anchor;

  const endingPoint = getPointCoordinatesFromAnchorPosition(
    endingAnchorOrientation,
    props.parentCoordinates,
    targetRect,
  );

  if (!startingPoint) {
    console.warn('[React Archer] Could not find starting point of element! Not drawing the arrow.');
    return null;
  }

  if (!endingPoint) {
    console.warn('[React Archer] Could not find target element! Not drawing the arrow.');
    return null;
  }

  return (
    <SvgArrow
      className={props.className}
      startingPoint={startingPoint}
      startingAnchorOrientation={startingAnchorOrientation}
      endingPoint={endingPoint}
      endingAnchorOrientation={endingAnchorOrientation}
      strokeColor={newStrokeColor}
      strokeWidth={newStrokeWidth}
      strokeDasharray={newStrokeDasharray}
      arrowLabel={props.label}
      startMarkerId={startMarkerId}
      endMarkerId={endMarkerId}
      lineStyle={newLineStyle}
      offset={newOffset}
      enableStartMarker={!!newStartMarker}
      disableEndMarker={!newEndMarker}
      startShape={newStartShape}
      endShape={newEndShape}
      domAttributes={domAttributes}
      hitSlop={hitSlop}
      cursor={cursor}
    />
  );
};

export const SvgArrows = (
  props: {
    parentCoordinates: Vector2 | null;
    sourceToTargetsMap: Record<string, SourceToTargetsArrayType>;
  } & CommonProps,
) => {
  const parentCoordinates = props.parentCoordinates;

  if (!parentCoordinates) {
    // This happens when the parent has not been measured yet
    return null;
  }

  return (
    <>
      {getSourceToTargets(props.sourceToTargetsMap).map((currentRelation) => (
        <AdaptedArrow
          key={JSON.stringify({
            source: currentRelation.source,
            target: currentRelation.target,
          })}
          source={currentRelation.source}
          target={currentRelation.target}
          className={currentRelation.className}
          label={currentRelation.label}
          style={currentRelation.style || {}}
          domAttributes={currentRelation.domAttributes}
          hitSlop={currentRelation.hitSlop}
          cursor={currentRelation.cursor}
          startMarker={props.startMarker}
          endMarker={props.endMarker}
          endShape={props.endShape}
          startShape={props.startShape}
          strokeColor={props.strokeColor}
          strokeWidth={props.strokeWidth}
          strokeDasharray={props.strokeDasharray}
          noCurves={props.noCurves}
          lineStyle={props.lineStyle}
          offset={props.offset}
          parentCoordinates={parentCoordinates}
          rects={props.rects}
          uniqueId={props.uniqueId}
        />
      ))}
    </>
  );
};
