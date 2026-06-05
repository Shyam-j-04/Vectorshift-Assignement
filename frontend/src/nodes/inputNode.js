// inputNode.js

import { Position } from 'reactflow';
import { createNode } from './nodeFactory';

export const InputNode = createNode({
  title: 'Input',
  handles: [
    { type: 'source', position: Position.Right, id: 'value' },
  ],
  fields: [
    { key: 'inputName', label: 'Name', type: 'text', defaultValue: id => id.replace('customInput-', 'input_') },
    { key: 'inputType', label: 'Type', type: 'select', options: ['Text', 'File'], defaultValue: 'Text' },
  ],
});
