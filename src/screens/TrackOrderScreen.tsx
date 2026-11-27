import { useEffect, useState } from 'react';

interface TrackOrderScreenProps {
  delivered: boolean;
  onMarkDelivered: () => void;
  onBackHome: () => void;
  onReportIssue: () => void;
  onOutOfScope: () => void;
}

export function TrackOrderScreen({
  delivered,
  onMarkDelivered,
  onBackHome,
  onReportIssue,
  onOutOfScope,
}: TrackOrderScreenProps) {
  const [orderExpanded, setOrderExpanded] = useState(false);
  const [rating, setRating] = useState<number>(0);

  // Switch from active to delivered after 6 s (Figma annotation)
  useEffect(() => {
    if (delivered) return;
    const timer = window.setTimeout(() => {
      onMarkDelivered();
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [delivered, onMarkDelivered]);

  return (
    <div className="bg-[#f9f9ff] min-h-full flex flex-col justify-between relative">
      <div className="flex flex-col gap-[16px] pb-[24px]">
        {/* Header */}
        <header className="flex flex-col gap-[8px] pt-[8px] px-[16px] relative">
          <div className="flex items-center justify-between w-full">
            <button
              type="button"
              aria-label="กลับหน้าหลัก"
              onClick={onBackHome}
              className="flex gap-[8px] h-[44px] items-center w-[150px] cursor-pointer"
            >
              <img
                alt=""
                className="size-[20px]"
                src={delivered ? '/assets/043a0.svg' : '/assets/deb5d.svg'}
              />
              <span className="font-semibold text-[13px] leading-[20px] text-[#001637]">
                กลับหน้าหลัก
              </span>
            </button>

            {!delivered && (
              <button
                type="button"
                onClick={onMarkDelivered}
                className="bg-white border border-dashed border-[#6b7385] flex h-[36px] items-center px-[12px] rounded-full cursor-pointer"
              >
                <span className="font-semibold text-[11px] text-[#5f5e5a] whitespace-nowrap">
                  จำลอง: ไรเดอร์ส่งถึงแล้ว →
                </span>
              </button>
            )}
          </div>

          <h1 className="font-bold text-[24px] leading-[36px] text-[#001637]">
            ติดตามคำสั่งซื้อแบบรวมส่ง
          </h1>

          <div className="flex flex-wrap gap-[8px] items-center">
            <span className="font-semibold text-[12px] leading-[18px] text-[#5f5e5a]">
              Order #AS-8842
            </span>
            <div
              aria-live="polite"
              className="bg-[#f0fdf4] flex gap-[6px] items-center px-[10px] py-[6px] rounded-full"
            >
              <img alt="" className="size-[8px]" src="/assets/f7a0e.svg" />
              <span className="font-semibold text-[12px] leading-[18px] text-[#15803d]">
                {delivered ? 'ส่งมอบสำเร็จ 17:47 น.' : 'ถึงภายใน 17:45 น. (อีก 18 นาที)'}
              </span>
            </div>
          </div>
        </header>

        {/* Delivered success banner */}
        {delivered && (
          <div className="px-[16px] w-full">
            <section
              aria-live="polite"
              className="bg-[#f0fdf4] border border-[#15803d] drop-shadow-[0px_2px_6px_rgba(23,43,77,0.06)] flex flex-col gap-[8px] items-center p-[20px] rounded-[12px] w-full"
            >
              <div className="bg-[#15803d] flex items-center justify-center rounded-full size-[56px]">
                <img alt="" className="size-[30px]" src="/assets/055e1.svg" />
              </div>
              <h2 className="font-bold text-[20px] leading-[30px] text-[#15803d] text-center">
                ส่งมอบสำเร็จ
              </h2>
              <p className="text-[13px] leading-[20px] text-[#001637] text-center">
                คุณได้รับวัสดุครบ 3 รายการ จาก 2 ร้านค้า ที่สตูดิโอคณะสถาปัตยกรรมศาสตร์และการออกแบบ
                (มจธ.) เวลา 17:47 น.
              </p>
            </section>
          </div>
        )}

        {/* Route map */}
        <div className="px-[16px] w-full">
          <div
            role="img"
            aria-label={
              delivered
                ? 'แผนที่เส้นทาง: ไรเดอร์รับของครบ 2 ร้าน และส่งถึงสตูดิโอ มจธ. แล้ว'
                : 'แผนที่เส้นทาง: รับของร้านสมใจ และ Atelier Paperie แล้ว ไรเดอร์กำลังไปสตูดิโอ มจธ. ห่าง 1.4 กม.'
            }
            className="bg-[#ebeef7] border border-[#dde1ec] h-[180px] overflow-hidden relative rounded-[12px] w-full"
          >
            {/* Roads */}
            <img
              alt=""
              className="absolute h-[60px] left-[-6px] top-[114px] w-[190px]"
              src="/assets/72af5.svg"
            />
            <img
              alt=""
              className="absolute h-[188px] left-[65px] top-[-5px] w-[8px]"
              src="/assets/313b7.svg"
            />
            <img
              alt=""
              className="absolute h-[8px] left-[-5px] top-[35px] w-[366px]"
              src="/assets/cc919.svg"
            />
            <img
              alt=""
              className="absolute h-[190px] left-[224px] top-[-6px] w-[10px]"
              src="/assets/2fe32.svg"
            />
            <img
              alt=""
              className="absolute h-[98px] left-[145px] top-[55px] w-[216px]"
              src="/assets/baa62.svg"
            />

            {/* Route lines */}
            {delivered ? (
              <img
                alt=""
                className="absolute h-[86px] left-[41px] top-[53px] w-[282px]"
                src="/assets/22eb5.svg"
              />
            ) : (
              <>
                <img
                  alt=""
                  className="absolute h-[62px] left-[41px] top-[77px] w-[210px]"
                  src="/assets/310da.svg"
                />
                <img
                  alt=""
                  className="absolute h-[48px] left-[247px] top-[53px] w-[76px]"
                  src="/assets/b795c.svg"
                />
              </>
            )}

            {/* Pins */}
            <div className="absolute bg-[#15803d] border-2 border-white left-[29px] rounded-full size-[28px] top-[123px] flex items-center justify-center">
              <img alt="" className="size-[16px]" src="/assets/c7e69.svg" />
            </div>
            <div className="absolute bg-[#15803d] border-2 border-white left-[115px] rounded-full size-[28px] top-[65px] flex items-center justify-center">
              <img alt="" className="size-[16px]" src="/assets/c7e69.svg" />
            </div>

            {delivered ? (
              <div className="absolute bg-[#15803d] border-2 border-white left-[307px] rounded-full size-[28px] top-[41px] flex items-center justify-center">
                <img alt="" className="size-[16px]" src="/assets/755ac.svg" />
              </div>
            ) : (
              <>
                <div className="absolute bg-white border-[2.5px] border-[#001637] left-[307px] rounded-full size-[28px] top-[41px] flex items-center justify-center">
                  <img alt="" className="size-[16px]" src="/assets/91686.svg" />
                </div>
                <img
                  alt=""
                  className="absolute left-[227px] size-[44px] top-[77px]"
                  src="/assets/675b5.svg"
                />
                <div className="absolute bg-[#001637] border-[2.5px] border-white left-[233px] rounded-full size-[32px] top-[83px] flex items-center justify-center">
                  <img alt="" className="size-[18px]" src="/assets/efa97.svg" />
                </div>
              </>
            )}

            {/* Labels */}
            <div className="absolute bg-white border border-[#6b7385] left-[59px] flex items-center px-[8px] py-[3px] rounded-full top-[149px]">
              <span className="font-semibold text-[10px] leading-[15px] text-[#001637] whitespace-nowrap">
                ร้านที่ 1: ร้านสมใจ
              </span>
            </div>
            <div className="absolute bg-white border border-[#6b7385] left-[99px] flex items-center px-[8px] py-[3px] rounded-full top-[43px]">
              <span className="font-semibold text-[10px] leading-[15px] text-[#001637] whitespace-nowrap">
                ร้านที่ 2: Atelier Paperie
              </span>
            </div>
            {!delivered && (
              <div className="absolute bg-white border border-[#6b7385] left-[225px] flex items-center px-[8px] py-[3px] rounded-full top-[123px]">
                <span className="font-semibold text-[10px] leading-[15px] text-[#001637] whitespace-nowrap">
                  ไรเดอร์
                </span>
              </div>
            )}
            <div className="absolute bg-white border border-[#6b7385] left-[223px] flex items-center px-[8px] py-[3px] rounded-full top-[11px]">
              <span className="font-semibold text-[10px] leading-[15px] text-[#001637] whitespace-nowrap">
                จุดส่ง: สตูดิโอ มจธ.
              </span>
            </div>
          </div>
        </div>

        {/* AI-matched rider & cargo card (shown in active state) */}
        {!delivered && (
          <div className="px-[16px] w-full">
            <div className="bg-white border border-[#dde1ec] drop-shadow-[0px_2px_6px_rgba(23,43,77,0.06)] flex flex-col gap-[12px] p-[16px] rounded-[12px] w-full">
              <div className="flex gap-[12px] items-center w-full">
                <div className="bg-[#ebeef7] flex items-center justify-center rounded-full shrink-0 size-[48px]">
                  <img alt="" className="size-[24px]" src="/assets/fc7c9.svg" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-[14px] leading-[21px] text-[#001637]">คุณสมชาย</p>
                  <p className="text-[12px] leading-[18px] text-[#5f5e5a]">ทะเบียน 4กฆ-8842</p>
                </div>
                <button
                  type="button"
                  aria-label="โทรหาไรเดอร์ คุณสมชาย"
                  onClick={onOutOfScope}
                  className="bg-[#ebeef7] flex items-center justify-center rounded-full shrink-0 size-[44px] cursor-pointer"
                >
                  <img alt="" className="size-[20px]" src="/assets/45338.svg" />
                </button>
                <button
                  type="button"
                  aria-label="แชตกับไรเดอร์ คุณสมชาย"
                  onClick={onOutOfScope}
                  className="bg-[#ebeef7] flex items-center justify-center rounded-full shrink-0 size-[44px] cursor-pointer"
                >
                  <img alt="" className="size-[20px]" src="/assets/2418e.svg" />
                </button>
              </div>
              <div className="bg-[#f1f3fd] border border-[#001637] flex gap-[6px] items-center px-[10px] py-[6px] rounded-[8px] w-full">
                <img alt="" className="size-[14px] shrink-0" src="/assets/23d3e.svg" />
                <p className="font-semibold text-[11px] leading-[17px] text-[#001637]">
                  กล่องท้าย Flat-Bed 60×80 cm · รองรับเฟรมไม่ม้วน
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Multi-Stop Relay Stepper */}
        <div className="px-[16px] w-full">
          <section
            aria-live="polite"
            className="bg-white border border-[#dde1ec] drop-shadow-[0px_2px_6px_rgba(23,43,77,0.06)] flex flex-col gap-[12px] p-[16px] rounded-[12px] w-full"
          >
            <h2 className="font-bold text-[16px] leading-[24px] text-[#001637]">
              สถานะการรับและจัดส่งวัสดุ (Multi-Stop Relay)
            </h2>

            <div role="list" className="flex flex-col w-full">
              {/* Step 1 */}
              <div role="listitem" className="flex gap-[12px] items-stretch w-full">
                <div className="flex flex-col gap-[4px] items-center w-[28px] shrink-0">
                  <div className="bg-[#15803d] rounded-full size-[28px] flex items-center justify-center shrink-0">
                    <img alt="" className="size-[16px]" src="/assets/7ee31.svg" />
                  </div>
                  <div className="bg-[#15803d] flex-1 w-[3px] rounded-[2px]" />
                </div>
                <div className="flex-1 flex flex-col gap-[4px] pb-[16px]">
                  <span className="font-bold text-[11px] leading-[17px] text-[#15803d]">
                    เสร็จแล้ว
                  </span>
                  <p className="font-bold text-[14px] leading-[21px] text-[#001637]">
                    รับของร้านที่ 1 (ตรวจเช็กสภาพแล้ว)
                  </p>
                  <p className="text-[12px] leading-[18px] text-[#5f5e5a]">
                    ร้านสมใจ สาขาประชาอุทิศ · 17:12 น.
                  </p>
                  {!delivered && (
                    <div className="bg-[#f0fdf4] flex gap-[8px] items-center p-[8px] rounded-[8px]">
                      <img
                        alt="ภาพตรวจเช็ก"
                        className="rounded-[8px] size-[48px] object-cover shrink-0"
                        src="/assets/5f0c5.png"
                      />
                      <div className="flex gap-[6px] items-start flex-1">
                        <img alt="" className="size-[14px] shrink-0" src="/assets/868f8.svg" />
                        <p className="font-semibold text-[11px] leading-[17px] text-[#15803d]">
                          ตรวจเช็กกระดาษ 300 GSM ตรงสเปค · แพ็กแผ่นเรียบกันพับ
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Step 2 */}
              <div role="listitem" className="flex gap-[12px] items-stretch w-full">
                <div className="flex flex-col gap-[4px] items-center w-[28px] shrink-0">
                  <div className="bg-[#15803d] rounded-full size-[28px] flex items-center justify-center shrink-0">
                    <img alt="" className="size-[16px]" src="/assets/7ee31.svg" />
                  </div>
                  <div className="bg-[#15803d] flex-1 w-[3px] rounded-[2px]" />
                </div>
                <div className="flex-1 flex flex-col gap-[4px] pb-[16px]">
                  <span className="font-bold text-[11px] leading-[17px] text-[#15803d]">
                    เสร็จแล้ว
                  </span>
                  <p className="font-bold text-[14px] leading-[21px] text-[#001637]">
                    รับของร้านที่ 2 (แพ็กกันกระแทกแล้ว)
                  </p>
                  <p className="text-[12px] leading-[18px] text-[#5f5e5a]">
                    Atelier Paperie & Fine Supplies · 17:24 น.
                  </p>
                  {!delivered && (
                    <div className="bg-[#f0fdf4] flex gap-[8px] items-center p-[8px] rounded-[8px]">
                      <img
                        alt="ภาพตรวจเช็ก"
                        className="rounded-[8px] size-[48px] object-cover grayscale shrink-0"
                        src="/assets/cdaad.png"
                      />
                      <div className="flex gap-[6px] items-start flex-1">
                        <img alt="" className="size-[14px] shrink-0" src="/assets/868f8.svg" />
                        <p className="font-semibold text-[11px] leading-[17px] text-[#15803d]">
                          สีน้ำ 14ml ซีลกันรั่ว · ห่อบับเบิลกันกระแทกเรียบร้อย
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Step 3 */}
              <div
                role="listitem"
                aria-current={!delivered ? 'step' : undefined}
                className="flex gap-[12px] items-stretch w-full"
              >
                <div className="flex flex-col gap-[4px] items-center w-[28px] shrink-0">
                  {delivered ? (
                    <div className="bg-[#15803d] rounded-full size-[28px] flex items-center justify-center shrink-0">
                      <img alt="" className="size-[16px]" src="/assets/7ee31.svg" />
                    </div>
                  ) : (
                    <img alt="" className="size-[28px] shrink-0" src="/assets/d18b9.svg" />
                  )}
                  <div
                    className={`flex-1 w-[3px] rounded-[2px] ${
                      delivered ? 'bg-[#15803d]' : 'bg-[#6b7385]'
                    }`}
                  />
                </div>
                <div className="flex-1 flex flex-col gap-[4px] pb-[16px]">
                  <span
                    className={`font-bold text-[11px] leading-[17px] ${
                      delivered ? 'text-[#15803d]' : 'text-[#001637]'
                    }`}
                  >
                    {delivered ? 'เสร็จแล้ว' : 'กำลังดำเนินการ'}
                  </span>
                  <p className="font-bold text-[14px] leading-[21px] text-[#001637]">
                    {delivered ? 'นำส่งถึงสตูดิโอแล้ว' : 'กำลังนำส่งถึงคุณ'}
                  </p>
                  <p className="text-[12px] leading-[18px] text-[#5f5e5a]">
                    {delivered
                      ? 'สตูดิโอคณะสถาปัตยกรรมศาสตร์และการออกแบบ (มจธ.) · 17:46 น.'
                      : 'กำลังเดินทางสู่ สตูดิโอคณะสถาปัตยกรรมศาสตร์และการออกแบบ (มจธ.) · ห่างอีก 1.4 กม.'}
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div
                role="listitem"
                aria-current={delivered ? 'step' : undefined}
                className="flex gap-[12px] items-stretch w-full"
              >
                <div className="flex flex-col items-center w-[28px] shrink-0">
                  {delivered ? (
                    <div className="bg-[#15803d] rounded-full size-[28px] flex items-center justify-center shrink-0">
                      <img alt="" className="size-[16px]" src="/assets/7ee31.svg" />
                    </div>
                  ) : (
                    <div className="bg-white border-2 border-[#6b7385] rounded-full size-[28px] shrink-0" />
                  )}
                </div>
                <div className="flex-1 flex flex-col gap-[4px]">
                  <span
                    className={`font-bold text-[11px] leading-[17px] ${
                      delivered ? 'text-[#15803d]' : 'text-[#5f5e5a]'
                    }`}
                  >
                    {delivered ? 'เสร็จแล้ว' : 'รอดำเนินการ'}
                  </span>
                  <p
                    className={`font-bold text-[14px] leading-[21px] ${
                      delivered ? 'text-[#001637]' : 'text-[#5f5e5a]'
                    }`}
                  >
                    ส่งมอบสำเร็จและยืนยันรับวัสดุ
                  </p>
                  <p className="text-[12px] leading-[18px] text-[#5f5e5a]">
                    {delivered
                      ? 'ยืนยันรับของ · 17:47 น.'
                      : 'ถ่ายรูปยืนยันสภาพพัสดุเมื่อถึงมือคุณ'}
                  </p>
                  {delivered && (
                    <div className="bg-[#f0fdf4] flex gap-[8px] items-center p-[8px] rounded-[8px]">
                      <img
                        alt="ภาพยืนยันสภาพพัสดุ"
                        className="rounded-[8px] size-[48px] object-cover shrink-0"
                        src="/assets/5f0c5.png"
                      />
                      <div className="flex gap-[6px] items-start flex-1">
                        <img alt="" className="size-[14px] shrink-0" src="/assets/868f8.svg" />
                        <p className="font-semibold text-[11px] leading-[17px] text-[#15803d]">
                          ภาพยืนยันสภาพพัสดุตอนรับของ · พัสดุครบ ไม่ชำรุด
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Consolidated order accordion (active) vs Received items expanded + Rating (delivered) */}
        {!delivered ? (
          <div className="px-[16px] w-full">
            <div className="bg-white border border-[#dde1ec] drop-shadow-[0px_2px_6px_rgba(23,43,77,0.06)] flex flex-col gap-[4px] p-[16px] rounded-[12px] w-full">
              <button
                type="button"
                aria-expanded={orderExpanded}
                aria-label="แสดงรายการสินค้า"
                onClick={() => setOrderExpanded((prev) => !prev)}
                className="flex gap-[8px] items-center w-full text-left cursor-pointer"
              >
                <div className="flex-1 flex flex-col gap-[2px]">
                  <p className="font-bold text-[13px] leading-[20px] text-[#001637]">
                    รายการสินค้าที่รวมส่ง (3 ชิ้น จาก 2 ร้านค้า)
                  </p>
                  <p className="font-bold text-[16px] leading-[24px] text-[#001637]">฿1,895</p>
                </div>
                <div className="flex items-center justify-center shrink-0 size-[44px]">
                  <img
                    alt=""
                    className={`size-[20px] transition-transform ${
                      orderExpanded ? 'rotate-180' : ''
                    }`}
                    src="/assets/7628c.svg"
                  />
                </div>
              </button>

              {orderExpanded && (
                <div className="pt-[8px] pb-[4px] flex flex-col gap-[8px] border-t border-[#dde1ec] mt-[4px]">
                  <div className="flex justify-between text-[12px] text-[#001637]">
                    <span>กระดาษสีน้ำ Saunders Waterford 300 GSM</span>
                    <span className="font-bold">฿790</span>
                  </div>
                  <div className="flex justify-between text-[12px] text-[#001637]">
                    <span>พู่กันกลมขนกระรอก เบอร์ 8</span>
                    <span className="font-bold">฿450</span>
                  </div>
                  <div className="flex justify-between text-[12px] text-[#001637]">
                    <span>สีน้ำ Winsor & Newton เกรด Artist (14ml)</span>
                    <span className="font-bold">฿590</span>
                  </div>
                  <div className="flex justify-between text-[12px] text-[#5f5e5a]">
                    <span>ค่าจัดส่ง Multi-stop 2 ร้าน</span>
                    <span>฿65</span>
                  </div>
                </div>
              )}

              <button
                type="button"
                aria-label="แจ้งปัญหาพัสดุ สเปคไม่ตรง"
                onClick={onReportIssue}
                className="flex h-[44px] items-center w-full cursor-pointer"
              >
                <span className="font-semibold text-[12px] leading-[18px] text-[#001637] underline">
                  แจ้งปัญหาพัสดุ / สเปคไม่ตรง
                </span>
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="px-[16px] w-full">
              <section className="bg-white border border-[#dde1ec] drop-shadow-[0px_2px_6px_rgba(23,43,77,0.06)] flex flex-col rounded-[12px] w-full overflow-hidden">
                <div className="flex items-center gap-[8px] p-[16px] font-bold text-[14px] leading-[21px] text-[#001637]">
                  <span className="flex-1 min-w-0">รายการที่ได้รับ (3 ชิ้น จาก 2 ร้านค้า)</span>
                  <span className="whitespace-nowrap">฿1,895</span>
                </div>
                {[
                  {
                    name: 'กระดาษสีน้ำ Saunders Waterford 300 GSM (50×70 cm)',
                    shop: 'ร้านสมใจ · ได้รับแล้ว',
                    price: '฿790',
                  },
                  {
                    name: 'พู่กันกลมขนกระรอก เบอร์ 8',
                    shop: 'ร้านสมใจ · ได้รับแล้ว',
                    price: '฿450',
                  },
                  {
                    name: 'สีน้ำ Winsor & Newton เกรด Artist (14ml)',
                    shop: 'Atelier Paperie · ได้รับแล้ว',
                    price: '฿590',
                  },
                ].map((item) => (
                  <div key={item.name}>
                    <div className="bg-[#dde1ec] h-px w-full" />
                    <div className="flex gap-[12px] items-center px-[16px] py-[12px]">
                      <img alt="" className="size-[18px] shrink-0" src="/assets/88230.svg" />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-[13px] leading-[20px] text-[#001637]">
                          {item.name}
                        </p>
                        <p className="text-[11px] leading-[17px] text-[#5f5e5a]">{item.shop}</p>
                      </div>
                      <span className="font-bold text-[13px] text-[#001637] whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>
                  </div>
                ))}
              </section>
            </div>

            {/* Rating */}
            <div className="px-[16px] w-full">
              <div
                role="radiogroup"
                aria-label="ให้คะแนนการจัดส่ง"
                className="bg-white border border-[#dde1ec] drop-shadow-[0px_2px_6px_rgba(23,43,77,0.06)] flex flex-col gap-[4px] items-center p-[16px] rounded-[12px] w-full"
              >
                <p className="font-bold text-[14px] leading-[21px] text-[#001637] text-center">
                  ให้คะแนนการจัดส่ง
                </p>
                <div className="flex gap-[8px] items-center">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const filled = star <= rating;
                    return (
                      <button
                        key={star}
                        type="button"
                        role="radio"
                        aria-checked={rating === star}
                        aria-label={`ให้ ${star} ดาว`}
                        onClick={() => setRating(star)}
                        className="flex items-center justify-center size-[44px] cursor-pointer"
                      >
                        <svg
                          viewBox="0 0 28 28"
                          className="size-[28px]"
                          fill={filled ? '#f59e0b' : 'none'}
                          stroke={filled ? '#f59e0b' : '#6b7385'}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M14 3.5L17.27 10.5L24.5 11.43L19.13 16.57L20.53 24.5L14 20.77L7.47 24.5L8.87 16.57L3.5 11.43L10.73 10.5L14 3.5Z" />
                        </svg>
                      </button>
                    );
                  })}
                </div>
                {rating > 0 && (
                  <p className="text-[12px] font-semibold text-[#15803d]">
                    ขอบคุณสำหรับคะแนน เราจะส่งให้ไรเดอร์และร้าน
                  </p>
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Sticky Report Issue CTA in Delivered state */}
      {delivered && (
        <div className="sticky bottom-0 z-20 bg-white border-t border-[#dde1ec] drop-shadow-[0px_-4px_6px_rgba(0,22,55,0.1)] p-[16px] w-full">
          <button
            type="button"
            aria-label="แจ้งปัญหาพัสดุ สเปคไม่ตรง"
            onClick={onReportIssue}
            className="bg-white border-[1.5px] border-[#6b7385] flex h-[44px] items-center justify-center rounded-[8px] w-full cursor-pointer"
          >
            <span className="font-semibold text-[13px] leading-[20px] text-[#001637]">
              แจ้งปัญหาพัสดุ / สเปคไม่ตรง
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
