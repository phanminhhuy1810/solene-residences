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
  const partARef = useRef<HTMLDivElement>(null);
  const leftTextRef = useRef<HTMLSpanElement>(null);
  const rightTextRef = useRef<HTMLSpanElement>(null);
  const zoomBoxRef = useRef<HTMLDivElement>(null);
  const zoomCaptionRef = useRef<HTMLDivElement>(null);

  const partBRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Part A: Pinned Split Statement + Center Photo Expansion to 92vw x 82vh
      const tlA = gsap.timeline({
        scrollTrigger: {
          trigger: partARef.current,
          start: 'top top',
          end: '+=250%',
          scrub: 1.0,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tlA
        .to(
          leftTextRef.current,
          { x: -120, opacity: 0, duration: 0.35, ease: 'power2.inOut' },
          0
        )
        .to(
          rightTextRef.current,
          { x: 120, opacity: 0, duration: 0.35, ease: 'power2.inOut' },
          0
        )
        .to(
          zoomBoxRef.current,
          {
            width: '92vw',
            height: '82vh',
            borderRadius: '20px',
            duration: 0.65,
            ease: 'power2.inOut',
          },
          0.06
        )
        .to(
          zoomCaptionRef.current,
          { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' },
          0.52
        )
        .to({}, { duration: 0.28 })
        .to(
          zoomCaptionRef.current,
          { opacity: 0, duration: 0.18 },
          0.86
        );

      // Part B: Word-by-word scrubbed opacity reveal
      const wordEls = wordsRef.current.filter(Boolean);
      gsap.fromTo(
        wordEls,
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: partBRef.current,
            start: 'top 55%',
            end: 'bottom 60%',
            scrub: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="editorial" className="relative bg-[#F6F3EC] text-[#171B19]">
      {/* PART A: Split Statement + Center Zoom */}
      <div
        ref={partARef}
        className="relative w-full h-[100svh] flex items-center justify-center overflow-hidden px-4"
      >
        <div className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-4 sm:gap-7 w-full">
          <span
            ref={leftTextRef}
            className="text-right text-lg sm:text-3xl lg:text-[2.65rem] font-light tracking-[-0.02em] whitespace-nowrap select-none z-10"
          >
            Mỗi căn hộ là
          </span>

          {/* Expanding center photo */}
          <div
            ref={zoomBoxRef}
            className="relative w-[76px] h-[94px] sm:w-[104px] sm:h-[124px] rounded-2xl overflow-hidden shadow-2xl shrink-0 bg-[#12352C] z-20"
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
                <p className="text-[10px] tracking-[0.26em] uppercase text-[#C8A97E]">
                  SOLÈNE RIVERFRONT SANCTUARY
                </p>
                <p className="text-lg sm:text-2xl font-light mt-1">
                  5 tầng điêu khắc đá Travertine ôm trọn 180m mặt sông
                </p>
              </div>
              <span className="text-xs tracking-[0.2em] uppercase text-[#F6F3EC]/80">
                28 DINH THỰ ĐỘC BẢN
              </span>
            </div>
          </div>

          <span
            ref={rightTextRef}
            className="text-left text-lg sm:text-3xl lg:text-[2.65rem] font-light tracking-[-0.02em] whitespace-nowrap select-none z-10"
          >
            một nhịp thở riêng
          </span>
        </div>
      </div>

      {/* PART B: Word-by-Word Scrubbed Editorial Manifesto */}
      <div
        ref={partBRef}
        className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 py-28 sm:py-40 lg:py-48"
      >
        <p className="text-2xl sm:text-4xl lg:text-[2.85rem] font-light leading-[1.42] tracking-[-0.02em] text-center">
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

          {/* Embedded architectural pill thumbnail */}
          <span className="inline-flex items-center align-middle mx-1.5 sm:mx-2.5 translate-y-[-2px]">
            <span className="w-16 h-9 sm:w-24 sm:h-12 rounded-full overflow-hidden inline-block border border-[#12352C]/20 shadow-sm">
              <img
                src="./images/detail-travertine.jpg"
                alt="Vách đá Travertine và lam đồng"
                className="w-full h-full object-cover"
              />
            </span>
          </span>

          {MANIFESTO_PART_2.map((word, idx) => (
            <span
              key={`p2-${idx}`}
              ref={(el) => {
                wordsRef.current[MANIFESTO_PART_1.length + idx] = el;
              }}
              className={`inline-block mr-[0.28em] ${
                word === 'Solène,' || word === 'Travertine,'
                  ? 'font-serif-editorial italic font-normal text-[#12352C] text-[1.08em]'
                  : ''
              }`}
            >
              {word}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
};
