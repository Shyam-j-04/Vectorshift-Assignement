// textNode.js

import { Position } from 'reactflow';
import { createNode } from './nodeFactory';

export const TextNode = createNode({
  title: 'Text',
  handles: [
    { type: 'source', position: Position.Right, id: 'output' },
  ],
  fields: [
    { key: 'text', label: 'Text', type: 'text', defaultValue: '{{input}}' },
  ],
});
