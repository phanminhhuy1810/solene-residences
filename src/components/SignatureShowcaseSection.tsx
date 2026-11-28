import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SHOWCASE_SPACES, COLLECTION_RESIDENCES, type ResidenceItem } from '../data/residences';

gsap.registerPlugin(ScrollTrigger);

interface SignatureShowcaseSectionProps {
  onSelectResidence: (residence: ResidenceItem) => void;
  onScrollToProgress: (targetY: number) => void;
}

const SLIDE_DWELL_TARGETS = [0.29, 0.42, 0.54, 0.66, 0.79];

export const SignatureShowcaseSection: React.FC<SignatureShowcaseSectionProps> = ({
  onSelectResidence,
  onScrollToProgress,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const collageTitleRef = useRef<HTMLDivElement>(null);
  const outerCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const stageFrameRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const slideImgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const hudRef = useRef<HTMLDivElement>(null);
  const closingTitleRef = useRef<HTMLDivElement>(null);
  const closingBadgeRef = useRef<HTMLDivElement>(null);
  const bottomLipRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);

  const [activeSlide, setActiveSlide] = useState(0);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const outers = outerCardsRef.current.filter(Boolean);
      const slides = slideRefs.current.filter(Boolean) as HTMLDivElement[];
      const imgs = slideImgRefs.current.filter(Boolean) as HTMLImageElement[];

      gsap.set(slides[0], { clipPath: 'inset(0% 0% 0% 0%)' });
      slides.slice(1).forEach((s) => {
        gsap.set(s, { clipPath: 'inset(0% 0% 0% 100%)' });
      });
      gsap.set(imgs, { scale: 1.06 });

      gsap.set(hudRef.current, { opacity: 0, y: 18 });
      gsap.set([closingTitleRef.current, closingBadgeRef.current], {
        opacity: 0,
        y: 20,
      });
      gsap.set(bottomLipRef.current, { yPercent: 100 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=950%',
          scrub: 1.25,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            stRef.current = self;
            const p = self.progress;
            if (p < 0.36) setActiveSlide(0);
            else if (p < 0.48) setActiveSlide(1);
            else if (p < 0.6) setActiveSlide(2);
            else if (p < 0.72) setActiveSlide(3);
            else setActiveSlide(4);
          },
        },
      });

      // Phase 1 -> 2 (0.08 -> 0.24): Outer cards drift away; center expands 100vw x 100vh
      tl.to(
        collageTitleRef.current,
        { opacity: 0, y: -32, duration: 0.08, ease: 'power2.in' },
        0.08
      )
        .to(
          outers,
          {
            opacity: 0,
            scale: 0.82,
            x: (i: number) => (i < 2 ? -140 : 140),
            duration: 0.11,
            ease: 'power2.in',
          },
          0.08
        )
        .to(
          stageFrameRef.current,
          {
            width: '100vw',
            height: '100vh',
            borderRadius: '0px',
            duration: 0.14,
            ease: 'power3.inOut',
          },
          0.1
        )
        .to(
          hudRef.current,
          { opacity: 1, y: 0, duration: 0.06, ease: 'power2.out' },
          0.21
        );

      // Phase 3 (0.24 -> 0.84): Generous dwell plateau + subtle scale breathing + curtain wipe
      // Slide 0 dwell: 0.24 -> 0.34, wipe 0 -> 1: 0.34 -> 0.38
      // Slide 1 dwell: 0.38 -> 0.46, wipe 1 -> 2: 0.46 -> 0.50
      // Slide 2 dwell: 0.50 -> 0.58, wipe 2 -> 3: 0.58 -> 0.62
      // Slide 3 dwell: 0.62 -> 0.70, wipe 3 -> 4: 0.70 -> 0.74
      // Slide 4 dwell: 0.74 -> 0.84
      const wipeTimes = [0.34, 0.46, 0.58, 0.7];
      const dwellStarts = [0.24, 0.38, 0.5, 0.62, 0.74];

      dwellStarts.forEach((start, idx) => {
        if (imgs[idx]) {
          tl.to(
            imgs[idx],
            { scale: 1.0, duration: 0.1, ease: 'none' },
            start
          );
        }
      });

      wipeTimes.forEach((at, idx) => {
        const nextSlideIdx = idx + 1;
        tl.to(
          slides[nextSlideIdx],
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.045,
            ease: 'power2.inOut',
          },
          at
        );
      });

      // Phase 4 (0.84 -> 1.00): Arch Keyhole Closing Transition + Ivory Bottom Arch-Notch
      const isMobile = window.innerWidth < 768;
      tl.to(
        hudRef.current,
        { opacity: 0, y: 16, duration: 0.05, ease: 'power2.in' },
        0.84
      )
        .to(
          stageFrameRef.current,
          {
            width: isMobile ? '72vw' : '31vw',
            height: isMobile ? '54vh' : '66vh',
            borderTopLeftRadius: '999px',
            borderTopRightRadius: '999px',
            borderBottomLeftRadius: '0px',
            borderBottomRightRadius: '0px',
            duration: 0.12,
            ease: 'power3.inOut',
          },
          0.86
        )
        .to(
          [closingTitleRef.current, closingBadgeRef.current],
          { opacity: 1, y: 0, duration: 0.08, ease: 'power2.out' },
          0.91
        )
        .to(
          bottomLipRef.current,
          { yPercent: 0, duration: 0.09, ease: 'power2.out' },
          0.91
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const jumpToSlide = (targetIdx: number) => {
    const st = stRef.current;
    if (!st) return;
    const clamped = Math.max(0, Math.min(4, targetIdx));
    const targetProgress = SLIDE_DWELL_TARGETS[clamped];
    const targetY = st.start + (st.end - st.start) * targetProgress;
    onScrollToProgress(targetY);
  };

  const current = SHOWCASE_SPACES[activeSlide] ?? SHOWCASE_SPACES[0];
  const nextIdx = (activeSlide + 1) % SHOWCASE_SPACES.length;
  const nextSpace = SHOWCASE_SPACES[nextIdx];

  const handleOpenLinkedResidence = () => {
    const found =
      COLLECTION_RESIDENCES.find((r) => r.id === current.linkedResidenceId) ??
      COLLECTION_RESIDENCES[0];
    onSelectResidence(found);
  };

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="relative w-full h-[100svh] bg-[#0C100F] text-[#F6F3EC] overflow-hidden flex items-center justify-center"
    >
      {/* Top Collage Header */}
      <div
        ref={collageTitleRef}
        className="absolute top-16 sm:top-20 left-0 right-0 text-center z-20 pointer-events-none px-4"
      >
        <span className="block text-[10px] tracking-[0.26em] uppercase text-[#C8A97E] mb-2">
          TINH HOA KHÔNG GIAN
        </span>
        <h2 className="font-serif-editorial text-3xl sm:text-5xl font-medium tracking-[-0.02em]">
          Không gian tiêu biểu
        </h2>
      </div>

      {/* 4 Outer Orbiting Collage Cards */}
      <div className="absolute inset-0 pointer-events-none z-10 hidden sm:block">
        <div
          ref={(el) => {
            outerCardsRef.current[0] = el;
          }}
          className="absolute top-[22%] left-[7%] w-[16vw] max-w-[220px] aspect-[4/3] rounded-xl overflow-hidden border border-white/10 shadow-2xl"
        >
          <img src="./images/hero-living.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div
          ref={(el) => {
            outerCardsRef.current[1] = el;
          }}
          className="absolute bottom-[18%] left-[10%] w-[14vw] max-w-[190px] aspect-[4/3] rounded-xl overflow-hidden border border-white/10 shadow-2xl"
        >
          <img src="./images/showcase-master.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div
          ref={(el) => {
            outerCardsRef.current[2] = el;
          }}
          className="absolute top-[20%] right-[8%] w-[15vw] max-w-[210px] aspect-[4/3] rounded-xl overflow-hidden border border-white/10 shadow-2xl"
        >
          <img src="./images/showcase-kitchen.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div
          ref={(el) => {
            outerCardsRef.current[3] = el;
          }}
          className="absolute bottom-[20%] right-[9%] w-[16vw] max-w-[220px] aspect-[4/3] rounded-xl overflow-hidden border border-white/10 shadow-2xl"
        >
          <img src="./images/amenity-pool.jpg" alt="" className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Center Stage Frame (Expands to 100vw x 100vh -> Shrinks to Arch Keyhole) */}
      <div
        ref={stageFrameRef}
        className="relative w-[68vw] sm:w-[34vw] h-[42vh] sm:h-[46vh] rounded-2xl overflow-hidden shadow-2xl z-10 bg-[#12352C] will-change-[width,height,border-radius]"
      >
        {SHOWCASE_SPACES.map((space, idx) => (
          <div
            key={space.id}
            ref={(el) => {
              slideRefs.current[idx] = el;
            }}
            className="absolute inset-0 w-full h-full overflow-hidden"
          >
            <img
              ref={(el) => {
                slideImgRefs.current[idx] = el;
              }}
              src={space.image}
              alt={space.title}
              className="w-full h-full object-cover will-change-transform"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C100F]/88 via-[#0C100F]/22 to-[#0C100F]/28 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0C100F]/65 via-transparent to-transparent pointer-events-none" />
          </div>
        ))}
      </div>

      {/* Fullscreen Slideshow HUD */}
      <div
        ref={hudRef}
        className="absolute inset-0 z-30 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-10 sm:pb-14 pt-24 flex flex-col justify-end pointer-events-none"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          {/* Bottom-Left Slide Info & Prev/Next Controls */}
          <div className="max-w-xl pointer-events-auto">
            <span className="text-[10px] tracking-[0.24em] uppercase text-[#C8A97E] font-medium">
              {current.category}
            </span>
            <h3 className="text-3xl sm:text-5xl font-medium tracking-[-0.02em] text-[#F6F3EC] mt-2">
              {current.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#F6F3EC]/85 mt-2.5 leading-relaxed max-w-md">
              {current.description}
            </p>
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#C8A97E]/90 mt-2">
              {current.specs}
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-5">
              <button
                type="button"
                onClick={() => jumpToSlide(activeSlide - 1)}
                disabled={activeSlide === 0}
                aria-label="Không gian trước"
                className="w-10 h-10 rounded-full border border-[#F6F3EC]/30 hover:border-[#C8A97E] disabled:opacity-30 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => jumpToSlide(activeSlide + 1)}
                disabled={activeSlide === 4}
                aria-label="Không gian tiếp theo"
                className="w-10 h-10 rounded-full border border-[#F6F3EC]/30 hover:border-[#C8A97E] disabled:opacity-30 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <span className="ml-1 text-xs font-mono tracking-widest text-[#F6F3EC]/80">
                {activeSlide + 1} / {SHOWCASE_SPACES.length}
              </span>

              {/* Sleek clickable progress segment pills */}
              <div className="flex items-center gap-1.5 ml-2">
                {SHOWCASE_SPACES.map((space, idx) => (
                  <button
                    key={space.id}
                    type="button"
                    aria-label={`Chuyển đến ${space.title}`}
                    onClick={() => jumpToSlide(idx)}
                    className={`h-[3px] rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeSlide
                        ? 'w-7 bg-[#C8A97E]'
                        : 'w-3 bg-[#F6F3EC]/30 hover:bg-[#F6F3EC]/60'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Bottom-Right Next Preview Card + CTA */}
          <div className="flex items-end gap-4 pointer-events-auto">
            <button
              type="button"
              onClick={() => jumpToSlide(nextIdx)}
              data-cursor="TIẾP THEO"
              className="hidden sm:flex items-center gap-3 p-2 pr-4 rounded-xl bg-[#0C100F]/72 backdrop-blur-md border border-white/15 hover:border-[#C8A97E]/60 transition-colors cursor-pointer text-left"
            >
              <img
                src={nextSpace.image}
                alt={nextSpace.title}
                className="w-20 h-14 object-cover rounded-lg shrink-0"
              />
              <div className="max-w-[210px]">
                <span className="block text-[9px] tracking-[0.2em] uppercase text-[#C8A97E]">
                  TIẾP THEO
                </span>
                <span className="block text-xs font-medium text-[#F6F3EC] mt-0.5 leading-snug">
                  {nextSpace.title}
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={handleOpenLinkedResidence}
              className="px-5 py-3.5 rounded-full bg-[#F6F3EC] hover:bg-[#C8A97E] text-[#12352C] text-xs font-medium tracking-[0.15em] uppercase transition-colors cursor-pointer whitespace-nowrap"
            >
              Khám phá dinh thự
            </button>
          </div>
        </div>
      </div>

      {/* Phase 4 Flanking Elements around the Arch Keyhole */}
      <div
        ref={closingTitleRef}
        className="absolute left-6 sm:left-14 lg:left-24 top-1/2 -translate-y-1/2 z-20 pointer-events-none hidden md:block max-w-[240px]"
      >
        <span className="text-[10px] tracking-[0.24em] uppercase text-[#C8A97E]">
          SOLÈNE SANCTUARY
        </span>
        <p className="text-2xl font-light text-[#F6F3EC] mt-2 leading-snug">
          Hồ Bơi Ngọc Bích Ven Sông
        </p>
      </div>

      <div
        ref={closingBadgeRef}
        className="absolute right-6 sm:right-14 lg:right-24 top-1/2 -translate-y-1/2 z-20 pointer-events-none hidden md:flex items-center justify-center w-14 h-14 rounded-full border border-[#C8A97E]/45 text-xs tracking-widest text-[#F6F3EC]"
      >
        5/5
      </div>

      {/* Ivory Bottom Lip with Centered Arch-Notch */}
      <div
        ref={bottomLipRef}
        aria-hidden="true"
        className="absolute -bottom-1 left-0 right-0 h-14 z-20 pointer-events-none"
      >
        <svg
          className="w-full h-full block"
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
        >
          <path
            d="M0,56 L0,30 L640,30 C675,30 695,4 720,4 C745,4 765,30 800,30 L1440,30 L1440,56 Z"
            fill="#F6F3EC"
          />
        </svg>
      </div>
    </section>
  );
};
