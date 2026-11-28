import React, { useEffect } from 'react';
import { X, ArrowRight, Check } from 'lucide-react';
import { type ResidenceItem } from '../data/residences';

interface ResidenceModalProps {
  residence: ResidenceItem | null;
  onClose: () => void;
  onBookResidence: (shortTitle: string) => void;
}

export const ResidenceModal: React.FC<ResidenceModalProps> = ({
  residence,
  onClose,
  onBookResidence,
}) => {
  useEffect(() => {
    if (!residence) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [residence, onClose]);

  if (!residence) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Hồ sơ ${residence.title}`}
      className="fixed inset-0 z-[105] flex justify-end bg-[#0C100F]/65 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl h-full bg-[#F6F3EC] text-[#171B19] overflow-y-auto shadow-2xl flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Top Sticky Modal Bar */}
          <div className="sticky top-0 z-20 bg-[#F6F3EC]/92 backdrop-blur-md px-6 sm:px-8 py-4 border-b border-[#12352C]/12 flex items-center justify-between">
            <div>
              <span className="text-[10px] tracking-[0.22em] uppercase text-[#C8A97E] font-medium">
                HỒ SƠ DINH THỰ {residence.code}
              </span>
              <h3 className="text-lg sm:text-xl font-normal text-[#12352C]">
                {residence.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng hồ sơ"
              className="w-10 h-10 rounded-full border border-[#12352C]/20 hover:border-[#12352C] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>

          {/* Photo */}
          <div className="p-6 sm:p-8 space-y-8">
            <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden shadow-md">
              <img
                src={residence.image}
                alt={residence.title}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-sm sm:text-base text-[#6A706B] leading-relaxed">
              {residence.description}
            </p>

            {/* Technical Specs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-5 rounded-2xl bg-[#EEE9DE] border border-[#12352C]/10">
              <div>
                <span className="block text-[10px] tracking-[0.18em] uppercase text-[#6A706B]">
                  DIỆN TÍCH
                </span>
                <span className="text-sm font-medium text-[#12352C]">
                  {residence.area}
                </span>
              </div>
              <div>
                <span className="block text-[10px] tracking-[0.18em] uppercase text-[#6A706B]">
                  CÔNG NĂNG
                </span>
                <span className="text-sm font-medium text-[#12352C]">
                  {residence.bedrooms}
                </span>
              </div>
              <div>
                <span className="block text-[10px] tracking-[0.18em] uppercase text-[#6A706B]">
                  TRẦN CAO
                </span>
                <span className="text-sm font-medium text-[#12352C]">
                  {residence.ceiling}
                </span>
              </div>
              <div>
                <span className="block text-[10px] tracking-[0.18em] uppercase text-[#6A706B]">
                  HƯỚNG VIEW
                </span>
                <span className="text-sm font-medium text-[#12352C]">
                  {residence.orientation}
                </span>
              </div>
              <div>
                <span className="block text-[10px] tracking-[0.18em] uppercase text-[#6A706B]">
                  BÀN GIAO
                </span>
                <span className="text-sm font-medium text-[#12352C]">
                  {residence.handover}
                </span>
              </div>
              <div>
                <span className="block text-[10px] tracking-[0.18em] uppercase text-[#6A706B]">
                  GIÁ DỰ KIẾN
                </span>
                <span className="text-sm font-medium text-[#12352C]">
                  {residence.priceGuide}
                </span>
              </div>
            </div>

            {/* Highlights */}
            <div>
              <h4 className="text-xs tracking-[0.22em] uppercase text-[#12352C] font-medium mb-3">
                ĐIỂM NHẤN KIẾN TRÚC
              </h4>
              <ul className="space-y-2.5">
                {residence.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-[#171B19]/85"
                  >
                    <Check
                      className="w-4 h-4 text-[#12352C] mt-0.5 shrink-0"
                      strokeWidth={1.8}
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Material Swatches */}
            <div>
              <h4 className="text-xs tracking-[0.22em] uppercase text-[#12352C] font-medium mb-3">
                BẢNG VẬT LIỆU TUYỂN CHỌN
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {residence.materials.map((m) => (
                  <div
                    key={m.name}
                    className="flex items-center gap-3 p-3 rounded-xl border border-[#12352C]/12 bg-white/50"
                  >
                    <span
                      className="w-8 h-8 rounded-full border border-black/10 shrink-0"
                      style={{ backgroundColor: m.swatch }}
                    />
                    <div>
                      <span className="block text-xs font-medium text-[#171B19]">
                        {m.name}
                      </span>
                      <span className="block text-[10px] text-[#6A706B]">
                        {m.origin}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Footer CTA */}
        <div className="sticky bottom-0 bg-[#F6F3EC]/95 backdrop-blur-md px-6 sm:px-8 py-4 border-t border-[#12352C]/12 flex items-center justify-between gap-4">
          <span className="text-xs text-[#6A706B] hidden sm:inline">
            Tham quan thực tế theo lịch hẹn riêng
          </span>
          <button
            type="button"
            onClick={() => onBookResidence(residence.shortTitle)}
            className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#12352C] hover:bg-[#1A4A3E] text-[#F6F3EC] text-xs font-medium tracking-[0.16em] uppercase inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>Đăng ký xem căn hộ này</span>
            <ArrowRight className="w-4 h-4 text-[#C8A97E]" />
          </button>
        </div>
      </div>
    </div>
  );
};
