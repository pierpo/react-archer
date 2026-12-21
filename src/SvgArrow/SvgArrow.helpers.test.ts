import { computeArrowDirectionVector, computeStartingAnchorPosition } from './SvgArrow.helpers';

describe('computeArrowDirectionVector', () => {
  it('points left', () => {
    expect(computeArrowDirectionVector('left')).toEqual({ arrowX: -1, arrowY: 0 });
  });

  it('points right', () => {
    expect(computeArrowDirectionVector('right')).toEqual({ arrowX: 1, arrowY: 0 });
  });

  it('points up for top', () => {
    expect(computeArrowDirectionVector('top')).toEqual({ arrowX: 0, arrowY: -1 });
  });

  it('points down for bottom', () => {
    expect(computeArrowDirectionVector('bottom')).toEqual({ arrowX: 0, arrowY: 1 });
  });

  it.each([
    ['top-left', -1, -1],
    ['top-right', 1, -1],
    ['bottom-left', -1, 1],
    ['bottom-right', 1, 1],
  ] as const)('points diagonally outward for %s', (anchor, signX, signY) => {
    const { arrowX, arrowY } = computeArrowDirectionVector(anchor);
    expect(arrowX).toBeCloseTo(signX * Math.SQRT1_2);
    expect(arrowY).toBeCloseTo(signY * Math.SQRT1_2);
  });

  it('returns a zero vector for middle/unknown orientations', () => {
    expect(computeArrowDirectionVector('middle')).toEqual({ arrowX: 0, arrowY: 0 });
    expect(computeArrowDirectionVector('auto')).toEqual({ arrowX: 0, arrowY: 0 });
  });
});

describe('computeStartingAnchorPosition', () => {
  it('leaves a corner at 45° (same offset on both axes)', () => {
    // From (0, 0) to (100, 40): the smallest span is 40, so the control point is 20 away on each axis.
    expect(computeStartingAnchorPosition(0, 0, 100, 40, 'bottom-right')).toEqual({
      xAnchor1: 20,
      yAnchor1: 20,
    });
  });
});
