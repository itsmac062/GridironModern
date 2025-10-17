import React from 'react';
import { cn } from '@/lib/utils';

const StepIndicator = ({ steps, currentStep, className, ...props }) => {
  return (
    <div className={cn("flex items-center justify-between w-full", className)} {...props}>
      {steps.map((step, index) => {
        const isCompleted = index < currentStep - 1;
        const isCurrent = index === currentStep - 1;
        
        return (
          <React.Fragment key={step.id || index}>
            <div className="flex flex-col items-center">
              <div 
                className={cn(
                  "flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium",
                  isCompleted 
                    ? "bg-green-500 text-white" 
                    : isCurrent 
                      ? "bg-blue-500 text-white ring-2 ring-blue-200"
                      : "bg-gray-200 text-gray-600"
                )}
              >
                {isCompleted ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  index + 1
                )}
              </div>
              <span className={cn(
                "text-xs mt-2 font-medium",
                isCurrent ? "text-blue-600" : "text-gray-500"
              )}>
                {step.label}
              </span>
            </div>
            
            {index < steps.length - 1 && (
              <div className={cn(
                "flex-1 h-1 mx-2",
                isCompleted ? "bg-green-500" : "bg-gray-200"
              )} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export { StepIndicator };

export function StepIndicatorContainer({ children, className, ...props }) {
  return (
    <div className={cn("w-full max-w-3xl mx-auto px-4 py-6", className)} {...props}>
      {children}
    </div>
  );
}

export function StepContent({ children, className, ...props }) {
  return (
    <div className={cn("mt-8", className)} {...props}>
      {children}
    </div>
  );
}
