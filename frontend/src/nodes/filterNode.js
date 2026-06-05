// filterNode.js
// Routes input to a "true" or "false" output based on a condition expression.

import { Position } from 'reactflow';
import { createNode } from './nodeFactory';

export const FilterNode = createNode({
  title: 'Filter',
  handles: [
    { type: 'target', position: Position.Left, id: 'input' },
    { type: 'source', position: Position.Right, id: 'true', style: { top: '33%' } },
    { type: 'source', position: Position.Right, id: 'false', style: { top: '67%' } },
  ],
  fields: [
    { key: 'condition', label: 'Condition', type: 'text', defaultValue: 'value > 0' },
  ],
  style: { width: 220 },
  render: () => (
    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, fontSize: 10, marginTop: 4 }}>
      <span style={{ color: '#16a34a' }}>✓ true</span>
      <span style={{ color: '#dc2626' }}>✗ false</span>
    </div>
  ),
});
