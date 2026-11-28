import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LEGACY_PILLARS } from '../data/residences';

gsap.registerPlugin(ScrollTrigger);

export const LegacyStatsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const linesRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const counter = { val: 0 };
      gsap.to(counter, {
        val: 28,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 65%',
          once: true,
        },
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = String(Math.round(counter.val));
          }
        },
      });

      linesRef.current.forEach((line, idx) => {
        if (!line) return;
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            delay: idx * 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="legacy"
      ref={sectionRef}
      className="relative bg-[#F6F3EC] text-[#171B19] py-24 sm:py-32 lg:py-40 border-b border-[#12352C]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          <span className="text-[10px] tracking-[0.26em] uppercase text-[#C8A97E] font-medium">
            CAM KẾT DI SẢN
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-light tracking-[-0.025em] text-[#171B19] mt-3 leading-[1.15]">
            Kiến tạo chuẩn sống vượt thời gian.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Giant Counter + Key Metrics */}
          <div className="lg:col-span-5">
            <div className="flex items-start gap-2">
              <span
                ref={counterRef}
                className="font-serif-editorial text-[6.5rem] sm:text-[8.5rem] font-light leading-[0.85] text-[#12352C] tabular-nums"
              >
                0
              </span>
              <span className="text-xs tracking-[0.2em] uppercase text-[#C8A97E] font-medium mt-3">
                ĐỘC BẢN
              </span>
            </div>

            <p className="text-sm sm:text-base text-[#6A706B] leading-relaxed mt-6 max-w-md">
              Giới hạn đúng 28 dinh thự ven sông trên quỹ đất bán đảo biệt lập — một mật độ kiến trúc hiếm hoi dành cho những gia chủ tìm kiếm sự tĩnh tại đích thực giữa lòng đô thị.
            </p>

            <div className="grid grid-cols-3 gap-4 mt-10 pt-8 border-t border-[#12352C]/15">
              <div>
                <span className="block text-xl sm:text-2xl font-light text-[#12352C]">
                  5 Tầng
                </span>
                <span className="block text-[10px] tracking-[0.16em] uppercase text-[#6A706B] mt-1">
                  Giật cấp
                </span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-light text-[#12352C]">
                  6.2 m
                </span>
                <span className="block text-[10px] tracking-[0.16em] uppercase text-[#6A706B] mt-1">
                  Thông tầng
                </span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-light text-[#12352C]">
                  180 m
                </span>
                <span className="block text-[10px] tracking-[0.16em] uppercase text-[#6A706B] mt-1">
                  Mặt sông
                </span>
              </div>
            </div>
          </div>

          {/* Right 3 Hairline-Separated Pillars */}
          <div className="lg:col-span-7 flex flex-col">
            {LEGACY_PILLARS.map((pillar, idx) => (
              <div key={pillar.id} className="pb-9 sm:pb-11">
                <div
                  ref={(el) => {
                    linesRef.current[idx] = el;
                  }}
                  className="w-full h-[1px] bg-[#12352C]/25 origin-left mb-7"
                />
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6">
                  <div className="sm:col-span-5">
                    <h3 className="text-lg sm:text-xl font-normal text-[#12352C]">
                      {pillar.title}
                    </h3>
                  </div>
                  <div className="sm:col-span-7">
                    <p className="text-sm text-[#6A706B] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
