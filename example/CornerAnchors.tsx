import React from 'react';
import ArcherContainer from '../src/ArcherContainer/ArcherContainer';
import ArcherElement from '../src/ArcherElement/ArcherElement';
import Box from './components/Box';

const rowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
};

const CornerAnchors = () => {
  return (
    <div
      style={{
        height: '500px',
        margin: '50px',
      }}
    >
      <ArcherContainer strokeColor="#6366f1">
        <div style={rowStyle}>
          <ArcherElement id="top-left">
            <Box>Top left</Box>
          </ArcherElement>
          <ArcherElement id="top-right">
            <Box>Top right</Box>
          </ArcherElement>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', margin: '120px 0' }}>
          <ArcherElement
            id="center"
            relations={[
              { targetId: 'top-left', sourceAnchor: 'top-left', targetAnchor: 'bottom-right' },
              { targetId: 'top-right', sourceAnchor: 'top-right', targetAnchor: 'bottom-left' },
              {
                targetId: 'bottom-left',
                sourceAnchor: 'bottom-left',
                targetAnchor: 'top-right',
                style: { strokeColor: '#ec4899', lineStyle: 'angle' },
              },
              {
                targetId: 'bottom-right',
                sourceAnchor: 'bottom-right',
                targetAnchor: 'top-left',
                style: { strokeColor: '#ec4899', lineStyle: 'straight' },
              },
            ]}
          >
            <Box>Center</Box>
          </ArcherElement>
        </div>

        <div style={rowStyle}>
          <ArcherElement id="bottom-left">
            <Box>Bottom left</Box>
          </ArcherElement>
          <ArcherElement id="bottom-right">
            <Box>Bottom right</Box>
          </ArcherElement>
        </div>
      </ArcherContainer>
    </div>
  );
};

export default CornerAnchors;
