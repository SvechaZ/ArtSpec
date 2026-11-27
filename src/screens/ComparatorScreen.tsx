import { Fragment, useState } from 'react';
import { COMPARATOR_COMPACT_ITEMS, COMPARATOR_PAPER_ITEM } from '../data/mockData';
import { CompactMissingItem, ComparatorSourceData } from '../types';

type SourceTab = 'substitute' | 'original';

interface ComparatorScreenProps {
  onBack: () => void;
  onSelectSaunders: () => void;
  onSelectArchesSeparate: () => void;
  onZoomPhoto: (title: string, subtitle: string, imageSrc: string) => void;
  onOutOfScope: () => void;
}

interface AccordionHeaderProps {
  id: string;
  categoryTile: string;
  requestedName: string;
  summaryLine: string;
  isOpen: boolean;
  onToggle: () => void;
}

function AccordionHeader({
  id,
  categoryTile,
  requestedName,
  summaryLine,
  isOpen,
  onToggle,
}: AccordionHeaderProps) {
  return (
    <div className="px-[16px] w-full">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`item-${id}-body`}
        onClick={onToggle}
        className="bg-white border border-[#dde1ec] flex gap-[12px] items-center p-[12px] rounded-[12px] w-full text-left cursor-pointer"
      >
        <div
          aria-hidden="true"
          className="bg-[#ebeef7] flex items-center justify-center rounded-[8px] shrink-0 size-[48px]"
        >
          <span className="font-semibold text-[11px] leading-[normal] text-[#001637]">
            {categoryTile}
          </span>
        </div>
        <div className="flex-1 flex flex-col gap-[4px] min-w-0">
          <div className="flex gap-[8px] items-center w-full">
            <p className="flex-1 min-w-0 font-bold text-[13px] leading-[normal] text-[#001637]">
              {requestedName}
            </p>
            <span className="bg-[#fef2f2] px-[10px] py-[4px] rounded-full font-bold text-[11px] leading-[normal] text-[#b91c1c] whitespace-nowrap shrink-0">
              หมด
            </span>
          </div>
          <p className="font-normal text-[12px] leading-[normal] text-[#5f5e5a]">{summaryLine}</p>
        </div>
        <img
          alt=""
          className="size-[20px] shrink-0"
          src={isOpen ? '/assets/0fb81.svg' : '/assets/93dfd.svg'}
        />
      </button>
    </div>
  );
}

interface SourceSwitcherProps {
  onSelectSubstitute: () => void;
}

// Shown while the original brand (tab 2) is selected
function SourceSwitcher({ onSelectSubstitute }: SourceSwitcherProps) {
  return (
    <div role="tablist" aria-label="สลับแหล่งทดแทน" className="flex flex-col gap-[8px] px-[16px] w-full">
      <button
        type="button"
        role="tab"
        aria-selected={false}
        onClick={onSelectSubstitute}
        className="bg-white border-[1.5px] border-[#6b7385] flex items-center justify-center min-h-[44px] px-[16px] py-[10px] rounded-full w-full cursor-pointer"
      >
        <span className="flex-1 font-semibold text-[13px] leading-[20px] text-[#001637] text-center">
          ทดแทนในร้านสมใจ (ประหยัดค่าส่งเพิ่ม)
        </span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={true}
        className="bg-[#001637] flex items-center justify-center min-h-[44px] px-[16px] py-[10px] rounded-full w-full"
      >
        <span className="flex-1 font-semibold text-[13px] leading-[20px] text-white text-center">
          ยี่ห้อเดิมที่ร้านอื่น (+2.8 กม.)
        </span>
      </button>
    </div>
  );
}

interface SpecTableProps {
  ariaLabel: string;
  requestedName: string;
  requestedImage: string;
  data: ComparatorSourceData;
  onZoomPhoto: (title: string, subtitle: string, imageSrc: string) => void;
}

function SpecTable({
  ariaLabel,
  requestedName,
  requestedImage,
  data,
  onZoomPhoto,
}: SpecTableProps) {
  const row2Verified = data.specRow2Tone === 'verified';
  const deliveryVerified = data.deliveryTone === 'verified';

  return (
    <div className="px-[16px] w-full">
      <section
        role="table"
        aria-label={ariaLabel}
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
              <img alt="" className="block size-full object-cover" src={requestedImage} />
            </div>
            <p className="font-bold text-[13px] leading-[20px] text-[#001637]">{requestedName}</p>
            <span className="self-start bg-[#fef2f2] px-[10px] py-[4px] rounded-full font-semibold text-[11px] leading-[17px] text-[#b91c1c] whitespace-nowrap">
              สินค้าหมด
            </span>
          </div>

          <div className="flex flex-col gap-[6px] min-w-0">
            <span
              role="columnheader"
              className="self-start bg-[#001637] px-[10px] py-[4px] rounded-full font-semibold text-[11px] leading-[17px] text-white whitespace-nowrap"
            >
              {data.matchPct}
            </span>
            <div className="h-[88px] rounded-[8px] overflow-hidden bg-[#ebeef7]">
              <img alt="" className="block size-full object-cover" src={data.recommendedImage} />
            </div>
            <p className="font-bold text-[13px] leading-[20px] text-[#001637]">
              {data.recommendedName}
            </p>
            <p className="font-semibold text-[12px] leading-[18px] text-[#15803d]">
              {data.availability}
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
                src={data.shelfImage}
              />
            </div>
            <button
              type="button"
              aria-label="ดูรูปเชลฟ์จริงขยาย"
              onClick={() => onZoomPhoto(data.recommendedName, data.shelfUpdate, data.shelfImage)}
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
                {data.shelfUpdate}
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
              {data.specRow1Requested}
            </p>
          </div>
          <div className="flex flex-col gap-[6px] min-w-0">
            <p className="font-semibold text-[13px] leading-[20px] text-[#001637]">
              {data.specRow1Recommended}
            </p>
            <div className="bg-[#f0fdf4] flex gap-[6px] items-center px-[10px] py-[5px] rounded-[8px] w-full">
              <img alt="" className="size-[14px] shrink-0" src="/assets/55e7d.svg" />
              <span className="flex-1 min-w-0 font-semibold text-[11px] leading-[17px] text-[#15803d]">
                {data.specRow1Status}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-[#dde1ec] h-px w-full" />

        {/* Row: เนื้อกระดาษ */}
        <div role="row" className="grid grid-cols-2 gap-[12px] px-[16px] py-[12px]">
          <div className="flex flex-col gap-[6px] min-w-0">
            <p role="rowheader" className="font-bold text-[11px] leading-[17px] text-[#5f5e5a]">
              {data.specRow2Label}
            </p>
            <p className="font-semibold text-[13px] leading-[20px] text-[#001637]">
              {data.specRow2Requested}
            </p>
          </div>
          <div className="flex flex-col gap-[6px] min-w-0">
            <p className="font-semibold text-[13px] leading-[20px] text-[#001637]">
              {data.specRow2Recommended}
            </p>
            <div
              className={`flex gap-[6px] items-center px-[10px] py-[5px] rounded-[8px] w-full ${
                row2Verified ? 'bg-[#f0fdf4]' : 'bg-[#fffbeb]'
              }`}
            >
              <img
                alt=""
                className="size-[8px] shrink-0"
                src={row2Verified ? '/assets/eda0c.svg' : '/assets/7c1d4.svg'}
              />
              <span
                className={`flex-1 min-w-0 font-semibold text-[11px] leading-[17px] ${
                  row2Verified ? 'text-[#15803d]' : 'text-[#b45309]'
                }`}
              >
                {data.specRow2Status}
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
              {data.priceRequested}
            </p>
          </div>
          <div className="flex flex-col gap-[6px] min-w-0">
            <p className="font-bold text-[16px] leading-[24px] text-[#001637]">
              {data.priceRecommended}
            </p>
            <div
              className={`flex gap-[6px] items-center px-[10px] py-[5px] rounded-[8px] w-full ${
                deliveryVerified ? 'bg-[#f0fdf4]' : 'bg-[#fffbeb]'
              }`}
            >
              {/* The Figma icon asset for the warning tag is empty, so the warning dot marks it instead */}
              {deliveryVerified ? (
                <img alt="" className="size-[14px] shrink-0" src="/assets/55e7d.svg" />
              ) : (
                <img alt="" className="size-[8px] shrink-0" src="/assets/7c1d4.svg" />
              )}
              <span
                className={`flex-1 min-w-0 font-semibold text-[11px] leading-[17px] ${
                  deliveryVerified ? 'text-[#15803d]' : 'text-[#b45309]'
                }`}
              >
                {data.deliveryTag}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

interface ImpactSummaryProps {
  data: ComparatorSourceData;
  tinted: boolean;
}

function ImpactSummary({ data, tinted }: ImpactSummaryProps) {
  return (
    <div className="px-[16px] w-full">
      <section
        aria-live="polite"
        className={`flex flex-col gap-[12px] items-start overflow-clip pl-[20px] pr-[16px] py-[16px] rounded-[12px] w-full ${
          tinted
            ? 'relative bg-[#f1f3fd]'
            : 'bg-[#f9f9ff] border-l-[3px] border-solid border-[#172b4d] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]'
        }`}
      >
        {tinted && (
          <div
            aria-hidden="true"
            className="absolute bg-[#001637] bottom-[32px] left-0 top-0 w-[4px]"
          />
        )}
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
          {data.impactSummary}
        </p>
        <div className="flex gap-[8px] items-start text-[13px] leading-[20px] text-[#001637] w-full">
          <span className="font-bold whitespace-nowrap">•</span>
          <div className="flex flex-col gap-[2px] flex-1 min-w-0">
            <p className="font-bold">{data.impactTipTitle}</p>
            <p className="font-normal">{data.impactTipBody}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

interface CompactCardProps {
  item: CompactMissingItem;
  onSelect: () => void;
}

function CompactCard({ item, onSelect }: CompactCardProps) {
  return (
    <div id={`item-${item.id}-body`} className="px-[16px] w-full">
      <div className="bg-white border border-[#dde1ec] flex flex-col gap-[12px] p-[16px] rounded-[12px] w-full">
        <div className="flex gap-[12px] items-start font-semibold text-[11px] leading-[normal] text-[#5f5e5a] w-full">
          <p className="flex-1 min-w-0">ที่ขาด</p>
          <p className="flex-1 min-w-0">AI แนะนำ</p>
        </div>
        <div className="flex gap-[12px] items-start font-bold text-[13px] leading-[normal] text-[#001637] w-full">
          <p className="flex-1 min-w-0">{item.requestedName}</p>
          <p className="flex-1 min-w-0">{item.recommendedName}</p>
        </div>
        <div className="flex gap-[8px] items-center w-full">
          <span className="bg-[#001637] px-[10px] py-[4px] rounded-full font-bold text-[11px] leading-[normal] text-white whitespace-nowrap">
            {item.matchPct}
          </span>
          <p className="flex-1 min-w-0 font-semibold text-[12px] leading-[normal] text-[#15803d]">
            {item.availability}
          </p>
        </div>
        {item.rows.map((row) => (
          <Fragment key={row.label}>
            <div className="bg-[#dde1ec] h-px w-full" />
            <p className="font-semibold text-[11px] leading-[normal] text-[#5f5e5a] whitespace-nowrap">
              {row.label}
            </p>
            <div className="flex gap-[12px] items-start text-[13px] leading-[normal] text-[#001637] w-full">
              <p className="flex-1 min-w-0 font-normal">{row.requested}</p>
              <p className="flex-1 min-w-0 font-semibold">{row.recommended}</p>
            </div>
          </Fragment>
        ))}
        <div className="bg-[#f1f3fd] flex items-start px-[12px] py-[10px] rounded-[8px] w-full">
          <p className="flex-1 min-w-0 font-normal text-[12px] leading-[normal] text-[#001637]">
            {item.note}
          </p>
        </div>
        <button
          type="button"
          aria-label={`เลือก ${item.recommendedName}`}
          onClick={onSelect}
          className="bg-[#001637] flex h-[48px] items-center justify-center rounded-[8px] w-full cursor-pointer"
        >
          <span className="font-semibold text-[14px] leading-[normal] text-white whitespace-nowrap">
            เลือกตัวนี้แทน
          </span>
        </button>
      </div>
    </div>
  );
}

export function ComparatorScreen({
  onBack,
  onSelectSaunders,
  onSelectArchesSeparate,
  onZoomPhoto,
  onOutOfScope,
}: ComparatorScreenProps) {
  // Each missing item opens and closes on its own; the paper item starts open.
  const [openIds, setOpenIds] = useState<string[]>([COMPARATOR_PAPER_ITEM.id]);
  const [showMoreMissing, setShowMoreMissing] = useState(false);
  const [source, setSource] = useState<SourceTab>('substitute');

  const toggleItem = (id: string) =>
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const paper = COMPARATOR_PAPER_ITEM;
  const paperOpen = openIds.includes(paper.id);
  const isOriginal = source === 'original';
  const paperData = isOriginal ? paper.original : paper.substitute;

  const [brushItem, ...moreItems] = COMPARATOR_COMPACT_ITEMS;
  const renderCompactItem = (item: CompactMissingItem) => (
    <div key={item.id} className="flex flex-col gap-[12px] w-full">
      <AccordionHeader
        id={item.id}
        categoryTile={item.categoryTile}
        requestedName={item.requestedName}
        summaryLine={item.summaryLine}
        isOpen={openIds.includes(item.id)}
        onToggle={() => toggleItem(item.id)}
      />
      {openIds.includes(item.id) && <CompactCard item={item} onSelect={onOutOfScope} />}
    </div>
  );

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

        {/* Item 1: paper (full comparison, switches between the two sources) */}
        <div className="flex flex-col gap-[12px] w-full">
          <AccordionHeader
            id={paper.id}
            categoryTile={paper.categoryTile}
            requestedName={paper.requestedName}
            summaryLine={paper.summaryLine}
            isOpen={paperOpen}
            onToggle={() => toggleItem(paper.id)}
          />
          {paperOpen && (
            <div id={`item-${paper.id}-body`} className="flex flex-col gap-[16px] w-full">
              {isOriginal && <SourceSwitcher onSelectSubstitute={() => setSource('substitute')} />}
              <SpecTable
                ariaLabel={isOriginal ? 'ตารางเทียบยี่ห้อเดิมจากร้านอื่น' : 'ตารางเทียบสเปค'}
                requestedName={paper.requestedName}
                requestedImage={paper.requestedImage}
                data={paperData}
                onZoomPhoto={onZoomPhoto}
              />
              <ImpactSummary data={paperData} tinted={isOriginal} />
            </div>
          )}
        </div>

        {/* Item 2 */}
        {renderCompactItem(brushItem)}

        {/* Items 3-4 */}
        {showMoreMissing ? (
          <>
            {moreItems.map(renderCompactItem)}
            <div className="px-[16px] w-full">
              <button
                type="button"
                aria-expanded={true}
                onClick={() => setShowMoreMissing(false)}
                className="border-[1.5px] border-[#6b7385] flex gap-[8px] h-[44px] items-center justify-center px-[16px] py-[10px] rounded-full w-full cursor-pointer"
              >
                <span className="font-semibold text-[13px] leading-[normal] text-[#001637] whitespace-nowrap">
                  แสดงน้อยลง
                </span>
                <img alt="" className="size-[20px] shrink-0" src="/assets/de91b.svg" />
              </button>
            </div>
          </>
        ) : (
          <div className="px-[16px] w-full">
            <button
              type="button"
              aria-expanded={false}
              onClick={() => setShowMoreMissing(true)}
              className="border-[1.5px] border-[#6b7385] flex gap-[8px] h-[44px] items-center justify-center px-[16px] py-[10px] rounded-full w-full cursor-pointer"
            >
              <span className="font-semibold text-[13px] leading-[normal] text-[#001637] whitespace-nowrap">
                ดูเพิ่มอีก 2 รายการที่ขาด
              </span>
              <img alt="" className="size-[20px] shrink-0" src="/assets/e39ab.svg" />
            </button>
          </div>
        )}
      </div>

      {/* Sticky action bar (follows the selected source) */}
      <footer className="sticky bottom-0 z-30 bg-white border-t border-[#dde1ec] drop-shadow-[0px_-4px_6px_rgba(0,22,55,0.1)] flex flex-col gap-[8px] p-[16px] w-full">
        {isOriginal ? (
          <>
            <button
              type="button"
              aria-label="กลับไปใช้ของทดแทน Saunders Waterford ที่ร้านสมใจ 790 บาท"
              onClick={() => setSource('substitute')}
              className="bg-white border-[1.5px] border-[#6b7385] flex h-[44px] items-center justify-center px-[12px] rounded-[8px] w-full cursor-pointer"
            >
              <span className="font-semibold text-[13px] leading-[20px] text-[#001637] whitespace-nowrap">
                กลับไปใช้ของทดแทนในร้านสมใจ (฿790)
              </span>
            </button>
            <button
              type="button"
              aria-label="สั่ง Arches Aquarelle จาก Atelier Paperie 850 บาท บวกค่าส่ง 45 บาท"
              onClick={onSelectArchesSeparate}
              className="bg-[#001637] flex h-[48px] items-center justify-center px-[12px] rounded-[8px] w-full cursor-pointer"
            >
              <span className="font-bold text-[13px] leading-[20px] text-white whitespace-nowrap">
                สั่ง Arches จาก Atelier Paperie (฿850 + ส่ง ฿45)
              </span>
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              aria-label="สั่งยี่ห้อเดิมแยกจากร้านอื่น บวกค่าส่ง 45 บาท"
              onClick={() => setSource('original')}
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
          </>
        )}
      </footer>
    </div>
  );
}
