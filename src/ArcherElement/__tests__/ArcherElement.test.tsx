import * as React from 'react';
import { vi, type Mock } from 'vitest';
import ArcherElement from '../ArcherElement';
import { RelationType } from '../../types';
import { fireEvent, render } from '@testing-library/react';
import { ArcherContainerContextProvider } from '../../ArcherContainer/ArcherContainer.context';

describe('ArcherElement', () => {
  let registerChildMock: Mock;
  let unregisterChildMock: Mock;
  let registerTransitionsMock: Mock;
  let unregisterTransitionsMock: Mock;

  const children = <div>hi</div>;
  const defaultProps = {
    relations: [],
    id: '',
    children,
  };

  type MockArcherContainerType = {
    registerTransitions: (...args: Array<any>) => any;
    unregisterTransitions: (...args: Array<any>) => any;
    registerChild: (...args: Array<any>) => any;
    unregisterChild: (...args: Array<any>) => any;
    children: React.ReactNode;
  };

  const MockArcherContainer = ({
    registerTransitions,
    unregisterTransitions,
    registerChild,
    unregisterChild,
    children,
  }: MockArcherContainerType) => (
    <ArcherContainerContextProvider
      value={{
        registerTransitions,
        unregisterTransitions,
        registerChild,
        unregisterChild,
      }}
    >
      {children}
    </ArcherContainerContextProvider>
  ); // For triggering relations props changes in a less contrived way

  class PassThrough extends React.Component<
    { relations: RelationType[]; newRelations: RelationType[]; id: string },
    any
  > {
    state = {
      relations: this.props.relations,
      newRelations: this.props.newRelations,
    };

    render() {
      const { relations, newRelations } = this.state;
      return (
        <ArcherElement {...this.props} relations={relations}>
          <div
            className="foo"
            onClick={() =>
              this.setState({
                relations: newRelations,
              })
            }
          >
            Update relations
          </div>
        </ArcherElement>
      );
    }
  }

  const mountContainer = (relations: Array<RelationType>, newRelations: Array<RelationType>) => {
    const props = { ...defaultProps, id: 'dumb-id' };
    return render(
      <MockArcherContainer
        registerChild={registerChildMock}
        unregisterChild={unregisterChildMock}
        registerTransitions={registerTransitionsMock}
        unregisterTransitions={unregisterTransitionsMock}
      >
        <PassThrough {...props} relations={relations} newRelations={newRelations} />
      </MockArcherContainer>,
    );
  };

  beforeEach(() => {
    registerChildMock = vi.fn();
    unregisterChildMock = vi.fn();
    registerTransitionsMock = vi.fn();
    unregisterTransitionsMock = vi.fn();
  });

  it('should register and unregister child on mounting ref callback', () => {
    const relations: RelationType[] = [];
    const wrapper = mountContainer(relations, []);
    // See we register the child
    expect(registerChildMock).toHaveBeenCalledWith('dumb-id', expect.anything());
    wrapper.unmount();
    // See we unregister the child and all transitions
    expect(unregisterChildMock).toHaveBeenCalledWith('dumb-id');
    expect(unregisterTransitionsMock).toHaveBeenCalledWith('dumb-id');
    expect(registerChildMock).toHaveBeenCalledTimes(1);
    expect(unregisterChildMock).toHaveBeenCalledTimes(1);
    expect(unregisterTransitionsMock).toHaveBeenCalledTimes(1);
  });

  describe('child ref', () => {
    const renderWithChild = (child: React.ReactElement) =>
      render(
        <MockArcherContainer
          registerChild={registerChildMock}
          unregisterChild={unregisterChildMock}
          registerTransitions={registerTransitionsMock}
          unregisterTransitions={unregisterTransitionsMock}
        >
          <ArcherElement id="with-ref">{child}</ArcherElement>
        </MockArcherContainer>,
      );

    it('should keep an object ref set on the child', () => {
      const childRef = React.createRef<HTMLDivElement>();
      renderWithChild(<div ref={childRef}>child</div>);

      expect(childRef.current).toBeInstanceOf(HTMLDivElement);
      expect(registerChildMock).toHaveBeenCalledWith('with-ref', childRef.current);
    });

    it('should keep a callback ref set on the child', () => {
      const childRef = vi.fn();
      renderWithChild(<div ref={childRef}>child</div>);

      expect(childRef).toHaveBeenCalledWith(expect.any(HTMLDivElement));
      expect(registerChildMock).toHaveBeenCalledWith('with-ref', childRef.mock.calls[0][0]);
    });
  });

  describe('lifecycle', () => {
    it('should call registerTransitions with sourceToTargets on mount if relations', () => {
      const relations: RelationType[] = [
        {
          targetId: 'toto',
          targetAnchor: 'top',
          sourceAnchor: 'left',
        },
      ];
      const sourceToTargets = [
        {
          source: {
            id: 'dumb-id',
            anchor: 'left',
          },
          target: {
            id: 'toto',
            anchor: 'top',
          },
          order: 0,
          label: undefined,
          style: undefined,
        },
      ];
      mountContainer(relations, []);
      expect(registerTransitionsMock).toHaveBeenCalledWith('dumb-id', sourceToTargets);
    });

    it('should call registerTransitions with proper sourceToTargets when relations change', () => {
      const relations: RelationType[] = [
        {
          targetId: 'toto',
          targetAnchor: 'top',
          sourceAnchor: 'right',
        },
      ];
      const newRelations: RelationType[] = [
        {
          targetId: 'toto',
          targetAnchor: 'top',
          sourceAnchor: 'left',
        },
      ];
      const sourceToTargets = [
        {
          source: {
            id: 'dumb-id',
            anchor: 'left',
          },
          target: {
            id: 'toto',
            anchor: 'top',
          },
          order: 0,
          label: undefined,
          style: undefined,
        },
      ];
      const wrapper = mountContainer(relations, newRelations);
      // Trigger update in ArcherElement
      fireEvent.click(wrapper.getByText('Update relations'));
      expect(registerTransitionsMock).toHaveBeenCalledWith('dumb-id', sourceToTargets);
    });

    it('should not call unregisterTransitions and registerTransitions when relation is the same', () => {
      const relations: RelationType[] = [
        {
          targetId: 'toto',
          targetAnchor: 'top',
          sourceAnchor: 'left',
        },
      ];
      const newRelations: RelationType[] = [
        {
          targetId: 'toto',
          targetAnchor: 'top',
          sourceAnchor: 'left',
        },
      ];
      const wrapper = mountContainer(relations, newRelations);
      // Will get called on mount regardless
      registerTransitionsMock.mockReset();
      // Trigger update in ArcherElement
      fireEvent.click(wrapper.getByText('Update relations'));
      expect(unregisterTransitionsMock).not.toHaveBeenCalled();
      expect(registerTransitionsMock).not.toHaveBeenCalled();
    });

    it('should still call registerTransitions on mount even if no relations', () => {
      const relations: RelationType[] = [];
      mountContainer(relations, []);
      expect(registerTransitionsMock).toHaveBeenCalled();
    });
  });
});
