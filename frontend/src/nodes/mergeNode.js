// mergeNode.js
// Joins two string inputs into one output using a configurable separator.

import { Position } from 'reactflow';
import { createNode } from './nodeFactory';

export const MergeNode = createNode({
  title: 'Merge',
  handles: [
    { type: 'target', position: Position.Left, id: 'input1', style: { top: '33%' } },
    { type: 'target', position: Position.Left, id: 'input2', style: { top: '67%' } },
    { type: 'source', position: Position.Right, id: 'output' },
  ],
  fields: [
    { key: 'separator', label: 'Separator', type: 'text', defaultValue: '\\n' },
  ],
});
