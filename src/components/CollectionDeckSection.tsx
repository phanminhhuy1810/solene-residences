import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { COLLECTION_RESIDENCES, type ResidenceItem } from '../data/residences';

gsap.registerPlugin(ScrollTrigger);

interface CollectionDeckSectionProps {
  onSelectResidence: (residence: ResidenceItem) => void;
}

export const CollectionDeckSection: React.FC<CollectionDeckSectionProps> = ({
  onSelectResidence,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const orbitRef = useRef<SVGSVGElement>(null);
  const leftHudRef = useRef<HTMLDivElement>(null);
  const rightHudRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];
      const isMobile = window.innerWidth < 768;
      const fanSpacing = isMobile ? 68 : Math.min(220, window.innerWidth * 0.165);
      const stackStepY = isMobile ? 250 : 320;

      // Initial state: title slightly below, cards hidden in center
      gsap.set(titleRef.current, { opacity: 0, y: 60, scale: 0.96 });
      gsap.set(cards, {
        x: 0,
        y: 80,
        scale: 0.72,
        opacity: 0,
      });
      gsap.set([leftHudRef.current, rightHudRef.current, orbitRef.current], {
        opacity: 0,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=580%',
          scrub: 1.05,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            if (p < 0.44) {
              setActiveIndex(0);
            } else {
              const norm = Math.min(1, Math.max(0, (p - 0.44) / 0.56));
              const idx = Math.min(4, Math.floor(norm * 5));
              setActiveIndex(idx);
            }
          },
        },
      });

      // Phase 1 (0 -> 0.14): Giant Title rises to center
      tl.to(titleRef.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.12,
        ease: 'power2.out',
      })
        // Phase 2 (0.14 -> 0.30): Title fades out, 5 cards appear and fan out horizontally
        .to(
          titleRef.current,
          { opacity: 0, y: -40, scale: 1.05, duration: 0.1, ease: 'power2.in' },
          0.14
        )
        .to(
          cards,
          {
            opacity: 1,
            y: 0,
            scale: isMobile ? 0.68 : 0.84,
            x: (i: number) => (i - 2) * fanSpacing,
            duration: 0.16,
            stagger: 0.012,
            ease: 'power3.out',
          },
          0.16
        )
        // Phase 3 (0.32 -> 0.45): Converge to center into a vertical deck + fade in orbital SVG & HUD
        .to(
          cards,
          {
            x: 0,
            y: (i: number) => i * stackStepY,
            scale: (i: number) => (i === 0 ? 1 : 0.82),
            opacity: (i: number) => (i === 0 ? 1 : i === 1 ? 0.32 : 0.08),
            duration: 0.14,
            ease: 'power3.inOut',
          },
          0.32
        )
        .to(
          [orbitRef.current, leftHudRef.current, rightHudRef.current],
          { opacity: 1, duration: 0.1, ease: 'power2.out' },
          0.38
        );

      // Phase 4 (0.45 -> 1.0): Glide vertically through cards 0 -> 4
      const stepSpan = 0.55 / 4; // 4 transitions across 0.45..1.0
      for (let active = 1; active <= 4; active++) {
        const at = 0.45 + (active - 1) * stepSpan;
        tl.to(
          cards,
          {
            y: (i: number) => (i - active) * stackStepY,
            scale: (i: number) => (i === active ? 1 : 0.8),
            opacity: (i: number) => {
              const dist = Math.abs(i - active);
              if (dist === 0) return 1;
              if (dist === 1) return 0.28;
              return 0.04;
            },
            duration: stepSpan,
            ease: 'power2.inOut',
          },
          at
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const current = COLLECTION_RESIDENCES[activeIndex] ?? COLLECTION_RESIDENCES[0];

  return (
    <section
      id="collection"
      ref={sectionRef}
      className="relative w-full h-[100svh] bg-[#F6F3EC] text-[#171B19] overflow-hidden select-none"
    >
      {/* Concentric Orbital SVG Lines (Phase 3 & 4) */}
      <svg
        ref={orbitRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <circle
          cx="720"
          cy="450"
          r="240"
          fill="none"
          stroke="rgba(18, 53, 44, 0.08)"
          strokeWidth="1"
        />
        <circle
          cx="720"
          cy="450"
          r="420"
          fill="none"
          stroke="rgba(18, 53, 44, 0.06)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle
          cx="720"
          cy="450"
          r="620"
          fill="none"
          stroke="rgba(200, 169, 126, 0.14)"
          strokeWidth="1"
        />
      </svg>

      {/* Giant Editorial Title (Phase 1) */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20 px-4">
        <h2
          ref={titleRef}
          className="font-serif-editorial text-5xl sm:text-7xl lg:text-[6.25rem] font-medium tracking-[-0.025em] text-[#12352C] text-center"
        >
          Bộ sưu tập
        </h2>
      </div>

      {/* 5 Vertical Architectural Cards */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
        {COLLECTION_RESIDENCES.map((item, idx) => (
          <div
            key={item.id}
            ref={(el) => {
              cardsRef.current[idx] = el;
            }}
            onClick={() => onSelectResidence(item)}
            data-cursor="XEM HỒ SƠ"
            className={`absolute w-[180px] sm:w-[230px] lg:w-[270px] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-[#12352C]/10 bg-[#EDE8DD] will-change-transform ${
              idx === activeIndex ? 'pointer-events-auto cursor-pointer' : ''
            }`}
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C100F]/35 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] tracking-[0.18em] uppercase text-[#F6F3EC]/90">
              <span>{item.code}</span>
              <span>{item.area}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Left HUD: Overlapping Title + Narrative + Specs */}
      <div
        ref={leftHudRef}
        className="absolute inset-y-0 left-0 z-30 max-w-[1440px] mx-auto w-full pointer-events-none px-5 sm:px-8 lg:px-12 py-20 sm:py-24 flex flex-col justify-between"
      >
        <div className="max-w-xs hidden sm:block">
          <p className="text-[10px] tracking-[0.24em] uppercase text-[#12352C] font-medium mb-2">
            28 DINH THỰ VEN SÔNG
          </p>
          <p className="text-xs sm:text-sm text-[#6A706B] leading-relaxed">
            Năm dòng dinh thự độc bản được điêu khắc theo từng cao độ, đón trọn ánh sáng hoàng hôn và hơi thở dòng sông.
          </p>
        </div>

        {/* Center-Left Overlapping Active Residence Title */}
        <div className="my-auto max-w-[290px] sm:max-w-[320px] xl:max-w-[390px]">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#C8A97E] font-medium mb-2">
            {current.subtitle}
          </p>
          <h3 className="text-2xl sm:text-4xl lg:text-[2.65rem] font-medium tracking-[-0.02em] text-[#171B19] leading-[1.16]">
            {current.title}
          </h3>
          <p className="mt-3 text-xs sm:text-sm text-[#6A706B] line-clamp-2 max-w-sm">
            {current.description}
          </p>
        </div>

        {/* Bottom-Left Spec Bar */}
        <div className="flex flex-wrap items-center gap-6 text-xs text-[#171B19]/80">
          <div>
            <span className="block text-[10px] tracking-[0.2em] uppercase text-[#6A706B]">
              DIỆN TÍCH
            </span>
            <span className="font-medium">{current.area}</span>
          </div>
          <div className="w-[1px] h-7 bg-[#12352C]/15" />
          <div>
            <span className="block text-[10px] tracking-[0.2em] uppercase text-[#6A706B]">
              TRẦN CAO
            </span>
            <span className="font-medium">{current.ceiling}</span>
          </div>
          <div className="w-[1px] h-7 bg-[#12352C]/15 hidden sm:block" />
          <div className="hidden sm:block">
            <span className="block text-[10px] tracking-[0.2em] uppercase text-[#6A706B]">
              GIÁ DỰ KIẾN
            </span>
            <span className="font-medium text-[#12352C]">{current.priceGuide}</span>
          </div>
        </div>
      </div>

      {/* Right HUD: Large Counter + Dossier Modal Trigger */}
      <div
        ref={rightHudRef}
        className="absolute inset-y-0 right-0 z-30 pointer-events-none px-5 sm:px-8 lg:px-12 py-20 sm:py-24 flex flex-col justify-between items-end"
      >
        <div className="hidden sm:flex items-center gap-2 text-[10px] tracking-[0.22em] uppercase text-[#6A706B]">
          <span className="w-2 h-2 rounded-full bg-[#12352C]" />
          <span>CUỘN ĐỂ DUYỆT</span>
        </div>

        <div className="my-auto text-right">
          <div className="font-num text-4xl sm:text-5xl font-medium tracking-tight text-[#12352C]">
            <span>{activeIndex + 1}</span>
            <span className="text-[#C8A97E] mx-1">/</span>
            <span className="text-[#6A706B]/60 text-2xl sm:text-3xl">5</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelectResidence(current)}
          data-cursor="CHI TIẾT"
          className="pointer-events-auto inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#12352C] hover:bg-[#1A4A3E] text-[#F6F3EC] text-xs font-medium tracking-[0.16em] uppercase shadow-lg transition-all duration-300 cursor-pointer"
        >
          <span>Xem hồ sơ căn hộ</span>
          <ArrowRight className="w-4 h-4 text-[#C8A97E]" strokeWidth={1.5} />
        </button>
      </div>
    </section>
  );
};
