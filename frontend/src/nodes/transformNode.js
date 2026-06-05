// transformNode.js
// Applies a text transformation (uppercase, lowercase, trim, or reverse) to its input.

import { Position } from 'reactflow';
import { createNode } from './nodeFactory';

export const TransformNode = createNode({
  title: 'Transform',
  handles: [
    { type: 'target', position: Position.Left, id: 'input' },
    { type: 'source', position: Position.Right, id: 'output' },
  ],
  fields: [
    {
      key: 'operation',
      label: 'Operation',
      type: 'select',
      options: ['Uppercase', 'Lowercase', 'Trim', 'Reverse'],
      defaultValue: 'Uppercase',
    },
  ],
});
