'use client';

import { useState, type ReactNode } from 'react';

const tabBtn: React.CSSProperties = {
  padding: '8px 20px',
  fontSize: 14,
  border: 'none',
  cursor: 'pointer',
  fontWeight: 500,
  transition: 'all 0.15s ease',
};

const activeBg =
  'hsla(var(--nextra-primary-hue, 200deg), var(--nextra-primary-saturation, 50%), var(--nextra-primary-lightness, 45%), 0.08)';
const activeBorder =
  '2px solid hsl(var(--nextra-primary-hue, 200deg) var(--nextra-primary-saturation, 50%) var(--nextra-primary-lightness, 45%))';

export function DemoBlock({
  children,
  code,
}: {
  children: ReactNode;
  code: string;
}) {
  const [tab, setTab] = useState<'preview' | 'code'>('preview');

  return (
    <div
      style={{
        border: '1px solid var(--nextra-border-color, #e5e7eb)',
        borderRadius: 8,
        overflow: 'hidden',
        marginBottom: 24,
      }}
    >
      {/* Tab bar */}
      <div
        style={{
          display: 'flex',
          borderBottom: '1px solid var(--nextra-border-color, #e5e7eb)',
        }}
      >
        <button
          onClick={() => setTab('preview')}
          style={{
            ...tabBtn,
            background: tab === 'preview' ? activeBg : 'transparent',
            opacity: tab === 'preview' ? 1 : 0.45,
            borderBottom: tab === 'preview' ? activeBorder : '2px solid transparent',
          }}
        >
          Preview
        </button>
        <button
          onClick={() => setTab('code')}
          style={{
            ...tabBtn,
            background: tab === 'code' ? activeBg : 'transparent',
            opacity: tab === 'code' ? 1 : 0.45,
            borderBottom: tab === 'code' ? activeBorder : '2px solid transparent',
          }}
        >
          Code
        </button>
      </div>

      {/* Content area */}
      <div style={{ padding: tab === 'code' ? 0 : 24 }}>
        {tab === 'preview' ? (
          children
        ) : (
          <pre
            style={{
              margin: 0,
              padding: 20,
              overflow: 'auto',
              fontSize: 13.5,
              lineHeight: 1.6,
              background: 'rgba(var(--nextra-bg, 250,250,250), 0.3)',
              color: 'inherit',
              border: 'none',
              borderRadius: 0,
            }}
          >
            <code>{code}</code>
          </pre>
        )}
      </div>
    </div>
  );
}
