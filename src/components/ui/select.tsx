import React from 'react';

export const Select = React.forwardRef<HTMLSelectElement, any>((props, ref) => (
  <select ref={ref} {...props} />
));

export const SelectTrigger = React.forwardRef<HTMLButtonElement, any>((props, ref) => (
  <button ref={ref} {...props} />
));

export const SelectValue = React.forwardRef<HTMLSpanElement, any>(({ placeholder, ...props }, ref) => (
  <span ref={ref} {...props}>{props.children || placeholder}</span>
));

export const SelectContent = React.forwardRef<HTMLDivElement, any>((props, ref) => (
  <div ref={ref} {...props} />
));

export const SelectItem = React.forwardRef<HTMLDivElement, any>(({ value, ...props }, ref) => (
  <div ref={ref} data-value={value} {...props} />
));
