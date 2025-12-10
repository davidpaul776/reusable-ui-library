import { useState } from 'react';
import { cn } from '../../lib/utils';

export function Tabs({ children, defaultTab = 0, className = '' }) {
  const [activeTab, setActiveTab] = useState(defaultTab);

  return (
    <div className={cn('w-full', className)}>
      <div className="border-b border-gray-200">
        <nav className="flex space-x-4">
          {children.map((child, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={cn(
                'py-2 px-4 text-sm font-medium border-b-2 transition-colors',
                activeTab === index
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              )}
            >
              {child.props.label}
            </button>
          ))}
        </nav>
      </div>
      <div className="mt-4">{children[activeTab]}</div>
    </div>
  );
}

export function TabPanel({ children, label }) {
  return <div>{children}</div>;
}
