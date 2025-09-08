'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { mainNavigation } from '@/lib/navigation';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { clsx } from 'clsx';

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();
  const [openSections, setOpenSections] = useState<string[]>(() => {
    // Auto-open the section that contains the current page
    const currentSection = mainNavigation.find(section =>
      pathname.startsWith(section.href) ||
      section.children?.some(child => pathname.startsWith(child.href))
    );
    return currentSection ? [currentSection.id] : [];
  });

  const toggleSection = (sectionId: string) => {
    setOpenSections(prev =>
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  return (
    <aside className={clsx('w-64 flex-shrink-0', className)}>
      <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto scrollbar-thin">
        <nav className="p-4">
          <div className="space-y-2">
            {mainNavigation.map((section) => {
              const isOpen = openSections.includes(section.id);
              const isActive = pathname.startsWith(section.href);
              const hasActiveChild = section.children?.some(child => 
                pathname.startsWith(child.href)
              );

              return (
                <div key={section.id}>
                  {/* Section Header */}
                  <div
                    className={clsx(
                      'flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer',
                      (isActive || hasActiveChild)
                        ? 'bg-primary-100 text-primary-900 dark:bg-primary-900/20 dark:text-primary-100'
                        : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-gray-100'
                    )}
                    onClick={() => toggleSection(section.id)}
                  >
                    <Link href={section.href} className="flex-1">
                      {section.title}
                    </Link>
                    {section.children && (
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleSection(section.id);
                        }}
                        className="ml-2 p-0.5 rounded hover:bg-black/5 dark:hover:bg-white/5"
                      >
                        {isOpen ? (
                          <ChevronDown className="h-4 w-4" />
                        ) : (
                          <ChevronRight className="h-4 w-4" />
                        )}
                      </button>
                    )}
                  </div>

                  {/* Section Children */}
                  {section.children && isOpen && (
                    <div className="ml-4 mt-1 space-y-1">
                      {section.children.map((child) => {
                        const isChildActive = pathname === child.href;
                        
                        return (
                          <Link
                            key={child.id}
                            href={child.href}
                            className={clsx(
                              'block rounded-lg px-3 py-2 text-sm transition-colors',
                              isChildActive
                                ? 'bg-primary-100 text-primary-900 font-medium dark:bg-primary-900/20 dark:text-primary-100'
                                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100'
                            )}
                          >
                            {child.title}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </nav>
      </div>
    </aside>
  );
}
