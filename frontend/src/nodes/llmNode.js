// llmNode.js

import { Position } from 'reactflow';
import { createNode } from './nodeFactory';

export const LLMNode = createNode({
  title: 'LLM',
  handles: [
    { type: 'target', position: Position.Left, id: 'system', style: { top: `${100 / 3}%` } },
    { type: 'target', position: Position.Left, id: 'prompt', style: { top: `${200 / 3}%` } },
    { type: 'source', position: Position.Right, id: 'response' },
  ],
  render: () => <span style={{ fontSize: 12, color: '#555' }}>This is a LLM.</span>,
});
