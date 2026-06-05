// promptTemplateNode.js
// Builds a prompt string from a multi-line template. Use {{variable}} placeholders
// that get filled in at runtime from the variables input handle.

import { Position } from 'reactflow';
import { createNode } from './nodeFactory';

export const PromptTemplateNode = createNode({
  title: 'Prompt Template',
  handles: [
    { type: 'target', position: Position.Left, id: 'variables' },
    { type: 'source', position: Position.Right, id: 'prompt' },
  ],
  fields: [
    {
      key: 'template',
      label: 'Template',
      type: 'textarea',
      defaultValue: 'You are a helpful assistant.\n\n{{input}}',
    },
  ],
  style: { width: 240 },
});
