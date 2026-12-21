import React from 'react';
import { LineType, ShapeType, SourceToTargetType } from '../../types';
import { endShapeDefaultProp } from '../ArcherContainer.constants';
import {
  getEndShapeFromStyle,
  getSourceToTargets,
  getMarkerId,
  getStartMarkerId,
  getStartShapeInputs,
  hasOwnStartShape,
} from '../ArcherContainer.helpers';
import { SourceToTargetsArrayType } from '../ArcherContainer.types';
import { firstDefined } from '../../utils/firstDefined';

const circleMarker = (style: LineType, endShape: ShapeType) => () => {
  // Precedence: per-relation style -> container endShape -> hardcoded default.
  const radius = firstDefined(
    style.endShape?.circle?.radius,
    endShape.circle?.radius,
    endShapeDefaultProp.circle.radius,
  )!;

  const strokeWidth = firstDefined(
    style.endShape?.circle?.strokeWidth,
    endShape.circle?.strokeWidth,
    endShapeDefaultProp.circle.strokeWidth,
  )!;

  const strokeColor = firstDefined(
    style.endShape?.circle?.strokeColor,
    endShape.circle?.strokeColor,
    endShapeDefaultProp.circle.strokeColor,
  );

  const fillColor = firstDefined(
    style.endShape?.circle?.fillColor,
    endShape.circle?.fillColor,
    endShapeDefaultProp.circle.fillColor,
  );

  return {
    markerWidth: radius * 4,
    markerHeight: radius * 4,
    refX: radius * 2 + strokeWidth,
    refY: radius * 2,
    path: (
      <circle
        cx={radius * 2}
        cy={radius * 2}
        r={radius}
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth={strokeWidth}
      />
    ),
  };
};

const arrowMarker = (style: LineType, endShape: ShapeType, strokeColor: string) => () => {
  const newStrokeColor = style.strokeColor || strokeColor;
  const newArrowLength = firstDefined(
    style.endShape?.arrow?.arrowLength,
    endShape?.arrow?.arrowLength,
    endShapeDefaultProp.arrow.arrowLength,
  )!;
  const newArrowThickness = firstDefined(
    style.endShape?.arrow?.arrowThickness,
    endShape?.arrow?.arrowThickness,
    endShapeDefaultProp.arrow.arrowThickness,
  )!;
  const arrowPath = `M0,0 L0,${newArrowThickness} L${newArrowLength},${newArrowThickness / 2} z`;

  return {
    markerWidth: newArrowLength,
    markerHeight: newArrowThickness,
    refX: 0,
    refY: newArrowThickness / 2,
    path: <path d={arrowPath} fill={newStrokeColor} />,
  };
};

const buildShape = ({
  style,
  strokeColor,
  endShape,
}: {
  style: LineType;
  strokeColor: string;
  endShape: ShapeType;
}): {
  markerHeight: number;
  markerWidth: number;
  path: React.ReactNode;
  refX: number;
  refY: number;
} => {
  const chosenEndShape = getEndShapeFromStyle(style, endShape);

  const shapeMap = {
    circle: circleMarker(style, endShape),
    arrow: arrowMarker(style, endShape, strokeColor),
  };
  return shapeMap[chosenEndShape]();
};

const Marker = ({
  id,
  ...shapeInputs
}: {
  id: string;
  style: LineType;
  strokeColor: string;
  endShape: ShapeType;
}) => {
  const { markerHeight, markerWidth, path, refX, refY } = buildShape(shapeInputs);

  return (
    <marker
      id={id}
      markerWidth={markerWidth}
      markerHeight={markerHeight}
      refX={refX}
      refY={refY}
      orient="auto-start-reverse"
      markerUnits="strokeWidth"
    >
      {path}
    </marker>
  );
};

/** Generates all the markers
 * We want one marker per arrow so that each arrow can have
 * a different color or size. An arrow with its own start shape gets a second marker.
 * */
export const ArrowMarkers = ({
  sourceToTargetsMap,
  endShape,
  startShape,
  strokeColor,
  uniqueId,
}: {
  sourceToTargetsMap: Record<string, SourceToTargetsArrayType>;
  endShape: ShapeType;
  startShape?: ShapeType;
  strokeColor: string;
  uniqueId: string;
}) => {
  return (
    <>
      {getSourceToTargets(sourceToTargetsMap).map(
        ({ source, target, style = {} }: SourceToTargetType) => {
          const markerId = getMarkerId(uniqueId, source, target);

          return (
            <React.Fragment key={markerId}>
              <Marker id={markerId} style={style} endShape={endShape} strokeColor={strokeColor} />
              {hasOwnStartShape(style, startShape) && (
                <Marker
                  id={getStartMarkerId(uniqueId, source, target)}
                  strokeColor={strokeColor}
                  {...getStartShapeInputs(style, endShape, startShape)}
                />
              )}
            </React.Fragment>
          );
        },
      )}
    </>
  );
};
