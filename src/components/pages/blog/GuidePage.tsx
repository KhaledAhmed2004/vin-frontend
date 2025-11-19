'use client'
import { useState, useEffect } from 'react';
import GuideSidebar from './Sidebar';
import { BookOpen, Search, Shield, Car, Wrench, AlertTriangle, Cpu, MapPin, Plane, Code, ArrowRight, CheckCircle, Zap, Settings, DollarSign } from 'lucide-react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';

type GuideSection = {
  id: string;
  number?: number;
  title: string;
  content?: string;
  icon?: React.ReactNode;
};


type CallToActionProps = {
  locale: string;
  t: (key: string) => string;
  sectionId: string;
};

const CallToAction = ({ locale , t, sectionId }: CallToActionProps) => {
  // Define section-specific CTA configurations with localized text
  const ctaConfigs = {
    'introduction': {
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-100',
      buttonColor: 'bg-blue-800 hover:bg-blue-900',
      title: t("Blog.GuidePage.CTAs.introduction.title"),
      subtitle: t("Blog.GuidePage.CTAs.introduction.subtitle"),
      buttonText: t("Blog.GuidePage.CTAs.introduction.button"),
      href: `/${locale}/manufacturer`,
      icon: <Car className="w-5 h-5" />
    },
    'decode': {
      bgColor: 'bg-green-50',
      borderColor: 'border-green-100',
      buttonColor: 'bg-green-800 hover:bg-green-900',
      title: t("Blog.GuidePage.CTAs.decode.title"),
      subtitle: t("Blog.GuidePage.CTAs.decode.subtitle"),
      buttonText: t("Blog.GuidePage.CTAs.decode.button"),
      href: `/${locale}`,
      icon: <Search className="w-5 h-5" />
    },
    'manufacturers': {
      bgColor: 'bg-red-50',
      borderColor: 'border-red-100',
      buttonColor: 'bg-red-800 hover:bg-red-900',
      title: t("Blog.GuidePage.CTAs.manufacturers.title"),
      subtitle: t("Blog.GuidePage.CTAs.manufacturers.subtitle"),
      buttonText: t("Blog.GuidePage.CTAs.manufacturers.button"),
      href: `/${locale}/manufacturer`,
      icon: <Shield className="w-5 h-5" />
    },
    'history': {
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-100',
      buttonColor: 'bg-purple-800 hover:bg-purple-900',
      title: t("Blog.GuidePage.CTAs.history.title"),
      subtitle: t("Blog.GuidePage.CTAs.history.subtitle"),
      buttonText: t("Blog.GuidePage.CTAs.history.button"),
      href: `/${locale}/pricing`,
      icon: <Car className="w-5 h-5" />
    },
    'standards': {
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-100',
      buttonColor: 'bg-orange-800 hover:bg-orange-900',
      title: t("Blog.GuidePage.CTAs.standards.title"),
      subtitle: t("Blog.GuidePage.CTAs.standards.subtitle"),
      buttonText: t("Blog.GuidePage.CTAs.standards.button"),
      href: `/${locale}/manufacturer`,
      icon: <Wrench className="w-5 h-5" />
    },
    'find-vin': {
      bgColor: 'bg-teal-50',
      borderColor: 'border-teal-100',
      buttonColor: 'bg-teal-800 hover:bg-teal-900',
      title: t("Blog.GuidePage.CTAs.find-vin.title"),
      subtitle: t("Blog.GuidePage.CTAs.find-vin.subtitle"),
      buttonText: t("Blog.GuidePage.CTAs.find-vin.button"),
      href: `/${locale}`,
      icon: <MapPin className="w-5 h-5" />
    },
    'faq': {
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-100',
      buttonColor: 'bg-yellow-800 hover:bg-yellow-900',
      title: t("Blog.GuidePage.CTAs.faq.title"),
      subtitle: t("Blog.GuidePage.CTAs.faq.subtitle"),
      buttonText: t("Blog.GuidePage.CTAs.faq.button"),
      href: `/${locale}`,
      icon: <AlertTriangle className="w-5 h-5" />
    },
    'free-vin-check': {
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-100',
      buttonColor: 'bg-emerald-800 hover:bg-emerald-900',
      title: t("Blog.GuidePage.CTAs.free-vin-check.title"),
      subtitle: t("Blog.GuidePage.CTAs.free-vin-check.subtitle"),
      buttonText: t("Blog.GuidePage.CTAs.free-vin-check.button"),
      href: `/${locale}`,
      icon: <CheckCircle className="w-5 h-5" />
    },
    'report-interpretation': {
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-100',
      buttonColor: 'bg-indigo-800 hover:bg-indigo-900',
      title: t("Blog.GuidePage.CTAs.report-interpretation.title"),
      subtitle: t("Blog.GuidePage.CTAs.report-interpretation.subtitle"),
      buttonText: t("Blog.GuidePage.CTAs.report-interpretation.button"),
      href: `/${locale}/pricing`,
      icon: <Search className="w-5 h-5" />
    },
    'ev-vin-decoding': {
      bgColor: 'bg-lime-50',
      borderColor: 'border-lime-100',
      buttonColor: 'bg-lime-800 hover:bg-lime-900',
      title: t("Blog.GuidePage.CTAs.ev-vin-decoding.title"),
      subtitle: t("Blog.GuidePage.CTAs.ev-vin-decoding.subtitle"),
      buttonText: t("Blog.GuidePage.CTAs.ev-vin-decoding.button"),
      href: `/${locale}`,
      icon: <Zap className="w-5 h-5" />
    },
    'business-api': {
      bgColor: 'bg-gray-50',
      borderColor: 'border-gray-100',
      buttonColor: 'bg-gray-800 hover:bg-gray-900',
      title: t("Blog.GuidePage.CTAs.business-api.title"),
      subtitle: t("Blog.GuidePage.CTAs.business-api.subtitle"),
      buttonText: t("Blog.GuidePage.CTAs.business-api.button"),
      href: `/${locale}/chinesevindecoderapi`,
      icon: <Settings className="w-5 h-5" />
    },
    'pricing-guide': {
      bgColor: 'bg-rose-50',
      borderColor: 'border-rose-100',
      buttonColor: 'bg-rose-800 hover:bg-rose-900',
      title: t("Blog.GuidePage.CTAs.pricing-guide.title"),
      subtitle: t("Blog.GuidePage.CTAs.pricing-guide.subtitle"),
      buttonText: t("Blog.GuidePage.CTAs.pricing-guide.button"),
      href: `/${locale}/pricing`,
      icon: <DollarSign className="w-5 h-5" />
    }
  };

  const config = ctaConfigs[sectionId as keyof typeof ctaConfigs] || ctaConfigs.introduction;

  return (
    <div className={`${config.bgColor} rounded-xl p-6 mt-8 border ${config.borderColor}`}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-stone-900">
            {config.title}
          </h3>
          <p className="text-stone-700 mt-2">
            {config.subtitle}
          </p>
        </div>
        <Link href={config.href} className={`flex items-center gap-2 ${config.buttonColor} text-white px-6 py-3 rounded-lg transition-colors`}>
          {config.buttonText}
          {config.icon}
        </Link>
      </div>
    </div>
  );
};


const GuidePage = () => {
  const t = useTranslations();
  const [activeSection, setActiveSection] = useState('introduction');
  const locale = useLocale();


  const guideSections: GuideSection[] = [
    {
      id: 'introduction',
      number: 1,
      title: t("Blog.GuidePage.title1"),
      icon: <BookOpen className="w-6 h-6 text-blue-600" />,
      content: t("Blog.GuidePage.content1"),
    },
    {
      id: 'decode',
      number: 2,
      title: t("Blog.GuidePage.title2"),
      icon: <Search className="w-6 h-6 text-blue-600" />,
      content: t("Blog.GuidePage.content2"),
    },
    {
      id: 'manufacturers',
      number: 3,
      title: t("Blog.GuidePage.title3"),
      icon: <Shield className="w-6 h-6 text-blue-600" />,
      content:t("Blog.GuidePage.content3"),
    },
    {
      id: 'history',
      number: 4,
      title: t("Blog.GuidePage.title4"),
      icon: <Car className="w-6 h-6 text-blue-600" />,
      content: t("Blog.GuidePage.content4"),
    },
    {
      id: 'standards',
      number: 5,
      title: t("Blog.GuidePage.title5"),
      icon: <Wrench className="w-6 h-6 text-blue-600" />,
      content: t("Blog.GuidePage.content5"),
    },
    {
      id: 'find-vin',
      number: 6,
      title: t("Blog.GuidePage.title6"),
      icon: <MapPin className="w-6 h-6 text-blue-600" />,
      content: t("Blog.GuidePage.content6"),
    },
    {
      id: 'faq',
      number: 7,
      title: t("Blog.GuidePage.title7"),
      icon: <AlertTriangle className="w-6 h-6 text-blue-600" />,
      content: t("Blog.GuidePage.content7"),
    },
    {
      id: 'free-vin-check',
      number: 8,
      title: t("Blog.GuidePage.title8"),
      icon: <CheckCircle className="w-6 h-6 text-blue-600" />,
      content: t("Blog.GuidePage.content8"),
    },
    {
      id: 'report-interpretation',
      number: 9,
      title: t("Blog.GuidePage.title9"),
      icon: <Search className="w-6 h-6 text-blue-600" />,
      content: t("Blog.GuidePage.content9"),
    },
    {
      id: 'ev-vin-decoding',
      number: 10,
      title: t("Blog.GuidePage.title10"),
      icon: <Zap className="w-6 h-6 text-blue-600" />,
      content: t("Blog.GuidePage.content10"),
    },
    // {
    //   id: 'business-api',
    //   number: 11,
    //   title: t("Blog.GuidePage.title11"),
    //   icon: <Settings className="w-6 h-6 text-blue-600" />,
    //   content: t("Blog.GuidePage.content11"),
    // },
    {
      id: 'pricing-guide',
      number: 11,
      title: t("Blog.GuidePage.title12"),
      icon: <DollarSign className="w-6 h-6 text-blue-600" />,
      content: t("Blog.GuidePage.content12"),
    }
  ];
  

  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const sections = guideSections.map(section => {
            const element = document.getElementById(section.id);
            if (element) {
              const rect = element.getBoundingClientRect();
              return {
                id: section.id,
                top: rect.top,
                bottom: rect.bottom,
                height: rect.height
              };
            }
            return null;
          }).filter(Boolean);

          if (sections.length > 0) {
            // Use a more stable detection method
            const headerOffset = 150; // Account for header and some padding
            let currentSection = null;
            
            // First, find sections that are currently visible
            const visibleSections = sections.filter(section => 
              section && section.bottom > 0 && section.top < window.innerHeight
            );
            
            if (visibleSections.length > 0) {
              // Among visible sections, find the one that's most prominently displayed
              let bestSection = visibleSections[0];
              let bestScore = -1;
              
              visibleSections.forEach(section => {
                if (section) {
                  // Calculate visibility score
                  const visibleTop = Math.max(0, section.top);
                  const visibleBottom = Math.min(window.innerHeight, section.bottom);
                  const visibleHeight = Math.max(0, visibleBottom - visibleTop);
                  
                  // Prefer sections that cross the header line
                  const crossesHeaderLine = section.top <= headerOffset && section.bottom > headerOffset;
                  let score = visibleHeight / section.height;
                  
                  // Bonus for sections that cross the header line
                  if (crossesHeaderLine) {
                    score += 0.5;
                  }
                  
                  // Small penalty for sections that are too far from the top
                  if (section.top > headerOffset * 2) {
                    score -= 0.2;
                  }
                  
                  if (score > bestScore) {
                    bestScore = score;
                    bestSection = section;
                  }
                }
              });
              
              currentSection = bestSection;
            } else {
              // If no sections are visible, find the closest one
              let closestSection = sections[0];
              let closestDistance = Math.abs(sections[0]?.top || 0);
              
              sections.forEach(section => {
                if (section) {
                  const distance = Math.abs(section.top);
                  if (distance < closestDistance) {
                    closestDistance = distance;
                    closestSection = section;
                  }
                }
              });
              
              currentSection = closestSection;
            }
            
            if (currentSection && currentSection.id !== activeSection) {
              setActiveSection(currentSection.id);
            }
          }
          
          ticking = false;
        });
        ticking = true;
      }
    };

    // Initial call to set active section
    setTimeout(handleScroll, 100);
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [guideSections, activeSection]);

  return (
    <div className="flex rtl:flex-row-reverse min-h-screen  mx-auto bg-gray-50 p-10 mt-10 ">
      <div className="w-4/6 ">
        <div className="w-[80%] ml-[20%] ">
          {/* Header Section */}
          <div className="bg-white rounded-2xl p-8 mb-8 shadow-lg">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {t("Blog.GuidePage.heading")}
            </h2>
            <p className="text-gray-600 text-lg">
            {t("Blog.GuidePage.subheading")}
            </p>
          </div>
          
          {/* Content Sections */}
          {guideSections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="mb-12 bg-white rounded-2xl p-8 shadow-lg transition-all duration-300 hover:shadow-xl"
            >
              <div className="mb-6">
                <div className="flex text-amber-900 items-center gap-4">
                  {section.icon}
                  <h2 className="text-2xl font-bold  flex items-center text-[#94584C]  gap-2">
                    {section.number && (
                      <span className="text-[#94584C] ">{section.number}. </span>
                    )}
                    {section.title}
                  </h2>
                </div>
              </div>
              
              <div className="prose prose-lg max-w-none">
                {section.content?.split('\n').map((paragraph, index) => {
                  // Handle code blocks
                  if (paragraph.trim().startsWith('```') && paragraph.trim().endsWith('```')) {
                    return (
                      <pre key={index} className="bg-gray-100 p-4 rounded-lg overflow-x-auto mb-4">
                        <code className="text-sm text-gray-800">
                          {paragraph.trim().replace(/```/g, '')}
                        </code>
                      </pre>
                    );
                  }
                  
                  // Handle multi-line code blocks
                  if (paragraph.trim().startsWith('```')) {
                    return (
                      <pre key={index} className="bg-gray-100 p-4 rounded-lg overflow-x-auto mb-4">
                        <code className="text-sm text-gray-800">
                          {paragraph.trim().replace('```', '')}
                        </code>
                      </pre>
                    );
                  }
                  
                  if (paragraph.trim().endsWith(':')) {
                    return (
                      <h3 key={index} className="font-semibold text-gray-800 mt-6 mb-2">
                        {paragraph.trim()}
                      </h3>
                    );
                  }
                  
                  if (paragraph.trim().startsWith('•')) {
                    return (
                      <ul key={index} className="list-disc pl-6 mb-4">
                        {paragraph.split('•').map((item, i) => (
                          item.trim() && (
                            <li key={i} className="text-gray-700 mb-2">
                              {item.trim()}
                            </li>
                          )
                        ))}
                      </ul>
                    );
                  }
                  
                  // Skip empty paragraphs
                  if (!paragraph.trim()) {
                    return null;
                  }
                  
                  return (
                    <p key={index} className="text-gray-700 leading-relaxed mb-4">
                      {paragraph.trim()}
                    </p>
                  );
                })}
              </div>
              <CallToAction locale={locale} t={t} sectionId={section.id} />
            </section>
          ))}
        </div>
      </div>
      
      <div className="h-screen sticky top-20  w-2/6">
        <GuideSidebar
          sections={guideSections}
          activeSectionId={activeSection}
          onSectionClick={setActiveSection}
        />
      </div>
    </div>
  );
};

export default GuidePage;