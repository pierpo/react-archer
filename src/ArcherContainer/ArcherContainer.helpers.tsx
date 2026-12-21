import {
  ValidShapeTypes,
  LineType,
  SourceToTargetType,
  ShapeType,
  EntityRelationType,
} from '../types';
import { SourceToTargetsArrayType } from './ArcherContainer.types';

const possibleShapes: Array<ValidShapeTypes> = ['arrow', 'circle'];

const getDeclaredShape = (shape?: ShapeType): ValidShapeTypes | undefined =>
  shape
    ? (Object.keys(shape) as ValidShapeTypes[]).find((key) => possibleShapes.includes(key))
    : undefined;

/** Precedence: per-relation style -> container endShape -> arrow. */
export const getEndShapeFromStyle = (shapeObj: LineType, containerEndShape?: ShapeType) =>
  getDeclaredShape(shapeObj.endShape) ?? getDeclaredShape(containerEndShape) ?? possibleShapes[0];

export const getSourceToTargets = (
  sourceToTargetsMap: Record<string, SourceToTargetsArrayType>,
): SourceToTargetType[] => {
  // Object.values is unavailable in IE11
  const jaggedSourceToTargets = Object.keys(sourceToTargetsMap).map(
    (key: string) => sourceToTargetsMap[key],
  );
  // Flatten
  return ([] as SourceToTargetType[]).concat
    .apply([], jaggedSourceToTargets)
    .sort((a, b) => a.order - b.order);
};

export const createShapeObj = (style: LineType, endShape: ShapeType) => {
  const chosenEndShape = getEndShapeFromStyle(style, endShape);
  const shapeObjMap = {
    arrow: () => ({
      arrow: {
        ...endShape?.arrow,
        ...style.endShape?.arrow,
      },
    }),
    circle: () => ({
      circle: {
        ...endShape?.circle,
        ...style.endShape?.circle,
      },
    }),
  };
  return shapeObjMap[chosenEndShape]();
};

/** Whether the start of the line has its own shape, instead of reusing the end one. */
export const hasOwnStartShape = (style: LineType, startShape?: ShapeType) =>
  !!(style.startShape || startShape);

/**
 * Inputs to build the start shape with the end shape helpers.
 * Precedence: per-relation startShape -> container startShape -> end shape.
 */
export const getStartShapeInputs = (
  style: LineType,
  endShape: ShapeType,
  startShape?: ShapeType,
): { style: LineType; endShape: ShapeType } => {
  if (style.startShape) {
    return { style: { ...style, endShape: style.startShape }, endShape: startShape ?? endShape };
  }

  if (startShape) {
    return { style: { ...style, endShape: undefined }, endShape: startShape };
  }

  return { style, endShape };
};

/** Generates an id for an arrow marker
 * Useful to have one marker per arrow so that each arrow
 * can have a different color!
 * */
export const getMarkerId = (
  uniqueId: string,
  source: EntityRelationType,
  target: EntityRelationType,
): string => {
  return `${uniqueId}${source.id}${target.id}`;
};

/** Prefixed (not suffixed) so it can't collide with an end marker id, which starts with uniqueId. */
export const getStartMarkerId = (
  uniqueId: string,
  source: EntityRelationType,
  target: EntityRelationType,
): string => `start-${getMarkerId(uniqueId, source, target)}`;
