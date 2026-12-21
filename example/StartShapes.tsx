import React from 'react';
import ArcherContainer from '../src/ArcherContainer/ArcherContainer';
import ArcherElement from '../src/ArcherElement/ArcherElement';
import Box from './components/Box';

const rowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  margin: '60px 0',
};

const StartShapes = () => {
  return (
    <div
      style={{
        height: '500px',
        margin: '50px',
      }}
    >
      {/* Every arrow starts with a circle and ends with an arrow. */}
      <ArcherContainer
        strokeColor="#6366f1"
        startMarker
        startShape={{
          circle: { radius: 3, fillColor: '#fff', strokeColor: '#6366f1', strokeWidth: 1 },
        }}
      >
        <div style={rowStyle}>
          <ArcherElement
            id="source1"
            relations={[{ targetId: 'target1', sourceAnchor: 'right', targetAnchor: 'left' }]}
          >
            <Box>Source 1</Box>
          </ArcherElement>
          <ArcherElement id="target1">
            <Box>Target 1</Box>
          </ArcherElement>
        </div>

        <div style={rowStyle}>
          <ArcherElement
            id="source2"
            relations={[
              {
                targetId: 'target2',
                sourceAnchor: 'right',
                targetAnchor: 'left',
                // Per-relation override: a filled pink circle at the start.
                style: {
                  strokeColor: '#ec4899',
                  startShape: {
                    circle: { radius: 4, fillColor: '#ec4899', strokeColor: '#ec4899' },
                  },
                },
              },
            ]}
          >
            <Box>Source 2</Box>
          </ArcherElement>
          <ArcherElement id="target2">
            <Box>Target 2</Box>
          </ArcherElement>
        </div>

        <div style={rowStyle}>
          <ArcherElement
            id="source3"
            relations={[
              {
                targetId: 'target3',
                sourceAnchor: 'right',
                targetAnchor: 'left',
                // A circle at the end too.
                style: {
                  endShape: { circle: { radius: 3, fillColor: '#6366f1', strokeColor: '#6366f1' } },
                },
              },
            ]}
          >
            <Box>Source 3</Box>
          </ArcherElement>
          <ArcherElement id="target3">
            <Box>Target 3</Box>
          </ArcherElement>
        </div>
      </ArcherContainer>
    </div>
  );
};

export default StartShapes;
