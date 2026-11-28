import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MANIFESTO_PART_1 = [
  'Không',
  'có',
  'dinh',
  'thự',
  'nào',
  'giống',
];

const MANIFESTO_PART_2 = [
  'nhau,',
  'bởi',
  'không',
  'có',
  'tâm',
  'hồn',
  'nào',
  'trùng',
  'lặp.',
  'Tại',
  'Solène,',
  'xa',
  'hoa',
  'không',
  'nằm',
  'ở',
  'sự',
  'phô',
  'trương',
  'mà',
  'là',
  'sự',
  'chắt',
  'lọc',
  'từ',
  'đá',
  'Travertine,',
  'ánh',
  'nắng',
  'và',
  'nhịp',
  'thở',
  'riêng',
  'của',
  'dòng',
  'sông.',
];

export const EditorialRevealSection: React.FC = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const leftTextRef = useRef<HTMLSpanElement>(null);
  const rightTextRef = useRef<HTMLSpanElement>(null);
  const flyingImgRef = useRef<HTMLDivElement>(null);
  const zoomCaptionRef = useRef<HTMLDivElement>(null);
  const manifestoWrapRef = useRef<HTMLDivElement>(null);
  const inlineSlotRef = useRef<HTMLSpanElement>(null);
  const wordsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const stage = stageRef.current;
      const flying = flyingImgRef.current;
      const slot = inlineSlotRef.current;
      if (!stage || !flying || !slot) return;

      // Helper to measure exact center-to-center offset from dead-center to the inline slot
      const getSlotMetrics = () => {
        const stageRect = stage.getBoundingClientRect();
        const slotRect = slot.getBoundingClientRect();
        return {
          dx: slotRect.left + slotRect.width / 2 - (stageRect.left + stageRect.width / 2),
          dy: slotRect.top + slotRect.height / 2 - (stageRect.top + stageRect.height / 2),
          w: slot.offsetWidth,
          h: slot.offsetHeight,
        };
      };

      // Dead-center anchor for flyingImgRef
      gsap.set(flying, { xPercent: -50, yPercent: -50, x: 0, y: 0 });
      gsap.set(manifestoWrapRef.current, { opacity: 0 });
      const wordEls = wordsRef.current.filter(Boolean);
      gsap.set(wordEls, { opacity: 0.14 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: '+=540%',
          scrub: 1.15,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // BEAT 1 (0.00 -> 0.23): Split phrases glide outward, center photo expands DEAD-CENTER to 92vw x 82vh
      tl.to(
        leftTextRef.current,
        { x: -130, opacity: 0, duration: 0.18, ease: 'power2.inOut' },
        0
      )
        .to(
          rightTextRef.current,
          { x: 130, opacity: 0, duration: 0.18, ease: 'power2.inOut' },
          0
        )
        .to(
          flying,
          {
            width: '92vw',
            height: '82vh',
            borderRadius: '20px',
            duration: 0.22,
            ease: 'power2.inOut',
          },
          0.02
        )
        .to(
          zoomCaptionRef.current,
          { opacity: 1, y: 0, duration: 0.08, ease: 'power2.out' },
          0.17
        )
        // BEAT 2 (0.23 -> 0.34): Panoramic hold, then caption fades out
        .to(
          zoomCaptionRef.current,
          { opacity: 0, duration: 0.05 },
          0.3
        )
        // BEAT 3 (0.35 -> 0.56): Large photo shrinks smoothly STRAIGHT INTO the inline slot inside Manifesto
        .to(
          flying,
          {
            x: () => getSlotMetrics().dx,
            y: () => getSlotMetrics().dy,
            width: () => getSlotMetrics().w,
            height: () => getSlotMetrics().h,
            borderRadius: '12px',
            duration: 0.21,
            ease: 'power3.inOut',
          },
          0.35
        )
        .to(
          manifestoWrapRef.current,
          { opacity: 1, duration: 0.1, ease: 'power2.out' },
          0.47
        )
        // BEAT 4 (0.57 -> 0.94): Slow, silky word-by-word illumination across ~200vh of scroll
        .to(
          wordEls,
          {
            opacity: 1,
            stagger: 0.0085,
            duration: 0.08,
            ease: 'none',
          },
          0.57
        )
        // Serene final hold before transitioning to Collection
        .to({}, { duration: 0.06 }, 0.94);
    }, stageRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="editorial" className="relative bg-[#F6F3EC] text-[#171B19]">
      <div
        ref={stageRef}
        className="relative w-full h-[100svh] flex items-center justify-center overflow-hidden px-4"
      >
        {/* LAYER A: Split Phrases — absolutely positioned around exact viewport center */}
        <span
          ref={leftTextRef}
          className="absolute top-1/2 -translate-y-1/2 right-[calc(50%+62px)] sm:right-[calc(50%+78px)] text-right text-lg sm:text-3xl lg:text-[2.55rem] font-medium tracking-[-0.02em] whitespace-nowrap select-none z-10 pointer-events-none"
        >
          Mỗi căn hộ là
        </span>

        <span
          ref={rightTextRef}
          className="absolute top-1/2 -translate-y-1/2 left-[calc(50%+62px)] sm:left-[calc(50%+78px)] text-left text-lg sm:text-3xl lg:text-[2.55rem] font-medium tracking-[-0.02em] whitespace-nowrap select-none z-10 pointer-events-none"
        >
          một nhịp thở riêng
        </span>

        {/* LAYER B: Manifesto Paragraph with exact inline spacer slot */}
        <div
          ref={manifestoWrapRef}
          className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 pointer-events-none"
        >
          <p className="text-2xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.45] tracking-[-0.02em] text-center">
            {MANIFESTO_PART_1.map((word, idx) => (
              <span
                key={`p1-${idx}`}
                ref={(el) => {
                  wordsRef.current[idx] = el;
                }}
                className="inline-block mr-[0.28em]"
              >
                {word}
              </span>
            ))}

            {/* Empty inline slot where the large photo docks smoothly */}
            <span
              ref={inlineSlotRef}
              className="inline-block align-middle w-[74px] h-[42px] sm:w-[104px] sm:h-[56px] mx-1.5 sm:mx-2.5 translate-y-[-2px] rounded-xl"
              aria-hidden="true"
            />

            {MANIFESTO_PART_2.map((word, idx) => (
              <span
                key={`p2-${idx}`}
                ref={(el) => {
                  wordsRef.current[MANIFESTO_PART_1.length + idx] = el;
                }}
                className={`inline-block mr-[0.28em] ${
                  word === 'Solène,' || word === 'Travertine,'
                    ? 'font-serif-editorial italic font-semibold text-[#12352C] text-[1.08em]'
                    : ''
                }`}
              >
                {word}
              </span>
            ))}
          </p>
        </div>

        {/* LAYER C: Dead-Center Flying Photo (Thumbnail -> 92vw x 82vh -> Docks into Inline Slot) */}
        <div
          ref={flyingImgRef}
          className="absolute left-1/2 top-1/2 w-[84px] h-[104px] sm:w-[108px] sm:h-[128px] rounded-2xl overflow-hidden shadow-2xl bg-[#12352C] z-20 will-change-[transform,width,height,border-radius]"
          data-cursor="CHIÊM NGƯỠNG"
        >
          <img
            src="./images/editorial-exterior.jpg"
            alt="Kiến trúc giật cấp đá Travertine ven sông Solène"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C100F]/55 via-transparent to-transparent pointer-events-none" />
          <div
            ref={zoomCaptionRef}
            className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-[#F6F3EC] opacity-0 translate-y-4 pointer-events-none"
          >
            <div>
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#C8A97E] font-medium">
                SOLÈNE RIVERFRONT SANCTUARY
              </p>
              <p className="text-lg sm:text-2xl font-medium mt-1">
                5 tầng điêu khắc đá Travertine ôm trọn 180m mặt sông
              </p>
            </div>
            <span className="text-xs tracking-[0.2em] uppercase text-[#F6F3EC]/85 font-medium">
              28 DINH THỰ ĐỘC BẢN
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
