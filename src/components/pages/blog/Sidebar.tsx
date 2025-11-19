'use client'

import { FC, useEffect, useRef } from 'react';
import { ChevronRight, BookOpen } from 'lucide-react';
import { useTranslations } from 'next-intl';

type GuideSection = {
  id: string;
  number?: number;
  title: string;
  category?: string;
}

interface GuideSidebarProps {
  sections: GuideSection[];
  activeSectionId?: string;
  onSectionClick?: (sectionId: string) => void;
}

const GuideSidebar: FC<GuideSidebarProps> = ({
  sections,
  activeSectionId,
  onSectionClick
}) => {
  const t = useTranslations();
  const sidebarRef = useRef<HTMLDivElement>(null);
  const activeItemRef = useRef<HTMLLIElement>(null);
  
  const handleClick = (sectionId: string) => {
    if (onSectionClick) {
      onSectionClick(sectionId);
    }
  };

  // Auto-scroll sidebar to show active section
  useEffect(() => {
    if (activeSectionId && sidebarRef.current && activeItemRef.current) {
      const sidebar = sidebarRef.current;
      const activeItem = activeItemRef.current;
      
      const sidebarRect = sidebar.getBoundingClientRect();
      const activeItemRect = activeItem.getBoundingClientRect();
      
      // Check if active item is outside visible area
      const itemTop = activeItemRect.top - sidebarRect.top;
      const itemBottom = activeItemRect.bottom - sidebarRect.top;
      const sidebarHeight = sidebarRect.height;
      
      if (itemTop < 100 || itemBottom > sidebarHeight - 100) {
        // Scroll to center the active item in the sidebar
        const scrollTop = activeItem.offsetTop - sidebar.offsetTop - sidebarHeight / 2 + activeItem.offsetHeight / 2;
        sidebar.scrollTo({
          top: Math.max(0, scrollTop),
          behavior: 'smooth'
        });
      }
    }
  }, [activeSectionId]);

  return (
    <div className="w-[80%] mx-auto flex flex-col h-full">
      {/* Fixed Header with Progress */}
      <div className="bg-gradient-to-br from-orange-50 to-stone-100 p-6 rounded-t-2xl shadow-lg border border-stone-200 border-b-0">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-stone-200 rounded-lg">
            <BookOpen className="w-5 h-5 text-stone-700" />
          </div>
          <h2 className="text-stone-900 text-xl font-semibold">
            {t("Blog.Sidebar.GuideContents")}
          </h2>
        </div>
        
        {/* Always Visible Progress Indicator */}
        <div className="p-3 bg-white rounded-xl shadow-sm border border-stone-200">
          <div className="flex items-center justify-between text-sm text-black font-semibold mb-2">
            <span>{t("Blog.Sidebar.ReadingProgress")}</span>
            <span>{activeSectionId ? Math.round((sections.findIndex(s => s.id === activeSectionId) + 1) / sections.length * 100) : 0}%</span>
          </div>
          <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
            <div 
              className="h-full font-semibold bg-stone-400 rounded-full transition-all duration-500"
              style={{
                width: `${activeSectionId ? (sections.findIndex(s => s.id === activeSectionId) + 1) / sections.length * 100 : 0}%`
              }}
            />
          </div>
        </div>
      </div>

      {/* Scrollable Navigation */}
      <div 
        ref={sidebarRef}
        className="bg-gradient-to-br from-orange-50 to-stone-100 px-6 pb-6 rounded-b-2xl shadow-lg overflow-y-auto border border-stone-200 border-t-0 flex-1"
        style={{ maxHeight: 'calc(100vh - 280px)' }}
      >
        <nav className="pt-2">
          <ul className="space-y-2">
            {sections.map((section) => (
              <li
                key={section.id}
                ref={activeSectionId === section.id ? activeItemRef : null}
                className="group"
              >
                <a
                  href={`#${section.id}`}
                  onClick={() => handleClick(section.id)}
                  className={`
                    flex items-center gap-3 p-3 rounded-xl transition-all duration-300
                    ${activeSectionId === section.id
                      ? 'bg-stone-200 text-stone-800 shadow-sm'
                      : 'hover:bg-stone-100 text-stone-900'
                    }
                  `}
                >
                  <ChevronRight
                    className={`w-4 h-4 transition-transform duration-300
                      ${activeSectionId === section.id ? 'text-stone-700 translate-x-1' : 'text-stone-400 group-hover:translate-x-1'}
                    `}
                  />
                  
                  <div className="flex items-baseline gap-2">
                    {section.number && (
                      <span className={`font-semibold ${
                        activeSectionId === section.id ? 'text-stone-900' : 'text-stone-600'
                      }`}>
                        {section.number}.
                      </span>
                    )}
                    <span className={`font-medium transition-colors duration-300
                      ${activeSectionId === section.id ? 'text-stone-900' : 'text-stone-600'}
                    `}>
                      {section.title}
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default GuideSidebar;