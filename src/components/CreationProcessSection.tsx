import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CREATION_STAGES } from '../data/residences';

gsap.registerPlugin(ScrollTrigger);

interface CreationProcessSectionProps {
  onScrollToProgress: (targetY: number) => void;
}

export const CreationProcessSection: React.FC<CreationProcessSectionProps> = ({
  onScrollToProgress,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const layer1Ref = useRef<SVGSVGElement>(null);
  const layer2Ref = useRef<SVGSVGElement>(null);
  const layer3Ref = useRef<HTMLDivElement>(null);
  const layer4Ref = useRef<HTMLDivElement>(null);
  const layer5Ref = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);

  const [activeStage, setActiveStage] = useState(0);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const l1Paths = layer1Ref.current?.querySelectorAll('.bp-draw') ?? [];
      const l2Paths = layer2Ref.current?.querySelectorAll('.fp-draw') ?? [];

      // Prepare SVG stroke-dashoffset for live blueprint drawing
      [...l1Paths, ...l2Paths].forEach((el) => {
        const path = el as SVGGeometryElement;
        const len = path.getTotalLength ? path.getTotalLength() : 400;
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      });

      gsap.set(layer2Ref.current, { opacity: 0 });
      gsap.set(layer3Ref.current, { clipPath: 'inset(100% 0% 0% 0%)' });
      gsap.set(layer4Ref.current, { clipPath: 'inset(0% 100% 0% 0%)', opacity: 1 });
      gsap.set(layer5Ref.current, { clipPath: 'inset(0% 100% 0% 0%)' });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=580%',
          scrub: 1.0,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            stRef.current = self;
            const p = self.progress;
            const idx = Math.min(4, Math.floor(p * 5));
            setActiveStage(idx);
          },
        },
      });

      // Bottom gold progress bar
      tl.fromTo(
        progressLineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1, ease: 'none' },
        0
      );

      // STAGE 01 (0.00 -> 0.20): Draw Structural Blueprint
      tl.to(
        l1Paths,
        {
          strokeDashoffset: 0,
          duration: 0.16,
          stagger: 0.015,
          ease: 'power1.inOut',
        },
        0.02
      );

      // STAGE 02 (0.20 -> 0.40): Draw Detailed Interior Floorplan
      tl.to(layer1Ref.current, { opacity: 0.18, duration: 0.08 }, 0.2)
        .to(layer2Ref.current, { opacity: 1, duration: 0.06 }, 0.2)
        .to(
          l2Paths,
          {
            strokeDashoffset: 0,
            duration: 0.16,
            stagger: 0.012,
            ease: 'power1.inOut',
          },
          0.22
        );

      // STAGE 03 (0.40 -> 0.60): Vertical Wipe unveils 3D Clay / Sketch Perspective
      tl.to(
        [layer1Ref.current, layer2Ref.current],
        { opacity: 0, duration: 0.1 },
        0.41
      ).to(
        layer3Ref.current,
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.16,
          ease: 'power2.inOut',
        },
        0.41
      );

      // STAGE 04 (0.60 -> 0.80): Horizontal Wash reveals Material & Lighting Study
      tl.to(
        layer4Ref.current,
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.16,
          ease: 'power2.inOut',
        },
        0.61
      );

      // STAGE 05 (0.80 -> 1.00): Final Horizontal Wipe reveals Photorealistic Kitchen
      tl.to(
        layer5Ref.current,
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.16,
          ease: 'power2.inOut',
        },
        0.81
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const jumpToStage = (idx: number) => {
    const st = stRef.current;
    if (!st) return;
    const targetProgress = Math.min(0.95, idx * 0.2 + 0.12);
    const targetY = st.start + (st.end - st.start) * targetProgress;
    onScrollToProgress(targetY);
  };

  const current = CREATION_STAGES[activeStage] ?? CREATION_STAGES[0];

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative w-full h-[100svh] bg-[#12352C] text-[#F6F3EC] overflow-hidden flex flex-col justify-between"
    >
      {/* Top Bar */}
      <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-20 sm:pt-24 flex flex-wrap items-center justify-between gap-4 z-20">
        <span className="text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-[#C8A97E]">
          HÀNH TRÌNH KIẾN TẠO
        </span>

        {/* Clickable Stage Pills */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {CREATION_STAGES.map((stage, idx) => (
            <button
              key={stage.id}
              type="button"
              onClick={() => jumpToStage(idx)}
              className={`px-3 py-1 rounded-full text-[11px] font-mono tracking-wider transition-all duration-300 cursor-pointer ${
                idx === activeStage
                  ? 'bg-[#C8A97E] text-[#0B231D] font-medium'
                  : 'border border-[#F6F3EC]/25 text-[#F6F3EC]/70 hover:border-[#C8A97E]/60'
              }`}
            >
              {stage.num}
            </button>
          ))}
          <span className="hidden sm:inline-block ml-3 text-[11px] tracking-[0.2em] uppercase text-[#F6F3EC]/65">
            GIAI ĐOẠN {current.num} / 05
          </span>
        </div>
      </div>

      {/* Center Split Grid */}
      <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center z-20">
        {/* Left Copy */}
        <div className="lg:col-span-5">
          <div className="flex items-center gap-4 mb-3">
            <span className="font-serif-editorial text-5xl sm:text-7xl font-light text-[#C8A97E] leading-none tabular-nums">
              {current.num}
            </span>
            <span className="w-10 h-[1px] bg-[#C8A97E]/50" />
            <span className="text-[10px] tracking-[0.22em] uppercase text-[#F6F3EC]/70">
              {current.phase}
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-light tracking-[-0.02em] text-[#F6F3EC] leading-[1.15]">
            {current.title}
          </h2>
          <p className="text-sm sm:text-base text-[#C8A97E] mt-2 font-light">
            {current.subtitle}
          </p>
          <p className="text-xs sm:text-sm text-[#F6F3EC]/78 leading-relaxed mt-4 max-w-md">
            {current.description}
          </p>
        </div>

        {/* Right 5-Layer Morphing Stage */}
        <div className="lg:col-span-7">
          <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[#C8A97E]/30 bg-[#0B231D] shadow-2xl">
            {/* Layer 1: Structural Architectural Blueprint SVG */}
            <svg
              ref={layer1Ref}
              viewBox="0 0 800 500"
              className="absolute inset-0 w-full h-full p-6"
              fill="none"
            >
              {/* Outer structural perimeter */}
              <rect
                className="bp-draw"
                x="70"
                y="65"
                width="660"
                height="370"
                stroke="#F6F3EC"
                strokeWidth="1.6"
              />
              {/* Curved riverfront loggia line */}
              <path
                className="bp-draw"
                d="M70 370 Q400 420 730 370"
                stroke="#C8A97E"
                strokeWidth="1.4"
              />
              {/* Axis crosshairs & structural columns */}
              <line
                className="bp-draw"
                x1="400"
                y1="35"
                x2="400"
                y2="465"
                stroke="rgba(246,243,236,0.35)"
                strokeWidth="1"
                strokeDasharray="6 6"
              />
              <line
                className="bp-draw"
                x1="35"
                y1="250"
                x2="765"
                y2="250"
                stroke="rgba(246,243,236,0.35)"
                strokeWidth="1"
                strokeDasharray="6 6"
              />
              {/* Dimension markers */}
              <line
                className="bp-draw"
                x1="70"
                y1="40"
                x2="730"
                y2="40"
                stroke="#C8A97E"
                strokeWidth="1"
              />
              <text
                x="375"
                y="32"
                fill="#C8A97E"
                fontSize="11"
                letterSpacing="3"
              >
                14.20 M
              </text>
              <text
                x="742"
                y="254"
                fill="#C8A97E"
                fontSize="11"
                letterSpacing="2"
              >
                8.80 M
              </text>
            </svg>

            {/* Layer 2: Detailed Interior Floorplan SVG */}
            <svg
              ref={layer2Ref}
              viewBox="0 0 800 500"
              className="absolute inset-0 w-full h-full p-6"
              fill="none"
            >
              {/* Partition walls */}
              <path
                className="fp-draw"
                d="M270 65 V215 H70 M530 65 V230 H730"
                stroke="#F6F3EC"
                strokeWidth="1.5"
              />
              {/* Monolithic Kitchen Island + 4 Bar Stools */}
              <rect
                className="fp-draw"
                x="295"
                y="175"
                width="210"
                height="58"
                rx="6"
                stroke="#C8A97E"
                strokeWidth="1.8"
              />
              {[325, 375, 425, 475].map((cx) => (
                <circle
                  key={cx}
                  className="fp-draw"
                  cx={cx}
                  cy="252"
                  r="11"
                  stroke="#F6F3EC"
                  strokeWidth="1.2"
                />
              ))}
              {/* Curved Living Lounge Sofa */}
              <path
                className="fp-draw"
                d="M120 295 Q230 345 340 295"
                stroke="#F6F3EC"
                strokeWidth="1.6"
              />
              <ellipse
                className="fp-draw"
                cx="230"
                cy="275"
                rx="38"
                ry="18"
                stroke="#C8A97E"
                strokeWidth="1.2"
              />
              {/* River Loggia Greenery */}
              <circle
                className="fp-draw"
                cx="610"
                cy="330"
                r="26"
                stroke="#C8A97E"
                strokeWidth="1.2"
              />
              <text x="342" y="209" fill="#F6F3EC" fontSize="10" letterSpacing="2">
                KITCHEN ISLAND
              </text>
              <text x="165" y="340" fill="#F6F3EC" fontSize="10" letterSpacing="2">
                LIVING GALLERY
              </text>
              <text x="565" y="378" fill="#C8A97E" fontSize="10" letterSpacing="2">
                SKY LOGGIA
              </text>
            </svg>

            {/* Layer 3: Exact Composition Clay / Line-Art 3D Perspective */}
            <div ref={layer3Ref} className="absolute inset-0 w-full h-full">
              <img
                src="./images/showcase-kitchen-sketch.jpg"
                alt="Phối cảnh hình khối 3D đơn sắc"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Layer 4: Warm Emerald-Gold Tonal Material Study + Callouts */}
            <div ref={layer4Ref} className="absolute inset-0 w-full h-full">
              <img
                src="./images/showcase-kitchen.jpg"
                alt="Nghiên cứu vật liệu và ánh sáng"
                className="w-full h-full object-cover saturate-[0.35] contrast-[1.08] brightness-[0.88]"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(120deg, rgba(18,53,44,0.52) 0%, rgba(200,169,126,0.28) 100%)',
                  mixBlendMode: 'multiply',
                }}
              />
              {/* Architectural Material Callout Pins */}
              {CREATION_STAGES[3].callouts?.map((pin) => (
                <div
                  key={pin.label}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0B231D]/85 backdrop-blur-md border border-[#C8A97E]/70 shadow-lg"
                  style={{ left: pin.x, top: pin.y }}
                >
                  <span className="w-2 h-2 rounded-full bg-[#C8A97E] shrink-0" />
                  <div className="leading-tight">
                    <span className="block text-[10px] font-medium text-[#F6F3EC] whitespace-nowrap">
                      {pin.label}
                    </span>
                    <span className="hidden sm:block text-[9px] text-[#C8A97E] whitespace-nowrap">
                      {pin.detail}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Layer 5: Full-Color Photorealistic Final Masterpiece */}
            <div ref={layer5Ref} className="absolute inset-0 w-full h-full">
              <img
                src="./images/showcase-kitchen.jpg"
                alt="Không gian bếp đảo đá Travertine hoàn thiện"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gold Hairline Progress */}
      <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pb-8 sm:pb-10 z-20">
        <div className="w-full h-[2px] bg-[#F6F3EC]/15 rounded-full overflow-hidden">
          <div
            ref={progressLineRef}
            className="h-full bg-[#C8A97E] origin-left"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>
    </section>
  );
};
