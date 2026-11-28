import React, { useEffect, useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { COLLECTION_RESIDENCES } from '../data/residences';

interface ConsultationSectionProps {
  preselectedUnitType: string | null;
}

export const ConsultationSection: React.FC<ConsultationSectionProps> = ({
  preselectedUnitType,
}) => {
  const [selectedType, setSelectedType] = useState(
    COLLECTION_RESIDENCES[0].shortTitle
  );
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [visitTime, setVisitTime] = useState('Buổi chiều (15:30 - 17:30 Hoàng hôn)');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedUnitType) {
      setSelectedType(preselectedUnitType);
      setSubmitted(false);
    }
  }, [preselectedUnitType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) {
      setError('Vui lòng nhập Họ tên và Số điện thoại để chúng tôi liên hệ riêng.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section
      id="consultation"
      className="relative bg-[#F6F3EC] text-[#171B19] py-24 sm:py-32 lg:py-36"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Heading & Gallery Info */}
          <div className="lg:col-span-5">
            <span className="text-[10px] tracking-[0.26em] uppercase text-[#C8A97E] font-medium">
              THAM QUAN RIÊNG TƯ
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-medium tracking-[-0.025em] leading-[1.12] text-[#171B19] mt-3">
              Cùng định hình
              <br />
              không gian sống
              <br />
              <em className="font-serif-editorial italic font-semibold text-[#12352C] text-[1.08em]">
                của riêng bạn.
              </em>
            </h2>

            <div className="mt-10 pt-8 border-t border-[#12352C]/12 space-y-4 text-sm text-[#6A706B]">
              <div>
                <span className="block text-[10px] tracking-[0.2em] uppercase text-[#12352C] font-medium mb-1">
                  PRIVATE SALES GALLERY
                </span>
                <p>Bán Đảo Ven Sông Thủ Thiêm, TP. Thủ Đức, TP. Hồ Chí Minh</p>
              </div>
              <div className="flex flex-wrap gap-8 pt-2">
                <div>
                  <span className="block text-[10px] tracking-[0.2em] uppercase text-[#12352C] font-medium mb-1">
                    HOTLINE RIÊNG
                  </span>
                  <a
                    href="tel:18006889"
                    className="text-[#171B19] hover:text-[#12352C] font-medium"
                  >
                    1800 6889
                  </a>
                </div>
                <div>
                  <span className="block text-[10px] tracking-[0.2em] uppercase text-[#12352C] font-medium mb-1">
                    THƯ ĐIỆN TỬ
                  </span>
                  <a
                    href="mailto:private@solene.vn"
                    className="text-[#171B19] hover:text-[#12352C]"
                  >
                    private@solene.vn
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="p-8 sm:p-12 rounded-2xl bg-[#12352C] text-[#F6F3EC] shadow-xl">
                <CheckCircle2
                  className="w-10 h-10 text-[#C8A97E] mb-4"
                  strokeWidth={1.5}
                />
                <h3 className="text-2xl sm:text-3xl font-light">
                  Yêu cầu tham quan đã được ghi nhận
                </h3>
                <p className="text-sm text-[#F6F3EC]/80 mt-3 leading-relaxed max-w-lg">
                  Cảm ơn Quý khách <strong className="font-medium text-[#F6F3EC]">{fullName}</strong>. Chuyên viên tư vấn riêng của Solène Residences sẽ liên hệ qua số{' '}
                  <strong className="font-medium text-[#C8A97E]">{phone}</strong> để sắp xếp lịch đón tiếp dành riêng cho dòng dinh thự{' '}
                  <strong className="font-medium text-[#F6F3EC]">{selectedType}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFullName('');
                    setPhone('');
                    setEmail('');
                    setNote('');
                  }}
                  className="mt-7 px-5 py-2.5 rounded-full border border-[#C8A97E]/50 text-xs tracking-[0.16em] uppercase text-[#C8A97E] hover:bg-[#C8A97E] hover:text-[#0B231D] transition-colors cursor-pointer"
                >
                  Gửi yêu cầu khác
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Residence Type Chips */}
                <div>
                  <label className="block text-[11px] tracking-[0.2em] uppercase text-[#6A706B] mb-3">
                    DÒNG DINH THỰ QUAN TÂM
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {COLLECTION_RESIDENCES.map((r) => {
                      const active = selectedType === r.shortTitle;
                      return (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => setSelectedType(r.shortTitle)}
                          className={`px-4 py-2 rounded-full text-xs transition-all duration-200 cursor-pointer ${
                            active
                              ? 'bg-[#12352C] text-[#F6F3EC] border border-[#12352C]'
                              : 'bg-transparent text-[#171B19]/75 border border-[#12352C]/20 hover:border-[#12352C]'
                          }`}
                        >
                          {r.shortTitle}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Hairline Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                  <div>
                    <label
                      htmlFor="solene-name"
                      className="block text-[11px] tracking-[0.18em] uppercase text-[#6A706B] mb-2"
                    >
                      Họ và tên *
                    </label>
                    <input
                      id="solene-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Nguyễn Minh Anh"
                      className="w-full bg-transparent border-b border-[#12352C]/25 focus:border-[#12352C] py-3 text-sm text-[#171B19] placeholder:text-[#6A706B]/45 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="solene-phone"
                      className="block text-[11px] tracking-[0.18em] uppercase text-[#6A706B] mb-2"
                    >
                      Số điện thoại *
                    </label>
                    <input
                      id="solene-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0909 888 689"
                      className="w-full bg-transparent border-b border-[#12352C]/25 focus:border-[#12352C] py-3 text-sm text-[#171B19] placeholder:text-[#6A706B]/45 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                  <div>
                    <label
                      htmlFor="solene-email"
                      className="block text-[11px] tracking-[0.18em] uppercase text-[#6A706B] mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="solene-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="minhanh@domain.com"
                      className="w-full bg-transparent border-b border-[#12352C]/25 focus:border-[#12352C] py-3 text-sm text-[#171B19] placeholder:text-[#6A706B]/45 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="solene-time"
                      className="block text-[11px] tracking-[0.18em] uppercase text-[#6A706B] mb-2"
                    >
                      Khung giờ tham quan ưu tiên
                    </label>
                    <select
                      id="solene-time"
                      value={visitTime}
                      onChange={(e) => setVisitTime(e.target.value)}
                      className="w-full bg-transparent border-b border-[#12352C]/25 focus:border-[#12352C] py-3 text-sm text-[#171B19] focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value="Buổi sáng (09:00 - 11:30 Bình minh)">
                        Buổi sáng (09:00 - 11:30 Bình minh)
                      </option>
                      <option value="Buổi chiều (15:30 - 17:30 Hoàng hôn)">
                        Buổi chiều (15:30 - 17:30 Hoàng hôn)
                      </option>
                      <option value="Buổi tối (18:30 - 20:30 Đón tiếp riêng)">
                        Buổi tối (18:30 - 20:30 Đón tiếp riêng)
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="solene-note"
                    className="block text-[11px] tracking-[0.18em] uppercase text-[#6A706B] mb-2"
                  >
                    Yêu cầu riêng biệt
                  </label>
                  <input
                    id="solene-note"
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Ví dụ: Tư vấn ghép căn Duplex, trải nghiệm bến du thuyền..."
                    className="w-full bg-transparent border-b border-[#12352C]/25 focus:border-[#12352C] py-3 text-sm text-[#171B19] placeholder:text-[#6A706B]/45 focus:outline-none transition-colors"
                  />
                </div>

                {error && (
                  <p className="text-xs text-[#8B2E2E] font-medium">{error}</p>
                )}

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    data-cursor="GỬI"
                    className="btn-roll px-8 py-4 rounded-full bg-[#12352C] hover:bg-[#1A4A3E] text-[#F6F3EC] text-xs font-medium tracking-[0.18em] uppercase inline-flex items-center gap-3 shadow-lg transition-colors cursor-pointer"
                  >
                    <span className="btn-roll-mask">
                      <span className="btn-roll-inner">
                        <span>
                          Gửi yêu cầu tư vấn
                          <ArrowRight className="w-4 h-4 text-[#C8A97E]" />
                        </span>
                        <span>
                          Gửi yêu cầu tư vấn
                          <ArrowRight className="w-4 h-4 text-[#C8A97E]" />
                        </span>
                      </span>
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
