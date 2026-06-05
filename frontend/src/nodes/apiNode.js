// apiNode.js
// Makes an HTTP request to a configurable endpoint and passes the response downstream.

import { Position } from 'reactflow';
import { createNode } from './nodeFactory';

export const APINode = createNode({
  title: 'API Request',
  handles: [
    { type: 'target', position: Position.Left, id: 'body' },
    { type: 'source', position: Position.Right, id: 'response' },
  ],
  fields: [
    {
      key: 'method',
      label: 'Method',
      type: 'select',
      options: ['GET', 'POST', 'PUT', 'DELETE'],
      defaultValue: 'GET',
    },
    { key: 'endpoint', label: 'URL', type: 'text', defaultValue: 'https://api.example.com' },
  ],
  style: { width: 240 },
});
