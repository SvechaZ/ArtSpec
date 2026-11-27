import { useState } from 'react';
import { ReportRecord } from '../types';

interface ReportIssueScreenProps {
  onBack: () => void;
  onSubmitReport: (report: ReportRecord) => void;
}

const REPORTABLE_ITEMS = [
  {
    id: 'saunders',
    name: 'กระดาษสีน้ำ Saunders Waterford 300 GSM',
    meta: 'ร้านสมใจ · ฿790',
    ariaLabel: 'เลือก กระดาษสีน้ำ Saunders Waterford จากร้านสมใจ เพื่อแจ้งปัญหา',
  },
  {
    id: 'brush',
    name: 'พู่กันกลมขนกระรอก เบอร์ 8',
    meta: 'ร้านสมใจ · ฿450',
    ariaLabel: 'เลือก พู่กันกลมขนกระรอก จากร้านสมใจ เพื่อแจ้งปัญหา',
  },
  {
    id: 'winsor',
    name: 'สีน้ำ Winsor & Newton เกรด Artist (14ml)',
    meta: 'Atelier Paperie · ฿590',
    ariaLabel: 'เลือก สีน้ำ Winsor & Newton จากร้าน Atelier Paperie เพื่อแจ้งปัญหา',
  },
];

const ISSUE_TYPES = [
  'สเปคไม่ตรงที่สั่ง',
  'พัสดุชำรุด / เสียหาย',
  'ได้ของไม่ครบ',
  'สภาพไม่ตรงรูปเชลฟ์',
  'อื่นๆ',
];

const RESOLUTIONS = ['เปลี่ยนสินค้า', 'คืนเงิน', 'ให้ร้านติดต่อกลับ'];

// Module scope keeps the counter across visits to this screen. Mock reports already use
// '#RP-2291', so generated ids start after it.
let nextReportNumber = 2292;

function createReportId(): string {
  const id = `#RP-${String(nextReportNumber).padStart(4, '0')}`;
  nextReportNumber += 1;
  return id;
}

export function ReportIssueScreen({ onBack, onSubmitReport }: ReportIssueScreenProps) {
  const [selectedItems, setSelectedItems] = useState<string[]>([
    'กระดาษสีน้ำ Saunders Waterford 300 GSM',
  ]);
  const [issueType, setIssueType] = useState<string>('สเปคไม่ตรงที่สั่ง');
  const [details, setDetails] = useState<string>(
    'กระดาษที่ได้ผิวเรียบกว่าที่ระบุ ไม่ใช่ Cold-Pressed ตามที่สั่ง'
  );
  const [hasPhoto, setHasPhoto] = useState<boolean>(true);
  const [resolution, setResolution] = useState<string>('เปลี่ยนสินค้า');
  const [itemsError, setItemsError] = useState<boolean>(false);

  const toggleItem = (name: string) => {
    setSelectedItems((prev) => {
      const next = prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name];
      if (next.length > 0) setItemsError(false);
      return next;
    });
  };

  const handleSubmit = () => {
    if (selectedItems.length === 0) {
      setItemsError(true);
      return;
    }
    setItemsError(false);
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    onSubmitReport({
      id: createReportId(),
      submittedAt: `ส่งเมื่อ วันนี้ · ${hh}:${mm} น.`,
      statusLabel: '● รอร้านตรวจสอบ',
      items: selectedItems,
      issueType,
      resolution,
      details: details.trim() || 'ไม่ได้ระบุเพิ่มเติม',
      hasPhoto,
      orderRef: '#AS-8842 · ร้านสมใจ',
    });
  };

  return (
    <div className="bg-[#f9f9ff] min-h-full flex flex-col justify-between">
      <div className="flex flex-col gap-[16px] pb-[24px]">
        {/* Header */}
        <header className="flex flex-col gap-[8px] pt-[8px] px-[16px]">
          <button
            type="button"
            aria-label="กลับ"
            onClick={onBack}
            className="flex gap-[8px] h-[44px] items-center w-[150px] cursor-pointer"
          >
            <img alt="" className="size-[20px]" src="/assets/043a0.svg" />
            <span className="font-semibold text-[13px] leading-[20px] text-[#001637]">กลับ</span>
          </button>
          <h1 className="font-bold text-[24px] leading-[36px] text-[#001637]">
            แจ้งปัญหาพัสดุ / สเปคไม่ตรง
          </h1>
          <div className="bg-[#ebeef7] flex items-start p-[12px] rounded-[12px] w-full">
            <p className="font-semibold text-[12px] leading-[18px] text-[#001637]">
              Order #AS-8842 · ส่งมอบแล้ว 17:47 น.
            </p>
          </div>
        </header>

        {/* Step 1: Select items */}
        <div className="px-[16px] w-full">
          <section className="bg-white border border-[#dde1ec] drop-shadow-[0px_2px_6px_rgba(23,43,77,0.06)] flex flex-col gap-[4px] p-[16px] rounded-[12px] w-full">
            <div className="flex gap-[8px] items-center">
              <div className="bg-[#001637] flex items-center justify-center rounded-full shrink-0 size-[24px]">
                <span className="font-bold text-[12px] text-white">1</span>
              </div>
              <h2 className="font-bold text-[15px] leading-[23px] text-[#001637]">
                เลือกรายการที่มีปัญหา
              </h2>
            </div>

            {REPORTABLE_ITEMS.map((item) => {
              const checked = selectedItems.includes(item.name);
              return (
                <button
                  key={item.id}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  aria-label={item.ariaLabel}
                  onClick={() => toggleItem(item.name)}
                  className="flex gap-[8px] items-center w-full text-left cursor-pointer"
                >
                  <div className="flex items-center justify-center shrink-0 size-[44px]">
                    <span
                      className={`flex items-center justify-center rounded-[6px] size-[24px] border-2 ${
                        checked
                          ? 'bg-[#001637] border-[#001637]'
                          : 'bg-white border-[#6b7385]'
                      }`}
                    >
                      {checked && <img alt="" className="size-[16px]" src="/assets/e913f.svg" />}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-[13px] leading-[20px] text-[#001637]">
                      {item.name}
                    </p>
                    <p className="text-[11px] leading-[17px] text-[#5f5e5a]">{item.meta}</p>
                  </div>
                </button>
              );
            })}

            {itemsError && (
              <div
                id="report-items-error"
                role="alert"
                className="bg-[#fef2f2] flex gap-[8px] items-center p-[10px] rounded-[8px] mt-[4px] w-full"
              >
                <img alt="" className="size-[18px] shrink-0" src="/assets/2e088.svg" />
                <p className="font-semibold text-[12px] text-[#b91c1c]">
                  กรุณาเลือกรายการที่มีปัญหาอย่างน้อย 1 รายการ
                </p>
              </div>
            )}
          </section>
        </div>

        {/* Step 2: Issue type */}
        <div className="px-[16px] w-full">
          <section
            role="radiogroup"
            aria-label="ประเภทปัญหา"
            className="bg-white border border-[#dde1ec] drop-shadow-[0px_2px_6px_rgba(23,43,77,0.06)] flex flex-col gap-[4px] p-[16px] rounded-[12px] w-full"
          >
            <div className="flex gap-[8px] items-center">
              <div className="bg-[#001637] flex items-center justify-center rounded-full shrink-0 size-[24px]">
                <span className="font-bold text-[12px] text-white">2</span>
              </div>
              <h2 className="font-bold text-[15px] leading-[23px] text-[#001637]">ประเภทปัญหา</h2>
            </div>

            {ISSUE_TYPES.map((type) => {
              const selected = issueType === type;
              return (
                <button
                  key={type}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  aria-label={type}
                  onClick={() => setIssueType(type)}
                  className={`flex gap-[8px] items-center pr-[12px] rounded-[8px] w-full text-left cursor-pointer ${
                    selected ? 'bg-[#f1f3fd]' : 'bg-transparent'
                  }`}
                >
                  <div className="flex items-center justify-center shrink-0 size-[44px]">
                    {selected ? (
                      <img alt="" className="size-[22px]" src="/assets/acb9b.svg" />
                    ) : (
                      <span className="bg-white border-2 border-[#6b7385] rounded-full size-[22px]" />
                    )}
                  </div>
                  <span
                    className={`flex-1 text-[13px] leading-[20px] text-[#001637] ${
                      selected ? 'font-bold' : 'font-semibold'
                    }`}
                  >
                    {type}
                  </span>
                </button>
              );
            })}
          </section>
        </div>

        {/* Step 3: Details & Evidence */}
        <div className="px-[16px] w-full">
          <section className="bg-white border border-[#dde1ec] drop-shadow-[0px_2px_6px_rgba(23,43,77,0.06)] flex flex-col gap-[10px] p-[16px] rounded-[12px] w-full">
            <div className="flex gap-[8px] items-center">
              <div className="bg-[#001637] flex items-center justify-center rounded-full shrink-0 size-[24px]">
                <span className="font-bold text-[12px] text-white">3</span>
              </div>
              <h2 className="font-bold text-[15px] leading-[23px] text-[#001637]">
                รายละเอียดและหลักฐาน
              </h2>
            </div>

            <label
              htmlFor="report-details-input"
              className="font-semibold text-[12px] leading-[18px] text-[#001637]"
            >
              อธิบายปัญหา
            </label>
            <textarea
              id="report-details-input"
              aria-label="รายละเอียดปัญหา"
              maxLength={500}
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="อธิบายอาการหรือสเปคที่ไม่ตรง..."
              className="bg-white border border-[#6b7385] min-h-[88px] p-[12px] rounded-[8px] text-[13px] leading-[20px] text-[#001637] w-full resize-none"
            />
            <p className="text-[11px] leading-[17px] text-[#5f5e5a] text-right">
              {details.length} / 500
            </p>

            <div className="flex gap-[12px] items-center w-full">
              <button
                type="button"
                aria-label="แนบรูปหลักฐาน"
                onClick={() => setHasPhoto(true)}
                className="bg-white border-[1.5px] border-[#6b7385] flex gap-[8px] h-[48px] items-center justify-center px-[14px] rounded-[8px] cursor-pointer"
              >
                <img alt="" className="size-[18px]" src="/assets/20957.svg" />
                <span className="font-semibold text-[13px] leading-[20px] text-[#001637]">
                  แนบรูปหลักฐาน
                </span>
              </button>

              {hasPhoto && (
                <>
                  <div className="rounded-[8px] size-[64px] overflow-hidden bg-[#ebeef7] shrink-0">
                    <img
                      alt="รูปหลักฐาน"
                      className="size-full object-cover"
                      src="/assets/5f0c5.png"
                    />
                  </div>
                  <button
                    type="button"
                    aria-label="ลบรูปหลักฐาน"
                    onClick={() => setHasPhoto(false)}
                    className="flex items-center justify-center shrink-0 size-[44px] cursor-pointer"
                  >
                    <img alt="" className="size-[18px]" src="/assets/018d1.svg" />
                  </button>
                </>
              )}
            </div>
          </section>
        </div>

        {/* AI spec comparison */}
        {hasPhoto && (
          <div className="px-[16px] w-full">
            <section
              aria-live="polite"
              className="bg-[#f1f3fd] border-[1.5px] border-[#001637] flex flex-col gap-[8px] p-[16px] rounded-[12px] w-full"
            >
              <div className="flex gap-[8px] items-center">
                <img alt="" className="size-[20px] shrink-0" src="/assets/da3fa.svg" />
                <h2 className="font-bold text-[14px] leading-[21px] text-[#001637]">
                  AI ช่วยเทียบสเปคจากรูปที่แนบ
                </h2>
              </div>
              <p className="text-[12px] leading-[18px] text-[#001637]">
                เทียบกับสเปคที่สั่ง (300 GSM · Cold-Pressed): พบพื้นผิวเรียบกว่าที่ระบุ แนะนำให้เลือก
                &quot;เปลี่ยนสินค้า&quot; หรือ &quot;คืนเงิน&quot; (ตัวอย่างผลวิเคราะห์)
              </p>
            </section>
          </div>
        )}

        {/* Step 4: Desired resolution */}
        <div className="px-[16px] w-full">
          <section
            role="radiogroup"
            aria-label="ต้องการให้ดำเนินการ"
            className="bg-white border border-[#dde1ec] drop-shadow-[0px_2px_6px_rgba(23,43,77,0.06)] flex flex-col gap-[4px] p-[16px] rounded-[12px] w-full"
          >
            <div className="flex gap-[8px] items-center">
              <div className="bg-[#001637] flex items-center justify-center rounded-full shrink-0 size-[24px]">
                <span className="font-bold text-[12px] text-white">4</span>
              </div>
              <h2 className="font-bold text-[15px] leading-[23px] text-[#001637]">
                ต้องการให้ดำเนินการ
              </h2>
            </div>

            {RESOLUTIONS.map((res) => {
              const selected = resolution === res;
              return (
                <button
                  key={res}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  aria-label={res}
                  onClick={() => setResolution(res)}
                  className={`flex gap-[8px] items-center pr-[12px] rounded-[8px] w-full text-left cursor-pointer ${
                    selected ? 'bg-[#f1f3fd]' : 'bg-transparent'
                  }`}
                >
                  <div className="flex items-center justify-center shrink-0 size-[44px]">
                    {selected ? (
                      <img alt="" className="size-[22px]" src="/assets/a843a.svg" />
                    ) : (
                      <span className="bg-white border-2 border-[#6b7385] rounded-full size-[22px]" />
                    )}
                  </div>
                  <span
                    className={`flex-1 text-[13px] leading-[20px] text-[#001637] ${
                      selected ? 'font-bold' : 'font-semibold'
                    }`}
                  >
                    {res}
                  </span>
                </button>
              );
            })}
          </section>
        </div>
      </div>

      {/* Sticky Submit CTA */}
      <div className="sticky bottom-0 z-20 bg-white border-t border-[#dde1ec] drop-shadow-[0px_-4px_6px_rgba(0,22,55,0.1)] p-[16px] w-full">
        <button
          type="button"
          aria-label="ส่งเรื่องแจ้งปัญหา"
          aria-describedby={itemsError ? 'report-items-error' : undefined}
          onClick={handleSubmit}
          className="bg-[#001637] flex h-[48px] items-center justify-center rounded-[8px] w-full cursor-pointer"
        >
          <span className="font-bold text-[13px] leading-[20px] text-white">
            ส่งเรื่องแจ้งปัญหา
          </span>
        </button>
      </div>
    </div>
  );
}
