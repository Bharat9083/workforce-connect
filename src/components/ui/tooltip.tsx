import React from 'react';

interface TooltipProviderProps {
  children: React.ReactNode;
  delayDuration?: number;
}

export const TooltipProvider = ({ children, delayDuration = 300 }: TooltipProviderProps) => {
  return <div data-delay={delayDuration}>{children}</div>;
};

interface TooltipProps {
  children: React.ReactNode;
}

export const Tooltip = ({ children }: TooltipProps) => {
  return <div className="relative inline-block">{children}</div>;
};

interface TooltipTriggerProps {
  children: React.ReactNode;
  asChild?: boolean;
}

export const TooltipTrigger = ({ children, asChild }: TooltipTriggerProps) => {
  if (asChild) return <>{children}</>;
  return <div className="inline-block">{children}</div>;
};

interface TooltipContentProps {
  children: React.ReactNode;
  side?: 'top' | 'right' | 'bottom' | 'left';
}

export const TooltipContent = ({ children, side = 'top' }: TooltipContentProps) => {
  const [show, setShow] = React.useState(false);
  
  return (
    <div className="relative">
      {show && (
        <div className={`absolute z-50 px-2 py-1 text-sm text-white bg-gray-900 rounded whitespace-nowrap
          ${side === 'top' ? 'bottom-full mb-2 left-1/2 -translate-x-1/2' : ''}
          ${side === 'bottom' ? 'top-full mt-2 left-1/2 -translate-x-1/2' : ''}
          ${side === 'left' ? 'right-full mr-2 top-1/2 -translate-y-1/2' : ''}
          ${side === 'right' ? 'left-full ml-2 top-1/2 -translate-y-1/2' : ''}
        `}>
          {children}
        </div>
      )}
    </div>
  );
};
