import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  ready: boolean;
  onScrollTo: (targetId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ ready, onScrollTo }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 18,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    if (!ready || !eyebrowRef.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.06 });
      tl.fromTo(
        eyebrowRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out' }
      )
        .fromTo(
          [line1Ref.current, line2Ref.current],
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.95,
            stagger: 0.12,
            ease: 'power4.out',
          },
          '-=0.45'
        )
        .fromTo(
          [ctaRef.current, metaRef.current],
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power3.out',
          },
          '-=0.45'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full h-[100svh] min-h-[680px] max-h-[1080px] overflow-hidden bg-[#0C100F]"
    >
      {/* Background Hero Photography */}
      <img
        ref={bgRef}
        src="./images/hero-living.jpg"
        alt="Phòng khách thông tầng đá Travertine nhìn ra sông tại Solène Residences"
        className="absolute inset-0 w-full h-full object-cover scale-[1.02] will-change-transform"
      />

      {/* Tasteful dark scrims for editorial contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0C100F]/82 via-[#0C100F]/20 to-[#0C100F]/35 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0C100F]/55 via-transparent to-transparent pointer-events-none" />

      {/* Main Hero Copy & Bottom Telemetry */}
      <div className="relative z-10 max-w-[1440px] mx-auto h-full px-5 sm:px-8 lg:px-12 pb-12 sm:pb-16 pt-28 flex flex-col justify-end">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl">
            <p
              ref={eyebrowRef}
              className="text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#C8A97E] mb-4 font-medium opacity-0"
            >
              SOLÈNE RESIDENCES • BÁN ĐẢO VEN SÔNG
            </p>

            <h1 className="text-4xl sm:text-6xl lg:text-[4.3rem] font-medium text-[#F6F3EC] leading-[1.1] tracking-[-0.025em]">
              <span className="block overflow-hidden">
                <span ref={line1Ref} className="block opacity-0">
                  Nơi ánh sáng tạc nên
                </span>
              </span>
              <span className="block overflow-hidden">
                <span ref={line2Ref} className="block opacity-0">
                  tuyệt tác sống{' '}
                  <em className="font-serif-editorial italic font-semibold text-[#E7D8BE] text-[1.08em]">
                    độc bản.
                  </em>
                </span>
              </span>
            </h1>

            <div
              ref={ctaRef}
              className="mt-8 flex flex-wrap items-center gap-4 opacity-0"
            >
              <button
                type="button"
                onClick={() => onScrollTo('consultation')}
                data-cursor="ĐẶT LỊCH"
                className="btn-roll px-7 py-3.5 rounded-full bg-[#12352C] hover:bg-[#1A4A3E] border border-[#C8A97E]/45 text-[#F6F3EC] text-xs font-medium tracking-[0.18em] uppercase transition-colors duration-300 cursor-pointer"
              >
                <span className="btn-roll-mask">
                  <span className="btn-roll-inner">
                    <span>Đặt lịch tham quan</span>
                    <span>Đặt lịch tham quan</span>
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => onScrollTo('collection')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#F6F3EC]/30 text-[#F6F3EC]/90 hover:border-[#C8A97E] hover:text-[#C8A97E] text-xs tracking-[0.16em] uppercase transition-colors duration-300 cursor-pointer"
              >
                <span>Khám phá 28 dinh thự</span>
                <ArrowDownRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Right metadata */}
          <div
            ref={metaRef}
            className="flex flex-col sm:items-end gap-3 text-[#F6F3EC]/80 opacity-0"
          >
            <div className="text-[11px] tracking-[0.22em] uppercase text-[#F6F3EC]/70">
              THỦ THIÊM • 5 TẦNG GIẬT CẤP • 28 DINH THỰ
            </div>
            <div className="flex items-center gap-3 text-[10px] tracking-[0.28em] uppercase text-[#C8A97E]">
              <span className="w-10 h-[1px] bg-[#C8A97E]/60" />
              <span>CUỘN ĐỂ KHÁM PHÁ</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
