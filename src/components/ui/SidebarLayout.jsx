import { useState } from 'react';
import { cn } from '../../lib/utils';

export function SidebarLayout({ sidebar, children, className = '' }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className={cn('flex h-screen overflow-hidden', className)}>
      {/* Sidebar */}
      <aside
        className={cn(
          'bg-gray-800 text-white transition-all duration-300 ease-in-out',
          isOpen ? 'w-64' : 'w-0'
        )}
      >
        <div className={cn('h-full overflow-y-auto', !isOpen && 'hidden')}>
          {sidebar}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header with toggle */}
        <header className="bg-white border-b border-gray-200 px-4 py-3">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-600 hover:text-gray-900 focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </header>

        {/* Main content area */}
        <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

export function SidebarNav({ children, className = '' }) {
  return <nav className={cn('p-4 space-y-2', className)}>{children}</nav>;
}

export function SidebarNavItem({ children, active = false, onClick, className = '' }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full text-left px-4 py-2 rounded-lg transition-colors duration-200',
        active
          ? 'bg-gray-700 text-white'
          : 'text-gray-300 hover:bg-gray-700 hover:text-white',
        className
      )}
    >
      {children}
    </button>
  );
}
