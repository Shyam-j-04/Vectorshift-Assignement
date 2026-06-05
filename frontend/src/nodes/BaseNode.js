// BaseNode.js
// Shared wrapper for all pipeline nodes. Renders the title, border, and handles.

import { Handle } from 'reactflow';

const baseStyle = {
  width: 200,
  minHeight: 80,
  border: '1px solid black',
  borderRadius: 4,
  background: '#fff',
  padding: '8px',
  boxSizing: 'border-box',
};

export const BaseNode = ({ title, handles = [], style, children }) => (
  <div style={{ ...baseStyle, ...style }}>
    {handles.map(h => (
      <Handle
        key={h.id}
        type={h.type}
        position={h.position}
        id={h.id}
        style={h.style}
      />
    ))}
    <div style={{ fontWeight: 600, marginBottom: 6, borderBottom: '1px solid #eee', paddingBottom: 4 }}>
      <span>{title}</span>
    </div>
    <div>{children}</div>
  </div>
);
