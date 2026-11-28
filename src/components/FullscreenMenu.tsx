import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { X, ArrowUpRight } from 'lucide-react';
import { MENU_ITEMS } from '../data/residences';
import { BrandMark } from './BrandMark';

interface FullscreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (targetId: string) => void;
}

export const FullscreenMenu: React.FC<FullscreenMenuProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const archRef = useRef<HTMLDivElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setRendered(true);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!rendered || !overlayRef.current) return;

    const ctx = gsap.context(() => {
      if (isOpen) {
        gsap.fromTo(
          overlayRef.current,
          { clipPath: 'circle(0% at 94% 5%)' },
          {
            clipPath: 'circle(155% at 94% 5%)',
            duration: 0.78,
            ease: 'power4.inOut',
          }
        );

        gsap.fromTo(
          itemsRef.current.filter(Boolean),
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.055,
            delay: 0.22,
            ease: 'power3.out',
          }
        );

        gsap.fromTo(
          archRef.current,
          { scale: 0.9, opacity: 0, y: 24 },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 0.65,
            delay: 0.28,
            ease: 'power3.out',
          }
        );
      } else {
        gsap.to(overlayRef.current, {
          clipPath: 'circle(0% at 94% 5%)',
          duration: 0.62,
          ease: 'power3.inOut',
          onComplete: () => setRendered(false),
        });
      }
    }, overlayRef);

    return () => ctx.revert();
  }, [isOpen, rendered]);

  if (!rendered && !isOpen) return null;

  const activeItem = MENU_ITEMS[hoveredIdx] ?? MENU_ITEMS[0];

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menu điều hướng Solène Residences"
      className="fixed inset-0 z-[95] bg-[#12352C] text-[#F6F3EC] flex flex-col justify-between overflow-hidden"
      style={{ clipPath: 'circle(0% at 94% 5%)' }}
    >
      {/* Top Bar */}
      <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between shrink-0">
        <BrandMark variant="light" size="md" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng menu"
          data-cursor="ĐÓNG"
          className="w-11 h-11 rounded-full border border-[#F6F3EC]/30 hover:border-[#C8A97E] flex items-center justify-center text-[#F6F3EC] hover:rotate-90 transition-all duration-300 cursor-pointer"
        >
          <X className="w-5 h-5" strokeWidth={1.5} />
        </button>
      </div>

      {/* Main Content */}
      <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 flex-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 py-4">
        {/* Left Navigation List */}
        <div className="lg:col-span-7 flex flex-col items-start gap-2 sm:gap-3">
          <span className="text-[11px] tracking-[0.25em] uppercase text-[#C8A97E] mb-2">
            ĐIỀU HƯỚNG KIẾN TRÚC
          </span>
          {MENU_ITEMS.map((item, idx) => {
            const isActive = idx === hoveredIdx;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  itemsRef.current[idx] = el;
                }}
                type="button"
                onMouseEnter={() => setHoveredIdx(idx)}
                onFocus={() => setHoveredIdx(idx)}
                onClick={() => {
                  onClose();
                  setTimeout(() => onNavigate(item.targetId), 320);
                }}
                className={`group flex items-baseline gap-4 text-left transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'opacity-100 translate-x-3'
                    : 'opacity-40 hover:opacity-100 hover:translate-x-3'
                }`}
              >
                <span className="text-xs font-mono text-[#C8A97E] tracking-widest">
                  0{idx + 1}
                </span>
                <span className="text-3xl sm:text-5xl lg:text-[3.4rem] font-medium tracking-[-0.02em] leading-[1.15]">
                  {item.label}
                </span>
                <ArrowUpRight
                  className={`w-5 h-5 text-[#C8A97E] transition-all duration-300 ${
                    isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
                  }`}
                  strokeWidth={1.5}
                />
              </button>
            );
          })}
        </div>

        {/* Right Arch-Framed Preview Image */}
        <div
          ref={archRef}
          className="hidden lg:flex lg:col-span-5 flex-col items-center justify-center"
        >
          <div className="relative w-[340px] xl:w-[390px] h-[440px] xl:h-[500px] arch-frame overflow-hidden border border-[#C8A97E]/30 shadow-2xl bg-[#0B231D]">
            {MENU_ITEMS.map((item, idx) => (
              <img
                key={item.id}
                src={item.image}
                alt={item.label}
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                  idx === hoveredIdx
                    ? 'opacity-100 scale-100'
                    : 'opacity-0 scale-105 pointer-events-none'
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B231D]/60 via-transparent to-transparent pointer-events-none" />
          </div>
          <p className="mt-4 text-[11px] tracking-[0.24em] uppercase text-[#C8A97E]">
            {activeItem.caption}
          </p>
        </div>
      </div>

      {/* Bottom Contact Strip */}
      <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-6 border-t border-[#F6F3EC]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F6F3EC]/70 shrink-0">
        <span>Bán Đảo Ven Sông Thủ Thiêm, TP. Thủ Đức, TP. Hồ Chí Minh</span>
        <div className="flex items-center gap-6">
          <a
            href="tel:18006889"
            className="hover:text-[#C8A97E] transition-colors tracking-wider"
          >
            1800 6889
          </a>
          <a
            href="mailto:private@solene.vn"
            className="hover:text-[#C8A97E] transition-colors"
          >
            private@solene.vn
          </a>
        </div>
      </div>
    </div>
  );
};
