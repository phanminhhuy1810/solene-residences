import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LIVING_PRIVILEGES } from '../data/residences';

gsap.registerPlugin(ScrollTrigger);

interface LivingPrivilegesSectionProps {
  onScrollToEl: (el: HTMLElement) => void;
}

export const LivingPrivilegesSection: React.FC<LivingPrivilegesSectionProps> = ({
  onScrollToEl,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Top hairline reading progress bar
      gsap.fromTo(
        progressBarRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            end: 'bottom 80%',
            scrub: true,
          },
        }
      );

      // Track active block + image parallax
      blockRefs.current.forEach((block, idx) => {
        if (!block) return;
        ScrollTrigger.create({
          trigger: block,
          start: 'top 52%',
          end: 'bottom 48%',
          onEnter: () => setActiveIdx(idx),
          onEnterBack: () => setActiveIdx(idx),
        });

        const img = imgRefs.current[idx];
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -8, scale: 1.12 },
            {
              yPercent: 8,
              scale: 1.06,
              ease: 'none',
              scrollTrigger: {
                trigger: block,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activePrivilege = LIVING_PRIVILEGES[activeIdx] ?? LIVING_PRIVILEGES[0];

  return (
    <section
      id="privileges"
      ref={sectionRef}
      className="relative bg-[#F6F3EC] text-[#171B19] py-20 sm:py-28 lg:py-36"
    >
      {/* Top Hairline Progress */}
      <div className="sticky top-0 z-20 w-full h-[2px] bg-[#12352C]/10 pointer-events-none">
        <div
          ref={progressBarRef}
          className="h-full bg-[#12352C] origin-left"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:h-[calc(100vh-9rem)] flex flex-col justify-between">
            <div>
              <span className="text-[10px] tracking-[0.26em] uppercase text-[#C8A97E] font-medium">
                PHONG CÁCH SỐNG THƯỢNG LƯU
              </span>
              <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-[#171B19] mt-3 mb-8">
                Đặc quyền sống
              </h2>

              <div className="flex flex-col border-t border-[#12352C]/12">
                {LIVING_PRIVILEGES.map((item, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        const target = blockRefs.current[idx];
                        if (target) onScrollToEl(target);
                      }}
                      className={`group flex items-center justify-between py-4 border-b border-[#12352C]/12 text-left transition-all duration-300 cursor-pointer ${
                        isActive
                          ? 'text-[#12352C] font-medium pl-2'
                          : 'text-[#6A706B] hover:text-[#171B19]'
                      }`}
                    >
                      <span className="flex items-center gap-3 text-base sm:text-lg">
                        <span
                          className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                            isActive
                              ? 'bg-[#C8A97E] scale-125'
                              : 'bg-transparent group-hover:bg-[#12352C]/30'
                          }`}
                        />
                        <span>{item.title}</span>
                      </span>
                      <span className="text-xs font-mono tracking-widest opacity-60">
                        {item.num}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Giant Editorial Numeral */}
            <div className="hidden lg:flex items-baseline gap-4 pt-8">
              <span className="font-num text-[5.5rem] sm:text-[6.5rem] leading-none font-semibold tracking-[-0.04em] text-[#12352C]/20 transition-all duration-500">
                {activePrivilege.num}
              </span>
              <span className="text-xs tracking-[0.2em] uppercase text-[#6A706B]">
                / 04 ĐẶC QUYỀN
              </span>
            </div>
          </div>

          {/* Right Scrolling Feature Blocks */}
          <div className="lg:col-span-7 flex flex-col gap-20 sm:gap-28 lg:gap-36">
            {LIVING_PRIVILEGES.map((item, idx) => (
              <div
                key={item.id}
                ref={(el) => {
                  blockRefs.current[idx] = el;
                }}
                className="flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#E5DFD2] shadow-lg">
                  <img
                    ref={(el) => {
                      imgRefs.current[idx] = el;
                    }}
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover will-change-transform"
                  />
                </div>

                <div className="mt-7 flex items-baseline justify-between gap-4">
                  <span className="text-[11px] tracking-[0.22em] uppercase text-[#C8A97E] font-medium">
                    {item.num} — {item.subtitle}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-medium text-[#171B19] mt-2">
                  {item.title}
                </h3>

                <p className="text-sm sm:text-base text-[#6A706B] leading-relaxed mt-3 max-w-2xl">
                  {item.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 mt-6 pt-6 border-t border-[#12352C]/12">
                  {item.specs.map((spec, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#171B19]/85"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#12352C] mt-2 shrink-0" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
