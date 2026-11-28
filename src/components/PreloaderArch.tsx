import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface PreloaderArchProps {
  onComplete: () => void;
}

const PHASE_LABELS = [
  'KHỞI NGUỒN ÁNH SÁNG',
  'ĐIÊU KHẮC ĐÁ TRAVERTINE',
  'MỞ RA KHÔNG GIAN ĐỘC BẢN',
];

export const PreloaderArch: React.FC<PreloaderArchProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const archHoleRef = useRef<SVGGElement>(null);
  const archRimRef = useRef<SVGPathElement>(null);
  const lockupRef = useRef<HTMLDivElement>(null);
  const telemetryTopRef = useRef<HTMLDivElement>(null);
  const outerLogoRef = useRef<SVGPathElement>(null);
  const innerLogoRef = useRef<SVGPathElement>(null);
  const wordmarkRef = useRef<HTMLSpanElement>(null);
  const fillBarRef = useRef<HTMLDivElement>(null);
  const diamondRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const phaseRef = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!containerRef.current || !archHoleRef.current) return;
    const ctx = gsap.context(() => {
      const counter = { val: 0 };

      // Prepare live stroke-draw lengths for the double-arch monogram
      const outerLen = outerLogoRef.current?.getTotalLength() ?? 100;
      const innerLen = innerLogoRef.current?.getTotalLength() ?? 70;
      gsap.set(outerLogoRef.current, {
        strokeDasharray: outerLen,
        strokeDashoffset: outerLen,
      });
      gsap.set(innerLogoRef.current, {
        strokeDasharray: innerLen,
        strokeDashoffset: innerLen,
      });

      // Keep the arch doorway tucked completely below the viewport initially
      gsap.set(archHoleRef.current, {
        y: 620,
        scale: 0.78,
        transformOrigin: '50% 90%',
      });
      gsap.set(archRimRef.current, {
        y: 620,
        scale: 0.78,
        opacity: 0,
        transformOrigin: '50% 90%',
      });

      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onCompleteRef.current();
        },
      });

      // 0.00s -> 2.15s: Unhurried architectural calibration sweep 0 -> 100%
      tl.to(
        counter,
        {
          val: 100,
          duration: 2.15,
          ease: 'power2.inOut',
          onUpdate: () => {
            const pct = Math.round(counter.val);
            if (counterRef.current) {
              counterRef.current.textContent = `${String(pct).padStart(2, '0')}%`;
            }
            if (phaseRef.current) {
              const nextLabel =
                pct < 36
                  ? PHASE_LABELS[0]
                  : pct < 73
                    ? PHASE_LABELS[1]
                    : PHASE_LABELS[2];
              if (phaseRef.current.textContent !== nextLabel) {
                phaseRef.current.textContent = nextLabel;
              }
            }
          },
        },
        0
      )
        .to(
          fillBarRef.current,
          { scaleX: 1, duration: 2.15, ease: 'power2.inOut' },
          0
        )
        .to(
          diamondRef.current,
          { left: '100%', duration: 2.15, ease: 'power2.inOut' },
          0
        )
        .to(
          outerLogoRef.current,
          { strokeDashoffset: 0, duration: 1.65, ease: 'power2.out' },
          0.1
        )
        .to(
          innerLogoRef.current,
          { strokeDashoffset: 0, duration: 1.55, ease: 'power2.out' },
          0.35
        )
        .fromTo(
          wordmarkRef.current,
          { letterSpacing: '0.26em', opacity: 0.55 },
          {
            letterSpacing: '0.14em',
            opacity: 1,
            duration: 1.8,
            ease: 'power2.out',
          },
          0.1
        )
        // 2.28s -> 2.60s: Fade & drift center lockup + telemetry upward BEFORE arch rises
        .to(
          [lockupRef.current, telemetryTopRef.current],
          {
            opacity: 0,
            y: -22,
            duration: 0.32,
            ease: 'power2.in',
          },
          2.28
        )
        // 2.52s -> 3.12s: Grand architectural arch rises cleanly into center
        .to(
          archHoleRef.current,
          {
            y: 0,
            scale: 1,
            duration: 0.6,
            ease: 'power3.out',
          },
          2.52
        )
        .to(
          archRimRef.current,
          {
            y: 0,
            scale: 1,
            opacity: 0.65,
            duration: 0.6,
            ease: 'power3.out',
          },
          2.52
        )
        // 3.28s -> 4.02s: Arch expands outward smoothly to reveal full Hero
        .to(
          [archHoleRef.current, archRimRef.current],
          {
            scale: 7.5,
            y: -140,
            duration: 0.74,
            ease: 'power4.inOut',
          },
          3.28
        )
        .to(
          containerRef.current,
          {
            opacity: 0,
            duration: 0.22,
            ease: 'power1.out',
          },
          3.82
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  if (done) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] pointer-events-auto overflow-hidden"
      aria-hidden="true"
    >
      <svg
        className="w-full h-full block"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <mask id="solene-arch-mask">
            <rect x="0" y="0" width="1440" height="900" fill="white" />
            <g ref={archHoleRef}>
              <path
                d="M460,960 L460,410 C460,266 576,150 720,150 C864,150 980,266 980,410 L980,960 Z"
                fill="black"
              />
            </g>
          </mask>
        </defs>

        {/* Deep Architectural Emerald veil */}
        <rect
          x="0"
          y="0"
          width="1440"
          height="900"
          fill="#12352C"
          mask="url(#solene-arch-mask)"
        />

        {/* Subtle outer champagne-gold frame */}
        <path
          d="M66,850 L66,110 C66,70 98,42 138,42 L1302,42 C1342,42 1374,70 1374,110 L1374,850"
          fill="none"
          stroke="rgba(200, 169, 126, 0.2)"
          strokeWidth="1"
          mask="url(#solene-arch-mask)"
        />

        {/* Delicate gold rim around the rising arch doorway */}
        <path
          ref={archRimRef}
          d="M460,960 L460,410 C460,266 576,150 720,150 C864,150 980,266 980,410 L980,960"
          fill="none"
          stroke="#C8A97E"
          strokeWidth="1.5"
        />
      </svg>

      {/* Top Corner Architectural Telemetry */}
      <div
        ref={telemetryTopRef}
        className="absolute top-6 sm:top-8 left-6 sm:left-12 right-6 sm:right-12 flex items-center justify-between text-[9px] sm:text-[10px] tracking-[0.26em] uppercase text-[#C8A97E]/80 pointer-events-none"
      >
        <span>10°46&apos;N · 106°43&apos;E</span>
        <span>28 DINH THỰ VEN SÔNG</span>
      </div>

      {/* Serenely centered calibrated lockup */}
      <div
        ref={lockupRef}
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-6"
      >
        {/* Live Stroke-Drawing Double-Arch Monogram + Wordmark */}
        <div className="flex flex-col items-center gap-3 mb-9">
          <svg
            width="42"
            height="42"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              ref={outerLogoRef}
              d="M7 35V18C7 10.82 12.82 5 20 5C27.18 5 33 10.82 33 18V35"
              stroke="#F6F3EC"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              ref={innerLogoRef}
              d="M14 35V20C14 16.686 16.686 14 20 14C23.314 14 26 16.686 26 20V35"
              stroke="#C8A97E"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
          </svg>
          <span
            ref={wordmarkRef}
            className="font-serif-editorial text-3xl sm:text-4xl text-[#F6F3EC] tracking-[0.14em]"
          >
            solène
          </span>
        </div>

        {/* Calibrated Champagne-Gold Progress Bar */}
        <div className="w-[270px] sm:w-[380px]">
          <div className="relative h-[16px] flex items-center">
            {/* Architectural hairline base track */}
            <div className="w-full h-[1px] bg-[#F6F3EC]/18 relative overflow-visible">
              {/* 5 Calibration ticks */}
              {[0, 25, 50, 75, 100].map((tick) => (
                <span
                  key={tick}
                  className="absolute top-1/2 -translate-y-1/2 w-[1px] h-2 bg-[#C8A97E]/45"
                  style={{ left: `${tick}%` }}
                />
              ))}

              {/* Luminous fill */}
              <div
                ref={fillBarRef}
                className="absolute inset-y-0 left-0 w-full h-[1.5px] -top-[0.25px] bg-gradient-to-r from-[#C8A97E]/50 via-[#C8A97E] to-[#F6F3EC] origin-left"
                style={{ transform: 'scaleX(0)' }}
              />

              {/* Glowing rotated diamond leading tip */}
              <div
                ref={diamondRef}
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#F6F3EC] shadow-[0_0_12px_rgba(200,169,126,0.95)]"
                style={{ left: '0%' }}
              />
            </div>
          </div>

          {/* Poetic Phase Caption + Slender Serif Percentage */}
          <div className="mt-3.5 flex items-baseline justify-between gap-4">
            <span
              ref={phaseRef}
              className="text-[9px] sm:text-[10px] tracking-[0.24em] uppercase text-[#C8A97E]"
            >
              {PHASE_LABELS[0]}
            </span>
            <span
              ref={counterRef}
              className="font-serif-editorial text-xl sm:text-2xl font-light text-[#F6F3EC] tabular-nums leading-none"
            >
              00%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
