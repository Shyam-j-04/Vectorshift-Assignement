// nodeFactory.js
// createNode(config) → a React component. Pass a config object describing
// the node's title, handles, and fields; get back a fully-wired node component.
//
// config shape:
//   title    {string}   - displayed in the node header
//   handles  {array}    - [{ type, position, id, style? }]
//                          `id` is the short suffix — the factory prefixes `${nodeId}-`
//   fields   {array}    - [{ key, label, type, defaultValue?, options? }]
//                          type: 'text' | 'select' | 'textarea'
//                          defaultValue may be a function (id) => string
//   style    {object?}  - overrides for the wrapper div style
//   render   {fn?}      - render({ id, data, values }) → JSX for custom content

import { useState } from 'react';
import { BaseNode } from './BaseNode';

const FieldInput = ({ field, value, onChange }) => {
  const labelStyle = { display: 'flex', alignItems: 'center', gap: 4, marginBottom: 4, fontSize: 12 };
  const inputStyle = { flex: 1, fontSize: 12 };

  if (field.type === 'select') {
    return (
      <label style={labelStyle}>
        <span>{field.label}:</span>
        <select value={value} onChange={onChange} style={inputStyle}>
          {field.options.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </label>
    );
  }

  if (field.type === 'textarea') {
    return (
      <label style={{ display: 'flex', flexDirection: 'column', gap: 2, marginBottom: 4, fontSize: 12 }}>
        <span>{field.label}:</span>
        <textarea
          value={value}
          onChange={onChange}
          rows={3}
          style={{ resize: 'vertical', fontSize: 12 }}
        />
      </label>
    );
  }

  return (
    <label style={labelStyle}>
      <span>{field.label}:</span>
      <input type="text" value={value} onChange={onChange} style={inputStyle} />
    </label>
  );
};

const resolveDefault = (field, id) =>
  typeof field.defaultValue === 'function'
    ? field.defaultValue(id)
    : (field.defaultValue ?? '');

export const createNode = ({ title, handles = [], fields = [], style, render }) => {
  const NodeComponent = ({ id, data }) => {
    const [values, setValues] = useState(() =>
      Object.fromEntries(
        fields.map(f => [f.key, data?.[f.key] ?? resolveDefault(f, id)])
      )
    );

    const resolvedHandles = handles.map(h => ({ ...h, id: `${id}-${h.id}` }));

    const handleChange = key => e =>
      setValues(prev => ({ ...prev, [key]: e.target.value }));

    return (
      <BaseNode title={title} handles={resolvedHandles} style={style}>
        {fields.map(field => (
          <FieldInput
            key={field.key}
            field={field}
            value={values[field.key]}
            onChange={handleChange(field.key)}
          />
        ))}
        {render?.({ id, data, values })}
      </BaseNode>
    );
  };

  NodeComponent.displayName = `${title.replace(/\s+/g, '')}Node`;
  return NodeComponent;
};
