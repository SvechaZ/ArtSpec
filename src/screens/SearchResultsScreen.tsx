import { SearchCartState } from '../types';

interface SearchResultsScreenProps {
  cart: SearchCartState;
  onUpdateCart: (patch: Partial<SearchCartState>) => void;
  onBackToSpecs: () => void;
  onGoToComparator: () => void;
  onGoToExpress: () => void;
  onGoToConfirm: () => void;
}

export function SearchResultsScreen({
  cart,
  onUpdateCart,
  onBackToSpecs,
  onGoToComparator,
  onGoToExpress,
  onGoToConfirm,
}: SearchResultsScreenProps) {
  const saundersActive = cart.hasChosenSubstitute && cart.substituteChoice === 'saunders';
  const paperSelected = saundersActive && cart.saundersSelected;

  const somjaiItemsCount = (paperSelected ? 1 : 0) + (cart.brushSelected ? 1 : 0);
  const atelierItemsCount = cart.winsorSelected ? 1 : 0;
  const selectedItemsCount = somjaiItemsCount + atelierItemsCount;
  const selectedShopsCount = (somjaiItemsCount > 0 ? 1 : 0) + (atelierItemsCount > 0 ? 1 : 0);

  const totalPrice =
    (paperSelected ? 790 : 0) +
    (cart.brushSelected ? 450 : 0) +
    (cart.winsorSelected ? 590 : 0);

  const somjaiMatchCount = saundersActive ? 2 : 1;

  const missingSpecs: string[] = [];
  if (!paperSelected) missingSpecs.push('กระดาษ');
  if (!cart.brushSelected) missingSpecs.push('พู่กัน');
  if (!cart.winsorSelected) missingSpecs.push('สีน้ำ');

  const all3Complete = missingSpecs.length === 0;
  const cartEmpty = selectedItemsCount === 0;

  const shops = [
    {
      id: 'somjai',
      distanceKm: 1.2,
      updatedMin: 18,
      matchCount: somjaiMatchCount,
      render: () => (
        <article
          key="somjai"
          className="bg-white border border-[#dde1ec] drop-shadow-[0px_2px_6px_rgba(23,43,77,0.06)] flex flex-col rounded-[12px] w-full"
        >
          <div className="flex flex-col gap-[8px] p-[16px]">
            <div className="flex gap-[8px] items-center">
              <h2 className="flex-1 font-bold leading-[24px] text-[16px] text-[#001637]">
                ร้านสมใจ สาขาประชาอุทิศ
              </h2>
              <span className="bg-[#ebeef7] border border-[#dde1ec] px-[10px] py-[4px] rounded-full font-semibold text-[12px] leading-[18px] text-[#001637] whitespace-nowrap">
                1.2 กม.
              </span>
            </div>
            <div className="flex gap-[6px] items-center">
              <img alt="" className="size-[8px]" src="/assets/f7a0e.svg" />
              <p className="font-semibold text-[12px] leading-[18px] text-[#15803d]">
                เชลฟ์จริงอัปเดต 18 นาทีที่แล้ว
              </p>
            </div>
            <div className="self-start bg-[#f59e0b] px-[10px] py-[4px] rounded-full">
              <span className="font-semibold text-[12px] leading-[18px] text-[#001637] whitespace-nowrap">
                มีครบ {somjaiMatchCount}/3 รายการ
              </span>
            </div>
          </div>

          {/* Substituted Saunders Waterford row (State B) */}
          {saundersActive && (
            <>
              <div className="bg-[#dde1ec] h-px w-full" />
              <div className="flex gap-[8px] items-center pl-[8px] pr-[16px] py-[12px] w-full">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={cart.saundersSelected}
                  aria-label="เลือก กระดาษสีน้ำ Saunders Waterford 300 GSM จากร้าน ร้านสมใจ สาขาประชาอุทิศ"
                  onClick={() => onUpdateCart({ saundersSelected: !cart.saundersSelected })}
                  className="flex items-center justify-center shrink-0 size-[44px] cursor-pointer"
                >
                  <span
                    className={`flex items-center justify-center rounded-[6px] size-[24px] border-2 ${
                      cart.saundersSelected
                        ? 'bg-[#001637] border-[#001637]'
                        : 'bg-white border-[#6b7385]'
                    }`}
                  >
                    {cart.saundersSelected && (
                      <img alt="" className="size-[16px]" src="/assets/e913f.svg" />
                    )}
                  </span>
                </button>
                <div className="relative rounded-[8px] shrink-0 size-[56px] overflow-hidden bg-[#ebeef7]">
                  <img
                    alt="Saunders Waterford 300 GSM"
                    className="size-full object-cover"
                    src="/assets/5f0c5.png"
                  />
                </div>
                <div className="flex-1 flex flex-col gap-[4px] min-w-0">
                  <div className="self-start bg-[#f1f3fd] border border-[#001637] flex gap-[6px] items-center px-[10px] py-[4px] rounded-full">
                    <img alt="" className="size-[14px]" src="/assets/19364.svg" />
                    <span className="font-semibold text-[11px] leading-[17px] text-[#001637] whitespace-nowrap">
                      ทดแทนที่ AI เลือก · ตรงสเปค 92%
                    </span>
                  </div>
                  <p className="font-semibold text-[13px] leading-[20px] text-[#001637]">
                    กระดาษสีน้ำ Saunders Waterford 300 GSM Cold-Pressed (50×70 cm)
                  </p>
                  <div className="flex gap-[8px] items-center w-full">
                    <span className="flex-1 font-semibold text-[12px] leading-[18px] text-[#15803d]">
                      มีของ (เหลือ 3 เล่ม)
                    </span>
                    <span className="font-bold text-[14px] leading-[21px] text-[#001637] whitespace-nowrap">
                      ฿790
                    </span>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* In State A: Arches out of stock first, then Brush; in State B: Brush then Arches (replaced) */}
          {!saundersActive && (
            <>
              <div className="bg-[#dde1ec] h-px w-full" />
              <div className="flex gap-[8px] items-center pl-[8px] pr-[16px] py-[12px] w-full">
                <div
                  role="checkbox"
                  aria-checked="false"
                  aria-disabled="true"
                  aria-label="กระดาษสีน้ำ Arches 300 GSM ไม่สามารถเลือกได้ สินค้าหมดที่ร้าน ร้านสมใจ สาขาประชาอุทิศ"
                  className="flex items-center justify-center opacity-45 shrink-0 size-[44px]"
                >
                  <div className="bg-white border-2 border-[#6b7385] rounded-[6px] size-[24px]" />
                </div>
                <div className="opacity-50 relative rounded-[8px] shrink-0 size-[56px] overflow-hidden bg-[#ebeef7]">
                  <img
                    alt="Arches 300 GSM"
                    className="size-full object-cover"
                    src="/assets/5f0c5.png"
                  />
                </div>
                <div className="flex-1 flex flex-col gap-[4px] items-start min-w-0">
                  <p className="font-semibold text-[13px] leading-[20px] text-[#5f5e5a]">
                    กระดาษสีน้ำ Arches 300 GSM Cold-Pressed (50×70 cm)
                  </p>
                  <span className="bg-[#fef2f2] px-[10px] py-[4px] rounded-full font-semibold text-[12px] leading-[18px] text-[#b91c1c]">
                    สินค้าหมดที่ร้านนี้
                  </span>
                  <button
                    type="button"
                    aria-label="เทียบของทดแทนในร้าน หรือดูร้านอื่น"
                    onClick={onGoToComparator}
                    className="flex items-center min-h-[44px] w-full text-left cursor-pointer"
                  >
                    <span className="font-semibold text-[12px] leading-[18px] text-[#001637] underline">
                      เทียบของทดแทนในร้าน / ดูร้านอื่น →
                    </span>
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Brush row */}
          <div className="bg-[#dde1ec] h-px w-full" />
          <div className="flex gap-[8px] items-center pl-[8px] pr-[16px] py-[12px] w-full">
            <button
              type="button"
              role="checkbox"
              aria-checked={cart.brushSelected}
              aria-label="เลือก พู่กันกลมขนกระรอก เบอร์ 8 จากร้าน ร้านสมใจ สาขาประชาอุทิศ"
              onClick={() => onUpdateCart({ brushSelected: !cart.brushSelected })}
              className="flex items-center justify-center shrink-0 size-[44px] cursor-pointer"
            >
              <span
                className={`flex items-center justify-center rounded-[6px] size-[24px] border-2 ${
                  cart.brushSelected
                    ? 'bg-[#001637] border-[#001637]'
                    : 'bg-white border-[#6b7385]'
                }`}
              >
                {cart.brushSelected && (
                  <img alt="" className="size-[16px]" src="/assets/e913f.svg" />
                )}
              </span>
            </button>
            <div className="relative rounded-[8px] shrink-0 size-[56px] overflow-hidden bg-[#ebeef7]">
              <img
                alt="พู่กันกลมขนกระรอก เบอร์ 8"
                className="size-full object-cover"
                src="/assets/37e51.png"
              />
            </div>
            <div className="flex-1 flex flex-col gap-[4px] min-w-0">
              <p className="font-semibold text-[13px] leading-[20px] text-[#001637]">
                พู่กันกลมขนกระรอก เบอร์ 8
              </p>
              <div className="flex gap-[8px] items-center w-full">
                <span className="flex-1 font-semibold text-[12px] leading-[18px] text-[#15803d]">
                  มีของ
                </span>
                <span className="font-bold text-[14px] leading-[21px] text-[#001637] whitespace-nowrap">
                  ฿450
                </span>
              </div>
            </div>
          </div>

          {/* In State B, Arches out of stock row moves below with "ดูตัวทดแทนอื่น →" */}
          {saundersActive && (
            <>
              <div className="bg-[#dde1ec] h-px w-full" />
              <div className="flex gap-[8px] items-center pl-[8px] pr-[16px] py-[12px] w-full">
                <div
                  role="checkbox"
                  aria-checked="false"
                  aria-disabled="true"
                  aria-label="กระดาษสีน้ำ Arches 300 GSM ไม่สามารถเลือกได้ สินค้าหมดที่ร้าน ร้านสมใจ สาขาประชาอุทิศ"
                  className="flex items-center justify-center opacity-45 shrink-0 size-[44px]"
                >
                  <div className="bg-white border-2 border-[#6b7385] rounded-[6px] size-[24px]" />
                </div>
                <div className="opacity-50 relative rounded-[8px] shrink-0 size-[56px] overflow-hidden bg-[#ebeef7]">
                  <img
                    alt="Arches 300 GSM"
                    className="size-full object-cover"
                    src="/assets/5f0c5.png"
                  />
                </div>
                <div className="flex-1 flex flex-col gap-[4px] items-start min-w-0">
                  <p className="font-semibold text-[13px] leading-[20px] text-[#5f5e5a]">
                    กระดาษสีน้ำ Arches 300 GSM Cold-Pressed (50×70 cm)
                  </p>
                  <span className="bg-[#fef2f2] px-[10px] py-[4px] rounded-full font-semibold text-[12px] leading-[18px] text-[#b91c1c]">
                    สินค้าหมดที่ร้านนี้
                  </span>
                  <button
                    type="button"
                    aria-label="ดูตัวทดแทนอื่น"
                    onClick={onGoToComparator}
                    className="flex items-center min-h-[44px] w-full text-left cursor-pointer"
                  >
                    <span className="font-semibold text-[12px] leading-[18px] text-[#001637] underline">
                      ดูตัวทดแทนอื่น →
                    </span>
                  </button>
                </div>
              </div>
            </>
          )}
        </article>
      ),
    },
    {
      id: 'atelier',
      distanceKm: 2.8,
      updatedMin: 45,
      matchCount: 1,
      render: () => (
        <article
          key="atelier"
          className="bg-white border border-[#dde1ec] drop-shadow-[0px_2px_6px_rgba(23,43,77,0.06)] flex flex-col rounded-[12px] w-full"
        >
          <div className="flex flex-col gap-[8px] p-[16px]">
            <div className="flex gap-[8px] items-center">
              <h2 className="flex-1 font-bold leading-[24px] text-[16px] text-[#001637]">
                Atelier Paperie & Fine Supplies
              </h2>
              <span className="bg-[#ebeef7] px-[10px] py-[4px] rounded-full font-semibold text-[12px] leading-[18px] text-[#001637] whitespace-nowrap">
                2.8 กม.
              </span>
            </div>
            <div className="flex gap-[6px] items-center">
              <img alt="" className="size-[8px]" src="/assets/f7a0e.svg" />
              <p className="font-semibold text-[12px] leading-[18px] text-[#15803d]">
                เชลฟ์จริงอัปเดต 45 นาทีที่แล้ว
              </p>
            </div>
            <div className="self-start bg-[#f1f3fd] border border-[#001637] px-[10px] py-[4px] rounded-full">
              <span className="font-semibold text-[12px] leading-[18px] text-[#001637] whitespace-nowrap">
                มีครบ 1/3 รายการ
              </span>
            </div>
          </div>

          <div className="bg-[#dde1ec] h-px w-full" />
          <div className="flex gap-[8px] items-center pl-[8px] pr-[16px] py-[12px] w-full">
            <button
              type="button"
              role="checkbox"
              aria-checked={cart.winsorSelected}
              aria-label="เลือก สีน้ำ Winsor & Newton จากร้าน Atelier Paperie"
              onClick={() => onUpdateCart({ winsorSelected: !cart.winsorSelected })}
              className="flex items-center justify-center shrink-0 size-[44px] cursor-pointer"
            >
              <span
                className={`flex items-center justify-center rounded-[6px] size-[24px] border-2 ${
                  cart.winsorSelected
                    ? 'bg-[#001637] border-[#001637]'
                    : 'bg-white border-[#6b7385]'
                }`}
              >
                {cart.winsorSelected && (
                  <img alt="" className="size-[16px]" src="/assets/e913f.svg" />
                )}
              </span>
            </button>
            <div className="relative rounded-[8px] shrink-0 size-[56px] overflow-hidden bg-[#ebeef7]">
              <img
                alt="สีน้ำ Winsor & Newton เกรด Artist"
                className="size-full object-cover grayscale"
                src="/assets/cdaad.png"
              />
            </div>
            <div className="flex-1 flex flex-col gap-[4px] min-w-0">
              <div className="self-start bg-[#f1f3fd] border border-[#001637] flex gap-[6px] items-center px-[10px] py-[4px] rounded-full">
                <img alt="" className="size-[14px]" src="/assets/19364.svg" />
                <span className="font-semibold text-[11px] leading-[17px] text-[#001637] whitespace-nowrap">
                  เติมเต็มรายการที่ขาดจากร้านแรก
                </span>
              </div>
              <p className="font-semibold text-[13px] leading-[20px] text-[#001637]">
                สีน้ำ Winsor & Newton เกรด Artist (14ml)
              </p>
              <div className="flex gap-[8px] items-center w-full">
                <span className="flex-1 font-semibold text-[12px] leading-[18px] text-[#15803d]">
                  มีของ (พร้อมส่ง)
                </span>
                <span className="font-bold text-[14px] leading-[21px] text-[#001637] whitespace-nowrap">
                  ฿590
                </span>
              </div>
            </div>
          </div>

          {cart.atelierExpanded && (
            <>
              <div className="bg-[#dde1ec] h-px w-full" />
              <div className="px-[16px] py-[12px] flex flex-col gap-[10px] bg-[#f9f9ff]">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-[13px] text-[#001637]">
                      กระดาษสีน้ำ Arches 300 GSM Cold-Pressed (50×70 cm)
                    </p>
                    <p className="text-[11px] text-[#15803d] font-semibold">
                      มีของ · แยกส่ง +฿45
                    </p>
                  </div>
                  <span className="font-bold text-[13px] text-[#001637]">฿850</span>
                </div>
                <div className="bg-[#dde1ec] h-px w-full" />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-[13px] text-[#001637]">
                      เทปกาวขึงกระดาษ Gummed Tape 2 นิ้ว
                    </p>
                    <p className="text-[11px] text-[#15803d] font-semibold">มีของ</p>
                  </div>
                  <span className="font-bold text-[13px] text-[#001637]">฿145</span>
                </div>
              </div>
            </>
          )}

          <div className="bg-[#dde1ec] h-px w-full" />
          <button
            type="button"
            aria-expanded={cart.atelierExpanded}
            aria-label="ดูรายการอื่นที่มีในร้านนี้"
            onClick={() => onUpdateCart({ atelierExpanded: !cart.atelierExpanded })}
            className="flex gap-[6px] h-[48px] items-center px-[16px] w-full text-left cursor-pointer"
          >
            <span className="font-semibold text-[13px] leading-[20px] text-[#001637]">
              {cart.atelierExpanded
                ? 'ซ่อนรายการอื่นในร้านนี้'
                : 'ดูรายการอื่นที่มีในร้านนี้อีก 2 รายการ'}
            </span>
            <img
              alt=""
              className={`size-[16px] transition-transform ${
                cart.atelierExpanded ? 'rotate-180' : ''
              }`}
              src="/assets/44297.svg"
            />
          </button>
        </article>
      ),
    },
  ];

  const sortedShops = [...shops].sort((a, b) => {
    if (cart.sortBy === 'nearest') return a.distanceKm - b.distanceKm;
    if (cart.sortBy === 'latest') return a.updatedMin - b.updatedMin;
    return b.matchCount - a.matchCount || a.distanceKm - b.distanceKm;
  });

  return (
    <div className="bg-[#f9f9ff] min-h-full flex flex-col justify-between">
      <div className="flex flex-col gap-[16px] pb-[24px]">
        {/* Header */}
        <header className="flex flex-col gap-[8px] pt-[8px] px-[16px]">
          <button
            type="button"
            aria-label="กลับแก้ไขสเปค"
            onClick={onBackToSpecs}
            className="flex gap-[8px] h-[44px] items-center self-start w-[150px] cursor-pointer"
          >
            <img alt="" className="size-[20px]" src="/assets/deb5d.svg" />
            <span className="font-semibold text-[13px] leading-[20px] text-[#001637]">
              กลับแก้ไขสเปค
            </span>
          </button>
          <h1 className="font-bold text-[24px] leading-[36px] text-[#001637]">
            ผลการค้นหาตามร้านค้า
          </h1>
          <div className="bg-[#ebeef7] flex gap-[8px] items-center p-[12px] rounded-[12px] w-full">
            <img alt="" className="size-[16px] shrink-0" src="/assets/d462a.svg" />
            <p className="font-semibold text-[12px] leading-[18px] text-[#001637]">
              โปรเจกต์: สีน้ำ Landscape 50×70 cm · ต้องการ 3 รายการ
            </p>
          </div>
        </header>

        {/* Express-only switch (off). Turning it on opens Express Search */}
        <button
          type="button"
          role="switch"
          aria-checked={false}
          onClick={onGoToExpress}
          className="flex gap-[12px] h-[44px] items-center px-[16px] w-full text-left cursor-pointer"
        >
          <img alt="" className="h-[24px] w-[44px] shrink-0" src="/assets/11f62.svg" />
          <span className="font-semibold text-[13px] leading-[20px] text-[#001637] whitespace-nowrap">
            เฉพาะส่งด่วน
          </span>
          <span className="font-normal text-[12px] leading-[18px] text-[#5f5e5a] whitespace-nowrap">
            · ถึงภายใน 30–60 นาที
          </span>
        </button>

        {/* Sort pills */}
        <div
          role="group"
          aria-label="เรียงลำดับร้านค้า"
          className="flex gap-[8px] items-center overflow-x-auto no-scrollbar px-[16px]"
        >
          {[
            { id: 'recommended', label: 'แนะนำ (ครบสเปคสุด)' },
            { id: 'nearest', label: 'ใกล้ฉันที่สุด' },
            { id: 'latest', label: 'อัปเดตเชลฟ์ล่าสุด' },
          ].map((pill) => {
            const active = cart.sortBy === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  onUpdateCart({ sortBy: pill.id as SearchCartState['sortBy'] })
                }
                className="flex h-[44px] items-center shrink-0 cursor-pointer"
              >
                <span
                  className={`px-[14px] py-[7px] rounded-full font-semibold text-[12px] leading-[18px] whitespace-nowrap ${
                    active
                      ? 'bg-[#001637] text-white'
                      : 'bg-[#ebeef7] border border-[#6b7385] text-[#001637]'
                  }`}
                >
                  {pill.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Shop results list */}
        <div className="flex flex-col gap-[16px] px-[16px] w-full">
          {sortedShops.map((shop) => shop.render())}
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <footer
        aria-live="polite"
        className="sticky bottom-0 z-30 bg-white border-t border-[#dde1ec] drop-shadow-[0px_-4px_6px_rgba(0,22,55,0.1)] flex gap-[12px] items-center p-[16px] w-full"
      >
        <div className="flex-1 flex flex-col gap-[2px] min-w-0">
          <p className="font-bold text-[13px] leading-[20px] text-[#001637]">
            เลือกแล้ว {selectedItemsCount} ชิ้น จาก {selectedShopsCount} ร้านค้า
          </p>
          <div className="flex flex-wrap gap-x-[6px] gap-y-[4px] items-center">
            {cartEmpty ? (
              <span
                id="cart-error"
                role="alert"
                className="bg-[#fef2f2] px-[8px] py-[2px] rounded-full font-semibold text-[11px] leading-[17px] text-[#b91c1c] whitespace-nowrap"
              >
                เลือกอย่างน้อย 1 รายการ
              </span>
            ) : all3Complete ? (
              <span className="bg-[#f0fdf4] px-[8px] py-[2px] rounded-full font-semibold text-[11px] leading-[17px] text-[#15803d] whitespace-nowrap">
                ครบ 3/3 สเปคโปรเจกต์
              </span>
            ) : (
              <span className="bg-[#fffbeb] px-[8px] py-[2px] rounded-full font-semibold text-[11px] leading-[17px] text-[#b45309] whitespace-nowrap">
                ขาด {missingSpecs.length} สเปค: {missingSpecs.join(', ')}
              </span>
            )}
            <span className="font-bold text-[12px] leading-[18px] text-[#001637] whitespace-nowrap">
              ยอดรวม ฿{totalPrice.toLocaleString('en-US')}
            </span>
          </div>
        </div>

        {!saundersActive ? (
          <button
            type="button"
            aria-label="เลือกของทดแทนกระดาษก่อนสรุป"
            onClick={onGoToComparator}
            className="bg-[#002766] flex h-[48px] items-center justify-center px-[16px] rounded-[8px] shrink-0 cursor-pointer"
          >
            <span className="font-bold text-[13px] leading-[20px] text-white whitespace-nowrap">
              เลือกของทดแทนก่อน →
            </span>
          </button>
        ) : (
          <button
            type="button"
            aria-label={`สรุปรายการและรวมส่ง ${selectedItemsCount} ชิ้น จาก ${selectedShopsCount} ร้าน ยอดรวม ${totalPrice.toLocaleString('en-US')} บาท`}
            aria-disabled={cartEmpty}
            aria-describedby={cartEmpty ? 'cart-error' : undefined}
            onClick={cartEmpty ? undefined : onGoToConfirm}
            className={`flex h-[48px] items-center justify-center px-[16px] rounded-[8px] shrink-0 ${
              cartEmpty ? 'bg-[#ebeef7] cursor-not-allowed' : 'bg-[#002766] cursor-pointer'
            }`}
          >
            <span
              className={`font-bold text-[13px] leading-[20px] whitespace-nowrap ${
                cartEmpty ? 'text-[#5f5e5a]' : 'text-white'
              }`}
            >
              สรุปรายการและรวมส่ง →
            </span>
          </button>
        )}
      </footer>
    </div>
  );
}
