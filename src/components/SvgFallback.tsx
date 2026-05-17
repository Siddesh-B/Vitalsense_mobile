import React from 'react';

export const Svg = ({ children, height, width, viewBox, fill, stroke, strokeWidth, ...props }: any) => {
  // Map back to standard SVG for web preview
  return (
    <svg 
      width={width} 
      height={height} 
      viewBox={viewBox} 
      fill={fill || 'none'} 
      stroke={stroke} 
      strokeWidth={strokeWidth}
      {...props}
    >
      {children}
    </svg>
  );
};

export const Path = (props: any) => <path {...props} />;
export const Circle = (props: any) => <circle {...props} />;
export const Rect = (props: any) => <rect {...props} />;
export const G = (props: any) => <g {...props} />;

export default Svg;
