import { useState } from 'react';
import { COMPARATOR_MISSING_ITEMS, EXTRA_MISSING_ITEMS } from '../data/mockData';

interface ComparatorScreenProps {
  onBack: () => void;
  onSelectSaunders: () => void;
  onSelectArchesSeparate: () => void;
  onZoomPhoto: (title: string, subtitle: string, imageSrc: string) => void;
}

export function ComparatorScreen({
  onBack,
  onSelectSaunders,
  onSelectArchesSeparate,
  onZoomPhoto,
}: ComparatorScreenProps) {
  // One missing item is open at a time. Its comparison table and AI impact summary render inside it,
  // so the impact text changes when another item is opened.
  const [openItemId, setOpenItemId] = useState<string | null>('paper');
  const [showMoreMissing, setShowMoreMissing] = useState(false);

  return (
    <div className="bg-[#f9f9ff] min-h-full flex flex-col justify-between">
      <div className="flex flex-col gap-[16px] pb-[24px]">
        {/* Header */}
        <header className="flex flex-col gap-[8px] pt-[8px] px-[16px]">
          <button
            type="button"
            aria-label="กลับหน้าร้านค้า"
            onClick={onBack}
            className="flex gap-[8px] h-[44px] items-center self-start w-[150px] cursor-pointer"
          >
            <img alt="" className="size-[20px] shrink-0" src="/assets/deb5d.svg" />
            <span className="font-semibold text-[13px] leading-[20px] text-[#001637] whitespace-nowrap">
              กลับหน้าร้านค้า
            </span>
          </button>
          <h1 className="font-bold text-[24px] leading-[36px] text-[#001637]">
            เทียบสเปคและของทดแทน
          </h1>
          <div className="bg-[#fffbeb] border border-[#b45309] flex gap-[8px] items-center p-[12px] rounded-[12px] w-full">
            <img alt="" className="size-[16px] shrink-0" src="/assets/d4505.svg" />
            <p className="flex-1 min-w-0 font-semibold text-[12px] leading-[18px] text-[#001637]">
              ขาด 4 รายการที่ร้านสมใจ สาขาประชาอุทิศ · แตะแต่ละรายการเพื่อเทียบของทดแทน
            </p>
          </div>
        </header>

        {/* Missing item accordions */}
        {COMPARATOR_MISSING_ITEMS.map((item) => {
          const isOpen = openItemId === item.id;
          return (
            <div key={item.id} className="flex flex-col gap-[12px] w-full">
              <div className="px-[16px] w-full">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`item-${item.id}-body`}
                  onClick={() => setOpenItemId(isOpen ? null : item.id)}
                  className="bg-white border border-[#dde1ec] flex gap-[12px] items-center p-[12px] rounded-[12px] w-full text-left cursor-pointer"
                >
                  <div
                    aria-hidden="true"
                    className="bg-[#ebeef7] flex items-center justify-center rounded-[8px] shrink-0 size-[48px]"
                  >
                    <span className="font-semibold text-[11px] leading-[normal] text-[#001637]">
                      {item.categoryTile}
                    </span>
                  </div>
                  <div className="flex-1 flex flex-col gap-[4px] min-w-0">
                    <div className="flex gap-[8px] items-center w-full">
                      <p className="flex-1 min-w-0 font-bold text-[13px] leading-[normal] text-[#001637]">
                        {item.requestedName}
                      </p>
                      <span className="bg-[#fef2f2] px-[10px] py-[4px] rounded-full font-bold text-[11px] leading-[normal] text-[#b91c1c] whitespace-nowrap shrink-0">
                        หมด
                      </span>
                    </div>
                    <p className="font-normal text-[12px] leading-[normal] text-[#5f5e5a]">
                      {item.summaryLine}
                    </p>
                  </div>
                  <img
                    alt=""
                    className="size-[20px] shrink-0"
                    src={isOpen ? '/assets/0fb81.svg' : '/assets/93dfd.svg'}
                  />
                </button>
              </div>

              {isOpen && (
                <div id={`item-${item.id}-body`} className="flex flex-col gap-[16px] w-full">
                  {/* Spec comparison table */}
                  <div className="px-[16px] w-full">
                    <section
                      role="table"
                      aria-label="ตารางเทียบสเปค"
                      className="relative bg-white border border-[#dde1ec] drop-shadow-[0px_2px_6px_rgba(23,43,77,0.06)] flex flex-col rounded-[12px] w-full overflow-hidden"
                    >
                      {/* Frame around the recommended (right) column */}
                      <div
                        aria-hidden="true"
                        className="absolute border-[1.5px] border-[#001637] bottom-[7px] left-[178px] pointer-events-none rounded-[12px] top-[7px] w-[178px] z-10"
                      />

                      {/* Column headers */}
                      <div role="row" className="grid grid-cols-2 gap-[12px] pb-[12px] pt-[16px] px-[16px]">
                        <div className="flex flex-col gap-[6px] min-w-0">
                          <span
                            role="columnheader"
                            className="self-start bg-[#ebeef7] px-[10px] py-[4px] rounded-full font-semibold text-[11px] leading-[17px] text-[#5f5e5a] whitespace-nowrap"
                          >
                            สินค้าที่ขาด
                          </span>
                          <div className="h-[88px] rounded-[8px] overflow-hidden bg-[#ebeef7]">
                            <img alt="" className="block size-full object-cover" src={item.requestedImage} />
                          </div>
                          <p className="font-bold text-[13px] leading-[20px] text-[#001637]">
                            {item.requestedName}
                          </p>
                          <span className="self-start bg-[#fef2f2] px-[10px] py-[4px] rounded-full font-semibold text-[11px] leading-[17px] text-[#b91c1c] whitespace-nowrap">
                            สินค้าหมด
                          </span>
                        </div>

                        <div className="flex flex-col gap-[6px] min-w-0">
                          <span
                            role="columnheader"
                            className="self-start bg-[#001637] px-[10px] py-[4px] rounded-full font-semibold text-[11px] leading-[17px] text-white whitespace-nowrap"
                          >
                            {item.matchPct}
                          </span>
                          <div className="h-[88px] rounded-[8px] overflow-hidden bg-[#ebeef7]">
                            <img alt="" className="block size-full object-cover" src={item.recommendedImage} />
                          </div>
                          <p className="font-bold text-[13px] leading-[20px] text-[#001637]">
                            {item.recommendedName}
                          </p>
                          <p className="font-semibold text-[12px] leading-[18px] text-[#15803d]">
                            {item.availability}
                          </p>
                        </div>
                      </div>

                      <div className="bg-[#dde1ec] h-px w-full" />

                      {/* Row: หลักฐานสภาพสินค้า */}
                      <div role="row" className="grid grid-cols-2 gap-[12px] px-[16px] py-[12px]">
                        <div className="flex flex-col gap-[6px] min-w-0">
                          <p role="rowheader" className="font-bold text-[11px] leading-[17px] text-[#5f5e5a]">
                            หลักฐานสภาพสินค้า
                          </p>
                          <p className="font-normal text-[12px] leading-[18px] text-[#5f5e5a]">
                            ไม่มีข้อมูล (สินค้าหมด)
                          </p>
                        </div>
                        <div className="flex flex-col gap-[6px] min-w-0">
                          {/* Crop geometry copied from the Figma shelf photo node */}
                          <div
                            aria-hidden="true"
                            className="relative h-[72px] w-full overflow-hidden rounded-[8px] bg-[#ebeef7]"
                          >
                            <img
                              alt=""
                              className="absolute h-full left-[-41.76%] max-w-none top-0 w-[183.51%]"
                              src={item.recommendedImage}
                            />
                          </div>
                          <button
                            type="button"
                            aria-label="ดูรูปเชลฟ์จริงขยาย"
                            onClick={() =>
                              onZoomPhoto(item.recommendedName, item.shelfUpdate, item.recommendedImage)
                            }
                            className="flex gap-[6px] h-[44px] w-[150px] items-center self-start cursor-pointer"
                          >
                            <img alt="" className="size-[16px] shrink-0" src="/assets/471ba.svg" />
                            <span className="font-semibold text-[12px] leading-[18px] text-[#001637] whitespace-nowrap">
                              ดูรูปขยาย
                            </span>
                          </button>
                          <div className="bg-[#f0fdf4] flex gap-[6px] items-center px-[10px] py-[5px] rounded-[8px] w-full">
                            <img alt="" className="size-[14px] shrink-0" src="/assets/55e7d.svg" />
                            <span className="flex-1 min-w-0 font-semibold text-[11px] leading-[17px] text-[#15803d]">
                              {item.shelfUpdate}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-[#dde1ec] h-px w-full" />

                      {/* Row: น้ำหนักและผิว */}
                      <div role="row" className="grid grid-cols-2 gap-[12px] px-[16px] py-[12px]">
                        <div className="flex flex-col gap-[6px] min-w-0">
                          <p role="rowheader" className="font-bold text-[11px] leading-[17px] text-[#5f5e5a]">
                            น้ำหนักและผิว
                          </p>
                          <p className="font-semibold text-[13px] leading-[20px] text-[#001637]">
                            {item.specRow1Requested}
                          </p>
                        </div>
                        <div className="flex flex-col gap-[6px] min-w-0">
                          <p className="font-semibold text-[13px] leading-[20px] text-[#001637]">
                            {item.specRow1Recommended}
                          </p>
                          <div className="bg-[#f0fdf4] flex gap-[6px] items-center px-[10px] py-[5px] rounded-[8px] w-full">
                            <img alt="" className="size-[14px] shrink-0" src="/assets/55e7d.svg" />
                            <span className="flex-1 min-w-0 font-semibold text-[11px] leading-[17px] text-[#15803d]">
                              {item.specRow1Status}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-[#dde1ec] h-px w-full" />

                      {/* Row: เนื้อกระดาษ (label comes from data, e.g. การอุ้มน้ำ for the brush) */}
                      <div role="row" className="grid grid-cols-2 gap-[12px] px-[16px] py-[12px]">
                        <div className="flex flex-col gap-[6px] min-w-0">
                          <p role="rowheader" className="font-bold text-[11px] leading-[17px] text-[#5f5e5a]">
                            {item.specRow2Label}
                          </p>
                          <p className="font-semibold text-[13px] leading-[20px] text-[#001637]">
                            {item.specRow2Requested}
                          </p>
                        </div>
                        <div className="flex flex-col gap-[6px] min-w-0">
                          <p className="font-semibold text-[13px] leading-[20px] text-[#001637]">
                            {item.specRow2Recommended}
                          </p>
                          <div className="bg-[#fffbeb] flex gap-[6px] items-center px-[10px] py-[5px] rounded-[8px] w-full">
                            <img alt="" className="size-[8px] shrink-0" src="/assets/7c1d4.svg" />
                            <span className="flex-1 min-w-0 font-semibold text-[11px] leading-[17px] text-[#b45309]">
                              {item.specRow2Status}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-[#dde1ec] h-px w-full" />

                      {/* Row: ราคาและค่าส่ง */}
                      <div role="row" className="grid grid-cols-2 gap-[12px] px-[16px] py-[12px]">
                        <div className="flex flex-col gap-[6px] min-w-0">
                          <p role="rowheader" className="font-bold text-[11px] leading-[17px] text-[#5f5e5a]">
                            ราคาและค่าส่ง
                          </p>
                          <p className="font-bold text-[16px] leading-[24px] text-[#5f5e5a]">
                            {item.priceRequested}
                          </p>
                        </div>
                        <div className="flex flex-col gap-[6px] min-w-0">
                          <p className="font-bold text-[16px] leading-[24px] text-[#001637]">
                            {item.priceRecommended}
                          </p>
                          <div className="bg-[#f0fdf4] flex gap-[6px] items-center px-[10px] py-[5px] rounded-[8px] w-full">
                            <img alt="" className="size-[14px] shrink-0" src="/assets/55e7d.svg" />
                            <span className="flex-1 min-w-0 font-semibold text-[11px] leading-[17px] text-[#15803d]">
                              {item.deliveryTag}
                            </span>
                          </div>
                        </div>
                      </div>
                    </section>
                  </div>

                  {/* AI artwork impact summary */}
                  <div className="px-[16px] w-full">
                    <section
                      aria-live="polite"
                      className="bg-[#f9f9ff] border-l-[3px] border-solid border-[#172b4d] flex flex-col gap-[12px] items-start overflow-clip pl-[20px] pr-[16px] py-[16px] rounded-[12px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] w-full"
                    >
                      <div className="flex gap-[8px] items-center w-full">
                        <img alt="" className="size-[20px] shrink-0" src="/assets/da3fa.svg" />
                        <h2 className="flex-1 min-w-0 font-bold text-[15px] leading-[23px] text-[#001637]">
                          AI วิเคราะห์ผลกระทบต่อชิ้นงานของคุณ
                        </h2>
                      </div>
                      <p className="font-normal text-[11px] leading-[17px] text-[#5f5e5a] w-full">
                        โปรเจกต์: สีน้ำ Landscape 50×70 cm · เทคนิคเปียกบนเปียก
                      </p>
                      <p className="font-normal text-[13px] leading-[20px] text-[#001637] w-full">
                        {item.impactSummary}
                      </p>
                      <div className="flex gap-[8px] items-start text-[13px] leading-[20px] text-[#001637] w-full">
                        <span className="font-bold whitespace-nowrap">•</span>
                        <div className="flex flex-col gap-[2px] flex-1 min-w-0">
                          <p className="font-bold">{item.impactTipTitle}</p>
                          <p className="font-normal">{item.impactTipBody}</p>
                        </div>
                      </div>
                    </section>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {/* Show more missing items */}
        <div className="px-[16px] w-full flex flex-col gap-[10px]">
          {showMoreMissing &&
            EXTRA_MISSING_ITEMS.map((extra) => (
              <div
                key={extra.id}
                className="bg-white border border-[#dde1ec] flex gap-[12px] items-center p-[12px] rounded-[12px] w-full"
              >
                <div
                  aria-hidden="true"
                  className="bg-[#ebeef7] flex items-center justify-center rounded-[8px] shrink-0 size-[48px]"
                >
                  <span className="font-semibold text-[11px] leading-[normal] text-[#001637]">
                    {extra.categoryTile}
                  </span>
                </div>
                <div className="flex-1 flex flex-col gap-[4px] min-w-0">
                  <div className="flex gap-[8px] items-center w-full">
                    <p className="flex-1 min-w-0 font-bold text-[13px] leading-[normal] text-[#001637]">
                      {extra.requestedName}
                    </p>
                    <span className="bg-[#fef2f2] px-[10px] py-[4px] rounded-full font-bold text-[11px] leading-[normal] text-[#b91c1c] whitespace-nowrap shrink-0">
                      หมด
                    </span>
                  </div>
                  <p className="font-normal text-[12px] leading-[normal] text-[#5f5e5a]">
                    {extra.summaryLine}
                  </p>
                </div>
              </div>
            ))}

          <button
            type="button"
            aria-expanded={showMoreMissing}
            onClick={() => setShowMoreMissing((prev) => !prev)}
            className="border-[1.5px] border-[#6b7385] flex gap-[8px] h-[44px] items-center justify-center px-[16px] py-[10px] rounded-full w-full cursor-pointer"
          >
            <span className="font-semibold text-[13px] leading-[normal] text-[#001637] whitespace-nowrap">
              {showMoreMissing ? 'ซ่อนรายการเพิ่มเติม' : 'ดูเพิ่มอีก 2 รายการที่ขาด'}
            </span>
            <img
              alt=""
              className={`size-[20px] shrink-0 transition-transform ${showMoreMissing ? 'rotate-180' : ''}`}
              src="/assets/e39ab.svg"
            />
          </button>
        </div>
      </div>

      {/* Sticky action bar */}
      <footer className="sticky bottom-0 z-30 bg-white border-t border-[#dde1ec] drop-shadow-[0px_-4px_6px_rgba(0,22,55,0.1)] flex flex-col gap-[8px] p-[16px] w-full">
        <button
          type="button"
          aria-label="สั่งยี่ห้อเดิมแยกจากร้านอื่น บวกค่าส่ง 45 บาท"
          onClick={onSelectArchesSeparate}
          className="bg-white border-[1.5px] border-[#6b7385] flex h-[44px] items-center justify-center px-[12px] rounded-[8px] w-full cursor-pointer"
        >
          <span className="font-semibold text-[13px] leading-[20px] text-[#001637] whitespace-nowrap">
            สั่งยี่ห้อเดิมแยกจากร้านอื่น (+ค่าส่ง ฿45)
          </span>
        </button>
        <button
          type="button"
          aria-label="เลือก Saunders Waterford และรวมส่งกับร้านสมใจ 790 บาท"
          onClick={onSelectSaunders}
          className="bg-[#001637] flex h-[48px] items-center justify-center px-[12px] rounded-[8px] w-full cursor-pointer"
        >
          <span className="font-bold text-[13px] leading-[20px] text-white whitespace-nowrap">
            เลือกตัวนี้และรวมส่งกับร้านสมใจ (฿790)
          </span>
        </button>
      </footer>
    </div>
  );
}
