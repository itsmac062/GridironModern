import React from 'react';
import { cn } from '@/lib/utils';

const SettingCard = React.forwardRef(({ 
  className,
  title,
  description,
  children,
  ...props 
}, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden",
        className
      )}
      {...props}
    >
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
          {title}
        </h3>
        {description && (
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {description}
          </p>
        )}
      </div>
      <div className="p-6">
        {children}
      </div>
    </div>
  );
});

SettingCard.displayName = 'SettingCard';

const SettingCardItem = ({ 
  className,
  title,
  description,
  children,
  ...props 
}) => {
  return (
    <div 
      className={cn("flex items-center justify-between py-4", className)}
      {...props}
    >
      <div className="flex-1">
        <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100">
          {title}
        </h4>
        {description && (
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {description}
          </p>
        )}
      </div>
      {children && (
        <div className="ml-4">
          {children}
        </div>
      )}
    </div>
  );
};

export { SettingCard, SettingCardItem };
