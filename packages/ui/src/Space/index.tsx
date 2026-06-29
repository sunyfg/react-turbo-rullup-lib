import React from 'react';
import './style.css';

export interface SpaceProps {
  direction?: 'horizontal' | 'vertical';
  size?: 'sm' | 'md' | 'lg';
  wrap?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export const Space: React.FC<SpaceProps> = ({
  direction = 'horizontal',
  size = 'md',
  wrap = true,
  className = '',
  children,
}) => {
  const cls = [
    'space',
    `space--${direction}`,
    `space--${size}`,
    wrap ? 'space--wrap' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <div className={cls}>{children}</div>;
};
