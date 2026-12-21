import {
  getEndShapeFromStyle,
  getSourceToTargets,
  createShapeObj,
  getMarkerId,
  getStartMarkerId,
  getStartShapeInputs,
} from './ArcherContainer.helpers';
import { SourceToTargetType } from '../types';
import { SourceToTargetsArrayType } from './ArcherContainer.types';

const relation = (id: string, order: number): SourceToTargetType => ({
  source: { id: `s-${id}`, anchor: 'bottom' },
  target: { id: `t-${id}`, anchor: 'top' },
  order,
});

describe('getEndShapeFromStyle', () => {
  it('defaults to arrow when no endShape is set', () => {
    expect(getEndShapeFromStyle({})).toEqual('arrow');
  });

  it('returns circle when the endShape declares a circle', () => {
    expect(getEndShapeFromStyle({ endShape: { circle: { radius: 4 } } })).toEqual('circle');
  });

  it('falls back to arrow when the endShape has no known shape key', () => {
    expect(getEndShapeFromStyle({ endShape: {} })).toEqual('arrow');
  });

  it('falls back to the container endShape when the style declares none', () => {
    expect(getEndShapeFromStyle({}, { circle: { radius: 2 } })).toEqual('circle');
  });

  it('prefers the style endShape over the container one', () => {
    expect(getEndShapeFromStyle({ endShape: { arrow: {} } }, { circle: { radius: 2 } })).toEqual(
      'arrow',
    );
  });
});

describe('getSourceToTargets', () => {
  it('flattens every entry and sorts them by order', () => {
    const map: Record<string, SourceToTargetsArrayType> = {
      a: [relation('a', 2)],
      b: [relation('b1', 0), relation('b2', 1)],
    };

    const result = getSourceToTargets(map);

    expect(result.map((r) => r.order)).toEqual([0, 1, 2]);
    expect(result).toHaveLength(3);
  });
});

describe('createShapeObj', () => {
  it('merges container endShape with the per-relation style (style wins)', () => {
    const result = createShapeObj(
      { endShape: { arrow: { arrowLength: 99 } } },
      { arrow: { arrowLength: 10, arrowThickness: 6 } },
    );

    expect(result).toEqual({ arrow: { arrowLength: 99, arrowThickness: 6 } });
  });

  it('uses the container circle when the style declares no endShape', () => {
    const result = createShapeObj({}, { circle: { radius: 2 } });

    expect(result).toEqual({ circle: { radius: 2 } });
  });
});

describe('getMarkerId', () => {
  it('concatenates the unique prefix with the source and target ids', () => {
    const id = getMarkerId('prefix', { id: 'a', anchor: 'top' }, { id: 'b', anchor: 'bottom' });
    expect(id).toEqual('prefixab');
  });
});

describe('getStartShapeInputs', () => {
  const endShape = { arrow: { arrowLength: 10 } };

  it('reuses the end shape inputs when no start shape is set', () => {
    const style = { endShape: { circle: { radius: 2 } } };
    expect(getStartShapeInputs(style, endShape)).toEqual({ style, endShape });
  });

  it('uses the container startShape, ignoring the relation endShape', () => {
    const startShape = { circle: { radius: 4 } };
    expect(getStartShapeInputs({ endShape: { arrow: {} } }, endShape, startShape)).toEqual({
      style: { endShape: undefined },
      endShape: startShape,
    });
  });

  it('uses the relation startShape first, falling back to the container startShape', () => {
    const startShape = { circle: { radius: 4 } };
    const style = { startShape: { circle: { radius: 6 } } };
    expect(getStartShapeInputs(style, endShape, startShape)).toEqual({
      style: { ...style, endShape: style.startShape },
      endShape: startShape,
    });
  });
});

describe('getStartMarkerId', () => {
  it('cannot collide with an end marker id', () => {
    const source = { id: 'a', anchor: 'bottom' } as const;
    // An end marker for a target whose id ends with "-start" would collide with a suffix.
    const endId = getMarkerId('u', source, { id: 'b-start', anchor: 'top' });
    const startId = getStartMarkerId('u', source, { id: 'b', anchor: 'top' });
    expect(startId).not.toEqual(endId);
  });
});
