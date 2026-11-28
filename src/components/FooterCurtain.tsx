import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';

gsap.registerPlugin(ScrollTrigger);

interface FooterCurtainProps {
  onScrollTo: (targetId: string) => void;
}

const WORDMARK_CHARS = ['s', 'o', 'l', 'è', 'n', 'e'];

export const FooterCurtain: React.FC<FooterCurtainProps> = ({ onScrollTo }) => {
  const footerRef = useRef<HTMLElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lettersRef.current.filter(Boolean),
        { yPercent: 65, opacity: 0.2 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 80%',
            end: 'bottom bottom',
            scrub: 0.6,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      id="footer"
      ref={footerRef}
      className="relative bg-[#12352C] text-[#F6F3EC] pt-20 sm:pt-24 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Upper Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-[#F6F3EC]/15">
          <div className="md:col-span-5 space-y-5">
            <BrandMark variant="light" size="lg" />
            <p className="text-sm sm:text-base font-light text-[#F6F3EC]/80 max-w-sm leading-relaxed">
              Nơi ánh sáng tạc nên tuyệt tác sống độc bản — Bộ sưu tập 28 dinh thự ven sông chế tác từ đá Travertine & đồng xước.
            </p>
            <button
              type="button"
              onClick={() => onScrollTo('consultation')}
              className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#C8A97E] hover:text-[#F6F3EC] transition-colors cursor-pointer"
            >
              <span>Đặt lịch tham quan</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>

          <div className="md:col-span-3 space-y-3">
            <span className="block text-[10px] tracking-[0.24em] uppercase text-[#C8A97E]">
              KHÁM PHÁ
            </span>
            <ul className="space-y-2.5 text-sm text-[#F6F3EC]/80">
              {[
                { label: 'Bộ sưu tập dinh thự', id: 'collection' },
                { label: 'Không gian tiêu biểu', id: 'showcase' },
                { label: 'Đặc quyền sống', id: 'privileges' },
                { label: 'Hành trình kiến tạo', id: 'process' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onScrollTo(link.id)}
                    className="hover:text-[#C8A97E] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm text-[#F6F3EC]/80">
            <span className="block text-[10px] tracking-[0.24em] uppercase text-[#C8A97E]">
              LIÊN HỆ RIÊNG
            </span>
            <p>Bán Đảo Ven Sông Thủ Thiêm, TP. Thủ Đức, TP. Hồ Chí Minh</p>
            <p>
              <a href="tel:18006889" className="hover:text-[#C8A97E] transition-colors">
                Hotline: 1800 6889
              </a>{' '}
              •{' '}
              <a
                href="mailto:private@solene.vn"
                className="hover:text-[#C8A97E] transition-colors"
              >
                private@solene.vn
              </a>
            </p>
            <p className="text-xs text-[#F6F3EC]/55 pt-2">
              Giờ đón tiếp: 08:30 — 20:30 (Theo lịch hẹn trước)
            </p>
          </div>
        </div>

        {/* Copyright strip */}
        <div className="py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#F6F3EC]/50 tracking-wider">
          <span>© 2026 SOLÈNE RESIDENCES. ALL RIGHTS RESERVED.</span>
          <span>ARCHITECTURAL RIVERFRONT SANCTUARY</span>
        </div>
      </div>

      {/* Monumental Edge-to-Edge Wordmark Curtain */}
      <div className="w-full overflow-hidden pt-2 pb-4 sm:pb-6 select-none pointer-events-none">
        <div className="flex items-end justify-center w-full leading-[0.82] font-serif-editorial font-medium tracking-[-0.04em] text-[#F6F3EC]">
          {WORDMARK_CHARS.map((ch, idx) => (
            <span
              key={idx}
              ref={(el) => {
                lettersRef.current[idx] = el;
              }}
              className="inline-block will-change-transform"
              style={{ fontSize: 'clamp(5.2rem, 23vw, 24rem)' }}
            >
              {ch}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
};
