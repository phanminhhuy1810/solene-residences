import React, { useEffect, useRef, useState } from 'react';
import { BrandMark } from './BrandMark';

export type NavTheme = 'hero' | 'light' | 'dark' | 'emerald';

interface NavbarProps {
  ready: boolean;
  theme: NavTheme;
  onOpenMenu: () => void;
  onScrollTo: (targetId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  ready,
  theme,
  onOpenMenu,
  onScrollTo,
}) => {
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 140) {
        setHidden(false);
      } else if (y > lastScrollY.current + 8) {
        setHidden(true);
      } else if (y < lastScrollY.current - 6) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isLightText = theme === 'hero' || theme === 'dark' || theme === 'emerald';

  const bgClass =
    theme === 'hero'
      ? 'bg-transparent border-transparent'
      : theme === 'dark'
        ? 'bg-[#0C100F]/80 backdrop-blur-md border-white/10'
        : theme === 'emerald'
          ? 'bg-[#12352C]/85 backdrop-blur-md border-[#C8A97E]/20'
          : 'bg-[#F6F3EC]/85 backdrop-blur-md border-[#12352C]/10';

  const ctaClass = isLightText
    ? 'border-[#F6F3EC]/35 text-[#F6F3EC] hover:bg-[#F6F3EC] hover:text-[#12352C]'
    : 'border-[#12352C]/25 text-[#12352C] hover:bg-[#12352C] hover:text-[#F6F3EC]';

  const linkClass = isLightText
    ? 'text-[#F6F3EC]/80 hover:text-[#C8A97E]'
    : 'text-[#171B19]/75 hover:text-[#12352C]';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${bgClass} ${
        !ready
          ? 'opacity-0 -translate-y-4 pointer-events-none'
          : hidden
            ? '-translate-y-full'
            : 'opacity-100 translate-y-0'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onScrollTo('hero')}
          className="focus:outline-none cursor-pointer"
          aria-label="Solène Residences Home"
        >
          <BrandMark variant={isLightText ? 'light' : 'dark'} size="md" />
        </button>

        {/* Center subtle quick links */}
        <nav className="hidden lg:flex items-center gap-8 text-[12px] tracking-[0.14em] uppercase font-normal">
          {[
            { label: 'Bộ sưu tập', id: 'collection' },
            { label: 'Không gian', id: 'showcase' },
            { label: 'Đặc quyền', id: 'privileges' },
            { label: 'Hành trình', id: 'process' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onScrollTo(item.id)}
              className={`transition-colors duration-300 cursor-pointer ${linkClass}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => onScrollTo('consultation')}
            className={`hidden sm:inline-flex btn-roll px-5 py-2.5 rounded-full border text-[11px] font-medium tracking-[0.16em] uppercase transition-colors duration-300 cursor-pointer ${ctaClass}`}
          >
            <span className="btn-roll-mask">
              <span className="btn-roll-inner">
                <span>Đặt lịch tư vấn</span>
                <span>Đặt lịch tư vấn</span>
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Mở menu điều hướng"
            data-cursor="MENU"
            className={`w-11 h-11 rounded-full border flex flex-col items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer ${
              isLightText
                ? 'border-[#F6F3EC]/35 hover:border-[#C8A97E] bg-[#12352C]/30'
                : 'border-[#12352C]/25 hover:border-[#12352C] bg-white/40'
            }`}
          >
            <span
              className={`w-4 h-[1.5px] rounded-full transition-colors ${
                isLightText ? 'bg-[#F6F3EC]' : 'bg-[#12352C]'
              }`}
            />
            <span
              className={`w-4 h-[1.5px] rounded-full transition-colors ${
                isLightText ? 'bg-[#C8A97E]' : 'bg-[#12352C]'
              }`}
            />
          </button>
        </div>
      </div>
    </header>
  );
};
