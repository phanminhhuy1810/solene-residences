import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only enable on fine pointer devices (desktop)
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorHost = target?.closest<HTMLElement>('[data-cursor]');
      const nextLabel = cursorHost?.dataset.cursor || null;
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const onMouseLeave = () => setVisible(false);

    const tick = () => {
      currentX += (mouseX - currentX) * 0.18;
      currentY += (mouseY - currentY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[120] pointer-events-none hidden lg:flex items-center justify-center transition-[width,height,background-color,border-color] duration-300 ease-out"
      style={{
        width: label ? 'auto' : '26px',
        minWidth: label ? '96px' : '26px',
        height: label ? '34px' : '26px',
        padding: label ? '0 16px' : '0',
        borderRadius: '999px',
        backgroundColor: label ? 'rgba(18, 53, 44, 0.88)' : 'transparent',
        border: label
          ? '1px solid rgba(200, 169, 126, 0.7)'
          : '1px solid rgba(200, 169, 126, 0.55)',
        backdropFilter: label ? 'blur(8px)' : 'none',
      }}
    >
      {label && (
        <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#F6F3EC] whitespace-nowrap">
          {label}
        </span>
      )}
    </div>
  );
};
