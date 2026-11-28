import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface PreloaderArchProps {
  onComplete: () => void;
}

export const PreloaderArch: React.FC<PreloaderArchProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const archHoleRef = useRef<SVGGElement>(null);
  const archRimRef = useRef<SVGPathElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const counter = { val: 0 };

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
          onComplete();
        },
      });

      // 0.00s -> 0.65s: Rapid progress counter 00 -> 100
      tl.to(counter, {
        val: 100,
        duration: 0.65,
        ease: 'power2.out',
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = String(Math.round(counter.val)).padStart(2, '0');
          }
        },
      })
        // 0.65s -> 0.92s: Fade & drift brand + counter upward BEFORE arch rises
        .to(
          brandRef.current,
          {
            opacity: 0,
            y: -24,
            duration: 0.27,
            ease: 'power2.in',
          },
          0.65
        )
        // 0.85s -> 1.38s: Grand classical architectural arch rises to center framing Hero
        .to(
          archHoleRef.current,
          {
            y: 0,
            scale: 1,
            duration: 0.53,
            ease: 'power3.out',
          },
          0.85
        )
        .to(
          archRimRef.current,
          {
            y: 0,
            scale: 1,
            opacity: 0.55,
            duration: 0.53,
            ease: 'power3.out',
          },
          0.85
        )
        // 1.50s -> 2.25s: Arch expands outward smoothly to reveal full Hero
        .to(
          [archHoleRef.current, archRimRef.current],
          {
            scale: 7.5,
            y: -140,
            duration: 0.75,
            ease: 'power4.inOut',
          },
          1.5
        )
        .to(
          containerRef.current,
          {
            opacity: 0,
            duration: 0.2,
            ease: 'power1.out',
          },
          2.05
        );
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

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
          stroke="rgba(200, 169, 126, 0.22)"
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

      {/* Serenely centered brand mark & counter */}
      <div
        ref={brandRef}
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
      >
        <div className="flex items-center gap-3 mb-4">
          <svg
            width="30"
            height="30"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7 35V18C7 10.82 12.82 5 20 5C27.18 5 33 10.82 33 18V35"
              stroke="#F6F3EC"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M14 35V20C14 16.686 16.686 14 20 14C23.314 14 26 16.686 26 20V35"
              stroke="#C8A97E"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-serif-editorial text-3xl tracking-[0.14em] text-[#F6F3EC]">
            solène
          </span>
        </div>

        <div className="flex items-center gap-3 text-[11px] tracking-[0.28em] uppercase text-[#C8A97E]">
          <span>RESIDENCES</span>
          <span className="w-6 h-[1px] bg-[#C8A97E]/40" />
          <span ref={counterRef} className="tabular-nums font-medium text-[#F6F3EC]">
            00
          </span>
        </div>
      </div>
    </div>
  );
};
