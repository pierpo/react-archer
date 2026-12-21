import React, { DOMAttributes } from 'react';
import { Property } from 'csstype';
import Vector2 from '../geometry/Vector2';
import { AnchorPositionType, ShapeType, ValidLineStyles } from '../types';
import { endShapeDefaultProp } from '../ArcherContainer/ArcherContainer.constants';
import {
  computeArrowPointAccordingToArrowHead,
  computeStartingAnchorPosition,
  computeEndingAnchorPosition,
  computeLabelDimensions,
  computePathString,
} from './SvgArrow.helpers';

type Props = {
  className?: string;
  startingPoint: Vector2;
  startingAnchorOrientation: AnchorPositionType;
  endingPoint: Vector2;
  endingAnchorOrientation: AnchorPositionType;
  strokeColor: string;
  strokeWidth: number;
  strokeDasharray?: string;
  arrowLabel?: React.ReactNode | null | undefined;
  startMarkerId: string;
  endMarkerId: string;
  lineStyle: ValidLineStyles;
  offset?: number;
  enableStartMarker?: boolean;
  disableEndMarker?: boolean;
  startShape: ShapeType;
  endShape: ShapeType;
  domAttributes?: DOMAttributes<SVGElement>;
  hitSlop?: number;
  cursor?: Property.Cursor;
};

/** Length taken by a marker at the end of the line, so the line stops where the marker starts. */
const getShapeLength = (shape: ShapeType) =>
  shape.circle
    ? (shape.circle.radius ?? endShapeDefaultProp.circle.radius) * 2
    : (shape.arrow?.arrowLength ?? endShapeDefaultProp.arrow.arrowLength) * 2;

const SvgArrow = ({
  className,
  startingPoint,
  startingAnchorOrientation,
  endingPoint,
  endingAnchorOrientation,
  strokeColor,
  strokeWidth,
  strokeDasharray,
  arrowLabel,
  startMarkerId,
  endMarkerId,
  lineStyle,
  offset,
  enableStartMarker,
  disableEndMarker,
  startShape,
  endShape,
  domAttributes,
  hitSlop = 10,
  cursor = 'pointer',
}: Props) => {
  const startShapeLength = getShapeLength(startShape);
  const endShapeLength = getShapeLength(endShape);

  // Starting point with arrow
  const { xPoint: xStart, yPoint: yStart } = computeArrowPointAccordingToArrowHead(
    startingPoint.x,
    startingPoint.y,
    enableStartMarker ? startShapeLength : 0,
    strokeWidth,
    startingAnchorOrientation,
    lineStyle,
    endingPoint.x,
    endingPoint.y,
  );

  // Ending point with arrow
  const { xPoint: xEnd, yPoint: yEnd } = computeArrowPointAccordingToArrowHead(
    endingPoint.x,
    endingPoint.y,
    disableEndMarker ? 0 : endShapeLength,
    strokeWidth,
    endingAnchorOrientation,
    lineStyle,
    startingPoint.x,
    startingPoint.y,
  );

  // Starting position
  const { xAnchor1, yAnchor1 } = computeStartingAnchorPosition(
    xStart,
    yStart,
    xEnd,
    yEnd,
    startingAnchorOrientation,
  );

  // Ending position
  const { xAnchor2, yAnchor2 } = computeEndingAnchorPosition(
    xStart,
    yStart,
    xEnd,
    yEnd,
    endingAnchorOrientation,
  );

  const pathString = computePathString({
    xStart,
    yStart,
    xAnchor1,
    yAnchor1,
    xAnchor2,
    yAnchor2,
    xEnd,
    yEnd,
    lineStyle,
    offset,
  });

  const { xLabel, yLabel, labelWidth, labelHeight } = computeLabelDimensions(
    xStart,
    yStart,
    xEnd,
    yEnd,
  );

  return (
    <g className={className}>
      <path
        d={pathString}
        style={{
          fill: 'none',
          stroke: strokeColor,
          strokeWidth,
          strokeDasharray,
        }}
        markerStart={enableStartMarker ? `url(#${startMarkerId})` : undefined}
        markerEnd={disableEndMarker ? undefined : `url(#${endMarkerId})`}
      />

      {/* This a thicker fake path to grab DOM events - makes clicking on the arrow more usable */}
      {domAttributes && (
        <path
          d={pathString}
          style={{
            fill: 'none',
            stroke: 'rgba(0, 0, 0, 0)',
            strokeWidth: hitSlop,
            cursor: domAttributes ? cursor : 'initial',
            pointerEvents: 'all',
          }}
          {...domAttributes}
        />
      )}

      {arrowLabel && (
        <foreignObject
          x={xLabel}
          y={yLabel}
          width={labelWidth}
          height={labelHeight}
          style={{
            overflow: 'visible',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translateX(-50%) translateY(-50%)',
              pointerEvents: 'all',
            }}
          >
            <div>{arrowLabel}</div>
          </div>
        </foreignObject>
      )}
    </g>
  );
};

export default SvgArrow;
