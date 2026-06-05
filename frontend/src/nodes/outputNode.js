// outputNode.js

import { Position } from 'reactflow';
import { createNode } from './nodeFactory';

export const OutputNode = createNode({
  title: 'Output',
  handles: [
    { type: 'target', position: Position.Left, id: 'value' },
  ],
  fields: [
    { key: 'outputName', label: 'Name', type: 'text', defaultValue: id => id.replace('customOutput-', 'output_') },
    { key: 'outputType', label: 'Type', type: 'select', options: ['Text', 'Image'], defaultValue: 'Text' },
  ],
});
