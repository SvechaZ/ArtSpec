import { useState } from 'react';
import { ExpressSelection } from '../types';

interface ExpressSearchScreenProps {
  onBack: () => void;
  onTurnOffExpress: () => void;
  onCheckout: (selection: ExpressSelection) => void;
  onOutOfScope: () => void;
}

// Figures from the Figma "Express Search — ส่งด่วนพิเศษ" frame.
const SOMJAI = { etaMin: 18, fee: 35, updatedAgo: '18 นาทีที่แล้ว' };
const ATELIER = { etaMin: 28, fee: 30, updatedAgo: '25 นาทีที่แล้ว' };
// Single-store options arrive later than the relay. A store shows when its ETA fits the chosen window.
const SINGLE_STORES = [
  {
    id: 'ladprao',
    name: 'ร้านศิลปะลาดพร้าว',
    distanceKm: '3.4',
    updatedAgo: '40 นาทีที่แล้ว',
    etaMin: 38,
    fee: 55,
    total: 1780,
  },
  {
    id: 'ratchada',
    name: 'อาร์ตคอร์เนอร์ รัชดา',
    distanceKm: '5.1',
    updatedAgo: '1 ชม. ที่แล้ว',
    etaMin: 52,
    fee: 60,
    total: 1720,
  },
];
const PRICES = { saunders: 790, brush: 450, winsor: 590 };
const WINDOW_OPTIONS = [30, 45, 60] as const;

interface ItemCheckboxProps {
  checked: boolean;
  label: string;
  onToggle: () => void;
}

function ItemCheckbox({ checked, label, onToggle }: ItemCheckboxProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={onToggle}
      className="flex items-center justify-center shrink-0 size-[44px] cursor-pointer"
    >
      <span
        className={`flex items-center justify-center rounded-[6px] size-[24px] border-2 ${
          checked ? 'bg-[#001637] border-[#001637]' : 'bg-white border-[#6b7385]'
        }`}
      >
        {checked && <img alt="" className="size-[16px]" src="/assets/e913f.svg" />}
      </span>
    </button>
  );
}

interface ItemRowProps {
  checked: boolean;
  checkboxLabel: string;
  onToggle: () => void;
  thumbSrc: string;
  grayscale?: boolean;
  tag?: string;
  name: string;
  status: string;
  price: number;
}

function ItemRow({
  checked,
  checkboxLabel,
  onToggle,
  thumbSrc,
  grayscale = false,
  tag,
  name,
  status,
  price,
}: ItemRowProps) {
  return (
    <div className="flex gap-[8px] items-center pl-[8px] pr-[16px] py-[12px] w-full">
      <ItemCheckbox checked={checked} label={checkboxLabel} onToggle={onToggle} />
      <div className="relative rounded-[8px] shrink-0 size-[56px] overflow-hidden bg-[#ebeef7]">
        <img
          alt=""
          className={`size-full object-cover ${grayscale ? 'grayscale' : ''}`}
          src={thumbSrc}
        />
      </div>
      <div className="flex-1 flex flex-col gap-[4px] min-w-0">
        {tag && (
          <div className="self-start bg-[#f1f3fd] border border-[#001637] flex gap-[6px] items-center px-[10px] py-[4px] rounded-full">
            <img alt="" className="size-[14px]" src="/assets/19364.svg" />
            <span className="font-semibold text-[11px] leading-[17px] text-[#001637] whitespace-nowrap">
              {tag}
            </span>
          </div>
        )}
        <p className="font-semibold text-[13px] leading-[20px] text-[#001637]">{name}</p>
        <div className="flex gap-[8px] items-center w-full">
          <span className="flex-1 font-semibold text-[12px] leading-[18px] text-[#15803d]">
            {status}
          </span>
          <span className="font-bold text-[14px] leading-[21px] text-[#001637] whitespace-nowrap">
            ฿{price}
          </span>
        </div>
      </div>
    </div>
  );
}

interface ShopCardHeaderProps {
  name: string;
  distanceKm: string;
  updatedAgo: string;
  etaMin: number;
  fee: number;
  matchLabel: string;
  matchFilled?: boolean;
}

function ShopCardHeader({
  name,
  distanceKm,
  updatedAgo,
  etaMin,
  fee,
  matchLabel,
  matchFilled = false,
}: ShopCardHeaderProps) {
  return (
    <div className="flex flex-col gap-[8px] p-[16px]">
      <div className="flex gap-[8px] items-center">
        <h2 className="flex-1 font-bold leading-[24px] text-[16px] text-[#001637]">{name}</h2>
        <span className="bg-[#ebeef7] px-[10px] py-[4px] rounded-full font-semibold text-[12px] leading-[18px] text-[#001637] whitespace-nowrap">
          {`${distanceKm} กม.`}
        </span>
      </div>
      <div className="flex gap-[6px] items-center">
        <img alt="" className="size-[8px]" src="/assets/f7a0e.svg" />
        <p className="font-semibold text-[12px] leading-[18px] text-[#15803d]">
          {`เชลฟ์จริงอัปเดต ${updatedAgo}`}
        </p>
      </div>
      <div className="flex flex-wrap gap-[6px]">
        <span className="bg-[#001637] px-[10px] py-[4px] rounded-full font-semibold text-[12px] leading-[15px] text-white whitespace-nowrap">
          {`ถึงใน ~${etaMin} นาที`}
        </span>
        <span className="bg-[#ebeef7] px-[10px] py-[4px] rounded-full font-semibold text-[12px] leading-[15px] text-[#001637] whitespace-nowrap">
          {`ค่าส่งด่วน ฿${fee}`}
        </span>
        <span className="bg-[#f0fdf4] px-[10px] py-[4px] rounded-full font-semibold text-[12px] leading-[15px] text-[#15803d] whitespace-nowrap">
          พร้อมส่ง · ไรเดอร์แพ็กพิเศษรับได้
        </span>
      </div>
      <span
        className={`self-start px-[10px] py-[4px] rounded-full font-semibold text-[12px] leading-[18px] text-[#001637] whitespace-nowrap ${
          matchFilled ? 'bg-[#f59e0b]' : 'bg-[#f1f3fd] border border-[#001637]'
        }`}
      >
        {matchLabel}
      </span>
    </div>
  );
}

export function ExpressSearchScreen({
  onBack,
  onTurnOffExpress,
  onCheckout,
  onOutOfScope,
}: ExpressSearchScreenProps) {
  const [selection, setSelection] = useState<ExpressSelection>({
    saunders: true,
    brush: true,
    winsor: true,
  });
  const [windowMin, setWindowMin] = useState<(typeof WINDOW_OPTIONS)[number]>(45);

  const toggle = (key: keyof ExpressSelection) =>
    setSelection((prev) => ({ ...prev, [key]: !prev[key] }));

  const somjaiCount = (selection.saunders ? 1 : 0) + (selection.brush ? 1 : 0);
  const atelierCount = selection.winsor ? 1 : 0;
  const itemCount = somjaiCount + atelierCount;
  const shopCount = (somjaiCount > 0 ? 1 : 0) + (atelierCount > 0 ? 1 : 0);
  const itemsTotal =
    (selection.saunders ? PRICES.saunders : 0) +
    (selection.brush ? PRICES.brush : 0) +
    (selection.winsor ? PRICES.winsor : 0);
  const expressFee = (somjaiCount > 0 ? SOMJAI.fee : 0) + (atelierCount > 0 ? ATELIER.fee : 0);
  const etaMin = Math.max(
    somjaiCount > 0 ? SOMJAI.etaMin : 0,
    atelierCount > 0 ? ATELIER.etaMin : 0
  );

  const missingSpecs: string[] = [];
  if (!selection.saunders) missingSpecs.push('กระดาษ');
  if (!selection.brush) missingSpecs.push('พู่กัน');
  if (!selection.winsor) missingSpecs.push('สีน้ำ');

  const visibleSingleStores = SINGLE_STORES.filter((store) => store.etaMin <= windowMin);

  return (
    <div className="bg-[#f9f9ff] min-h-full flex flex-col justify-between">
      <div className="flex flex-col gap-[16px] pb-[24px]">
        {/* Header */}
        <header className="flex flex-col gap-[8px] pt-[8px] px-[16px]">
          <button
            type="button"
            aria-label="กลับหน้าแรก"
            onClick={onBack}
            className="flex gap-[8px] h-[44px] items-center self-start w-[150px] cursor-pointer"
          >
            <img alt="" className="size-[20px]" src="/assets/deb5d.svg" />
            <span className="font-semibold text-[13px] leading-[20px] text-[#001637]">
              กลับหน้าแรก
            </span>
          </button>
          <h1 className="font-bold text-[24px] leading-[36px] text-[#001637]">ส่งด่วนพิเศษ</h1>
          <button
            type="button"
            onClick={onOutOfScope}
            className="bg-[#ebeef7] flex gap-[8px] items-center p-[12px] rounded-[12px] w-full text-left cursor-pointer"
          >
            <img alt="" className="size-[16px] shrink-0" src="/assets/5fc4f.svg" />
            <span className="flex-1 min-w-0 font-semibold text-[12px] leading-[18px] text-[#001637]">
              ส่งที่: สตูดิโอคณะสถาปัตย์ฯ (มจธ.)
            </span>
            <span className="font-semibold text-[12px] leading-[18px] text-[#001637] underline whitespace-nowrap">
              เปลี่ยน
            </span>
          </button>
        </header>

        {/* Express-only switch */}
        <button
          type="button"
          role="switch"
          aria-checked={true}
          onClick={onTurnOffExpress}
          className="flex gap-[12px] h-[44px] items-center px-[16px] w-full text-left cursor-pointer"
        >
          <img alt="" className="h-[24px] w-[44px] shrink-0" src="/assets/8d74c.svg" />
          <span className="font-semibold text-[13px] leading-[20px] text-[#001637] whitespace-nowrap">
            เฉพาะส่งด่วน
          </span>
        </button>

        {/* Delivery window */}
        <div
          role="radiogroup"
          aria-label="เวลาที่ต้องการได้ของ"
          className="flex gap-[8px] items-start overflow-x-auto no-scrollbar px-[16px]"
        >
          {WINDOW_OPTIONS.map((minutes) => {
            const active = windowMin === minutes;
            return (
              <button
                key={minutes}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setWindowMin(minutes)}
                className="flex h-[44px] items-center shrink-0 cursor-pointer"
              >
                <span
                  className={`px-[14px] py-[7px] rounded-full font-semibold text-[12px] leading-[18px] whitespace-nowrap ${
                    active
                      ? 'bg-[#001637] text-white'
                      : 'bg-[#ebeef7] border border-[#6b7385] text-[#001637]'
                  }`}
                >
                  {`ภายใน ${minutes} นาที`}
                </span>
              </button>
            );
          })}
        </div>

        <p className="px-[16px] font-semibold text-[12px] leading-[15px] text-[#5f5e5a]">
          เรียงตามเวลาที่ถึงเร็วที่สุด · เฉพาะร้านที่ไรเดอร์แพ็กพิเศษรับได้
        </p>

        {/* Results */}
        <div className="flex flex-col gap-[16px] px-[16px] w-full">
          <p className="font-bold text-[13px] leading-[16px] text-[#001637]">
            {`ชุดส่งด่วนแนะนำ · Studio Relay รวมส่ง 2 ร้าน ไรเดอร์คนเดียว ถึง ~${ATELIER.etaMin} นาที`}
          </p>

          {/* Relay stop 1: Somjai */}
          <article className="bg-white border border-[#dde1ec] drop-shadow-[0px_2px_6px_rgba(23,43,77,0.06)] flex flex-col rounded-[12px] w-full">
            <ShopCardHeader
              name="ร้านสมใจ สาขาประชาอุทิศ"
              distanceKm="1.2"
              updatedAgo={SOMJAI.updatedAgo}
              etaMin={SOMJAI.etaMin}
              fee={SOMJAI.fee}
              matchLabel="มีครบ 2/3 รายการ"
              matchFilled
            />
            <div className="bg-[#dde1ec] h-px w-full" />
            <ItemRow
              checked={selection.saunders}
              checkboxLabel="เลือก กระดาษสีน้ำ Saunders Waterford 300 GSM จากร้าน ร้านสมใจ สาขาประชาอุทิศ"
              onToggle={() => toggle('saunders')}
              thumbSrc="/assets/5f0c5.png"
              tag="ทดแทนที่ AI เลือก · ตรงสเปค 92%"
              name="กระดาษสีน้ำ Saunders Waterford 300 GSM Cold-Pressed (50×70 cm)"
              status="มีของ (เหลือ 3 เล่ม)"
              price={PRICES.saunders}
            />
            <div className="bg-[#dde1ec] h-px w-full" />
            <ItemRow
              checked={selection.brush}
              checkboxLabel="เลือก พู่กันกลมขนกระรอก เบอร์ 8 จากร้าน ร้านสมใจ สาขาประชาอุทิศ"
              onToggle={() => toggle('brush')}
              thumbSrc="/assets/37e51.png"
              name="พู่กันกลมขนกระรอก เบอร์ 8"
              status="มีของ"
              price={PRICES.brush}
            />
          </article>

          {/* Relay stop 2: Atelier Paperie */}
          <article className="bg-white border border-[#dde1ec] drop-shadow-[0px_2px_6px_rgba(23,43,77,0.06)] flex flex-col rounded-[12px] w-full">
            <ShopCardHeader
              name="Atelier Paperie & Fine Supplies"
              distanceKm="2.8"
              updatedAgo={ATELIER.updatedAgo}
              etaMin={ATELIER.etaMin}
              fee={ATELIER.fee}
              matchLabel="มีครบ 1/3 รายการ"
            />
            <div className="bg-[#dde1ec] h-px w-full" />
            <ItemRow
              checked={selection.winsor}
              checkboxLabel="เลือก สีน้ำ Winsor & Newton จากร้าน Atelier Paperie"
              onToggle={() => toggle('winsor')}
              thumbSrc="/assets/cdaad.png"
              grayscale
              tag="เติมเต็มรายการที่ขาดจากร้านแรก"
              name="สีน้ำ Winsor & Newton เกรด Artist (14ml)"
              status="มีของ (พร้อมส่ง)"
              price={PRICES.winsor}
            />
          </article>

          {/* Single-store alternative */}
          {visibleSingleStores.length > 0 && (
            <>
              <p className="font-bold text-[13px] leading-[16px] text-[#001637]">
                ตัวเลือกร้านเดียว (ส่งช้ากว่า ไม่ต้องรวมส่ง)
              </p>
              {visibleSingleStores.map((store) => (
                <article
                  key={store.id}
                  className="bg-white border border-[#dde1ec] drop-shadow-[0px_2px_6px_rgba(23,43,77,0.06)] flex flex-col rounded-[12px] w-full"
                >
                  <ShopCardHeader
                    name={store.name}
                    distanceKm={store.distanceKm}
                    updatedAgo={store.updatedAgo}
                    etaMin={store.etaMin}
                    fee={store.fee}
                    matchLabel="มีครบ 3/3 รายการ"
                  />
                  <div className="flex flex-col gap-[12px] pb-[16px] px-[16px]">
                    <p className="font-semibold text-[13px] leading-[16px] text-[#001637]">
                      {`ครบ 3 ชิ้นในร้านเดียว: กระดาษ Saunders · พู่กัน เบอร์ 8 · สีน้ำ Winsor & Newton ไม่ต้องรวมส่งหลายร้าน · รวม ฿${store.total.toLocaleString('en-US')}`}
                    </p>
                    <button
                      type="button"
                      aria-label="สั่งร้านนี้ร้านเดียว"
                      onClick={onOutOfScope}
                      className="bg-white border-[1.5px] border-[#6b7385] flex h-[44px] items-center justify-center rounded-full w-full cursor-pointer"
                    >
                      <span className="font-semibold text-[13px] leading-[20px] text-[#001637] whitespace-nowrap">
                        สลับมาสั่งร้านนี้ร้านเดียว
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </>
          )}
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <footer
        aria-live="polite"
        className="sticky bottom-0 z-30 bg-white border-t border-[#dde1ec] drop-shadow-[0px_-4px_6px_rgba(0,22,55,0.1)] flex gap-[12px] items-center p-[16px] w-full"
      >
        <div className="flex-1 flex flex-col gap-[2px] min-w-0">
          <p className="font-bold text-[13px] leading-[20px] text-[#001637]">
            {`${itemCount} ชิ้น · ${shopCount} ร้าน${etaMin > 0 ? ` · ถึง ~${etaMin} นาที` : ''}`}
          </p>
          <div className="flex flex-wrap gap-x-[6px] gap-y-[4px] items-center">
            {missingSpecs.length === 0 ? (
              <span className="bg-[#f0fdf4] px-[8px] py-[2px] rounded-full font-semibold text-[11px] leading-[17px] text-[#15803d] whitespace-nowrap">
                ครบทุกสเปค
              </span>
            ) : (
              <span className="bg-[#fffbeb] px-[8px] py-[2px] rounded-full font-semibold text-[11px] leading-[17px] text-[#b45309] whitespace-nowrap">
                {`ขาด ${missingSpecs.length} สเปค: ${missingSpecs.join(', ')}`}
              </span>
            )}
            <span className="font-bold text-[12px] leading-[18px] text-[#001637] whitespace-nowrap">
              {`ยอดรวม ฿${(itemsTotal + expressFee).toLocaleString('en-US')} (รวมส่งด่วน ฿${expressFee})`}
            </span>
          </div>
        </div>
        <button
          type="button"
          aria-label="สรุปรายการส่งด่วนและไปยืนยัน"
          disabled={itemCount === 0}
          onClick={() => onCheckout(selection)}
          className="bg-[#002766] flex h-[48px] items-center justify-center px-[16px] rounded-[8px] shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
        >
          <span className="font-bold text-[13px] leading-[20px] text-white whitespace-nowrap">
            สรุปรายการส่งด่วน →
          </span>
        </button>
      </footer>
    </div>
  );
}
