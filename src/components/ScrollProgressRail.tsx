import React, { useEffect, useState } from 'react';
import { type NavTheme } from './Navbar';

interface ScrollProgressRailProps {
  theme: NavTheme;
}

const SECTION_LABELS: { id: string; label: string }[] = [
  { id: 'hero', label: '00 / KHỞI ĐẦU' },
  { id: 'editorial', label: '01 / TRIẾT LÝ' },
  { id: 'collection', label: '02 / BỘ SƯU TẬP' },
  { id: 'showcase', label: '03 / KHÔNG GIAN' },
  { id: 'privileges', label: '04 / ĐẶC QUYỀN' },
  { id: 'process', label: '05 / HÀNH TRÌNH' },
  { id: 'legacy', label: '06 / DI SẢN' },
  { id: 'consultation', label: '07 / TƯ VẤN' },
];

export const ScrollProgressRail: React.FC<ScrollProgressRailProps> = ({ theme }) => {
  const [progress, setProgress] = useState(0);
  const [activeLabel, setActiveLabel] = useState('00 / KHỞI ĐẦU');

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setProgress(pct);

      const mid = window.scrollY + window.innerHeight * 0.45;
      for (let i = SECTION_LABELS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_LABELS[i].id);
        if (el && el.offsetTop <= mid) {
          setActiveLabel(SECTION_LABELS[i].label);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isDarkSurface = theme === 'hero' || theme === 'dark' || theme === 'emerald';
  const trackColor = isDarkSurface ? 'rgba(246, 243, 236, 0.16)' : 'rgba(18, 53, 44, 0.14)';
  const fillColor = '#C8A97E';
  const textColor = isDarkSurface ? 'text-[#F6F3EC]/70' : 'text-[#12352C]/70';

  return (
    <div
      aria-hidden="true"
      className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-4 pointer-events-none"
    >
      <span
        className={`text-[9px] tracking-[0.24em] uppercase font-medium transition-colors duration-300 ${textColor}`}
        style={{ writingMode: 'vertical-rl' }}
      >
        {activeLabel}
      </span>
      <div
        className="w-[1.5px] h-28 rounded-full overflow-hidden relative"
        style={{ backgroundColor: trackColor }}
      >
        <div
          className="w-full rounded-full transition-transform duration-100 ease-out origin-top"
          style={{
            height: '100%',
            backgroundColor: fillColor,
            transform: `scaleY(${progress})`,
          }}
        />
      </div>
    </div>
  );
};
