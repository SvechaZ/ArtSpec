import { useState } from 'react';
import { SearchCartState } from '../types';

interface ConfirmOrderScreenProps {
  cart: SearchCartState;
  onBack: () => void;
  onConfirmOrder: (totalAmount: number) => void;
  onZoomPhoto: (title: string, subtitle: string, imageSrc: string) => void;
  onOutOfScope: () => void;
}

export function ConfirmOrderScreen({
  cart,
  onBack,
  onConfirmOrder,
  onZoomPhoto,
  onOutOfScope,
}: ConfirmOrderScreenProps) {
  const [deliveryMethod, setDeliveryMethod] = useState<'relay' | 'pickup'>('relay');

  const isArchesSeparate = cart.substituteChoice === 'arches-separate';

  const somjaiItems = isArchesSeparate
    ? [{ name: 'พู่กันกลมขนกระรอก เบอร์ 8', price: 450 }]
    : [
        ...(cart.saundersSelected
          ? [
              {
                name: 'กระดาษสีน้ำ Saunders Waterford 300 GSM (50×70 cm)',
                price: 790,
                tag: 'แพ็กแผ่นเรียบกันพับ',
              },
            ]
          : []),
        ...(cart.brushSelected
          ? [{ name: 'พู่กันกลมขนกระรอก เบอร์ 8', price: 450 }]
          : []),
      ];

  const atelierItems = [
    ...(isArchesSeparate
      ? [
          {
            name: 'กระดาษสีน้ำ Arches 300 GSM Cold-Pressed (50×70 cm)',
            price: 850,
            tag: 'แยกส่งจากร้านอื่น (+ค่าส่ง ฿45)',
          },
        ]
      : []),
    ...(cart.winsorSelected || isArchesSeparate
      ? [
          {
            name: 'สีน้ำ Winsor & Newton เกรด Artist (14ml)',
            price: 590,
            tag: 'ซีลกันรั่วซึม',
          },
        ]
      : []),
  ];

  const itemsTotal = [...somjaiItems, ...atelierItems].reduce((sum, i) => sum + i.price, 0);
  const totalCount = somjaiItems.length + atelierItems.length;
  const deliveryFee = deliveryMethod === 'pickup' ? 0 : isArchesSeparate ? 110 : 65;
  const netTotal = itemsTotal + deliveryFee;

  return (
    <div className="bg-[#f9f9ff] min-h-full flex flex-col justify-between">
      <div className="flex flex-col gap-[16px] pb-[39px]">
        {/* 39px = Figma's 120px bottom reserve for an overlay footer, minus the 81px footer height */}

        {/* Header */}
        <header className="flex flex-col gap-[8px] pt-[8px] px-[16px]">
          <button
            type="button"
            aria-label="กลับแก้ไขรายการ"
            onClick={onBack}
            className="flex gap-[8px] h-[44px] items-center self-start cursor-pointer"
          >
            <img alt="" className="size-[20px] shrink-0" src="/assets/deb5d.svg" />
            <span className="font-semibold text-[13px] leading-[20px] text-[#001637] whitespace-nowrap">
              กลับแก้ไขรายการ
            </span>
          </button>
          <h1 className="font-bold text-[24px] leading-[36px] text-[#001637]">
            ตรวจสอบและยืนยันคำสั่งซื้อ
          </h1>
          <div className="bg-[#ebeef7] flex items-start p-[12px] rounded-[12px] w-full">
            <p className="font-semibold text-[12px] leading-[18px] text-[#001637]">
              รวม {totalCount} รายการ จาก 2 ร้านค้า · โปรเจกต์สีน้ำ 50×70 cm
            </p>
          </div>
        </header>

        {/* Delivery method & destination */}
        <div className="px-[16px] w-full">
          <section className="bg-white border border-[#dde1ec] drop-shadow-[0px_2px_6px_rgba(23,43,77,0.06)] flex flex-col gap-[12px] p-[16px] rounded-[12px] w-full">
            <h2 className="font-bold text-[16px] leading-[24px] text-[#001637]">วิธีรับสินค้า</h2>
            <div role="tablist" className="bg-[#ebeef7] flex gap-[8px] p-[4px] rounded-[12px] w-full">
              <button
                type="button"
                role="tab"
                aria-selected={deliveryMethod === 'relay'}
                onClick={() => setDeliveryMethod('relay')}
                className={`w-[162px] shrink-0 flex flex-col items-center justify-center min-h-[44px] px-[10px] py-[8px] rounded-[8px] font-semibold text-[12px] leading-[18px] text-center cursor-pointer transition-colors ${
                  deliveryMethod === 'relay'
                    ? 'bg-[#001637] text-white'
                    : 'bg-white text-[#001637]'
                }`}
              >
                <span>จัดส่งด่วน Studio Relay</span>
                <span>(รวมส่ง 2 ร้าน)</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={deliveryMethod === 'pickup'}
                onClick={() => setDeliveryMethod('pickup')}
                className={`flex-1 flex items-center justify-center min-h-[44px] px-[10px] py-[13px] rounded-[8px] font-semibold text-[12px] leading-[18px] text-center cursor-pointer transition-colors ${
                  deliveryMethod === 'pickup'
                    ? 'bg-[#001637] text-white'
                    : 'bg-white text-[#001637]'
                }`}
              >
                รับเองที่ร้าน
              </button>
            </div>

            <div className="bg-[#f1f3fd] flex gap-[8px] items-center p-[12px] rounded-[8px] w-full">
              <img alt="" className="size-[20px] shrink-0" src="/assets/47111.svg" />
              <p className="flex-1 font-semibold text-[12px] leading-[18px] text-[#001637]">
                {deliveryMethod === 'relay'
                  ? 'สตูดิโอคณะสถาปัตยกรรมศาสตร์และการออกแบบ (มจธ.)'
                  : 'รับเองที่ร้านสมใจ (1.2 กม.) และ Atelier Paperie (2.8 กม.)'}
              </p>
              <button
                type="button"
                aria-label="แก้ไขที่อยู่จัดส่ง"
                onClick={onOutOfScope}
                className="flex items-center justify-center px-[4px] shrink-0 size-[44px] cursor-pointer"
              >
                <span className="font-semibold text-[12px] leading-[18px] text-[#001637] underline">
                  แก้ไข
                </span>
              </button>
            </div>
          </section>
        </div>

        {/* AI Rider Capability Matching */}
        {deliveryMethod === 'relay' && (
          <div className="px-[16px] w-full">
            <section
              aria-live="polite"
              className="bg-[#f1f3fd] border-[1.5px] border-[#001637] flex flex-col gap-[12px] p-[16px] rounded-[12px] w-full"
            >
              <div className="flex gap-[8px] items-start w-full">
                <img alt="" className="size-[20px] shrink-0" src="/assets/da3fa.svg" />
                <h2 className="flex-1 font-bold text-[15px] leading-[23px] text-[#001637]">
                  AI จับคู่ไรเดอร์ที่รองรับวัสดุของคุณแล้ว
                </h2>
              </div>
              <div className="self-start bg-[#f0fdf4] flex gap-[6px] items-center px-[10px] py-[4px] rounded-full shrink-0">
                <img alt="" className="size-[8px] shrink-0" src="/assets/f7a0e.svg" />
                <span className="font-semibold text-[11px] leading-[17px] text-[#15803d] whitespace-nowrap">
                  พร้อมรับงานทันที
                </span>
              </div>
              <div className="bg-white p-[12px] rounded-[8px] w-full">
                <p className="font-normal text-[13px] leading-[20px] text-[#001637]">
                  AI จับคู่ไรเดอร์ที่มีกล่องท้ายขนาดใหญ่ (รองรับเฟรม 50×70 ซม. แบบไม่ม้วน) และรับงานพ่วง 2 ร้านในเส้นทางเดียวกัน
                </p>
              </div>
              <div className="flex flex-wrap items-start gap-[8px] w-full">
                {[
                  'กล่องท้าย Flat-Bed 60×80 cm',
                  'เส้นทางพ่วง 2 จุดแวะ (รวม 4.0 กม.)',
                  'รองรับแพ็กกันพับ-กันรั่ว',
                ].map((badge) => (
                  <div
                    key={badge}
                    className="bg-white border border-[#6b7385] flex gap-[6px] items-center px-[10px] py-[6px] rounded-full shrink-0"
                  >
                    <img alt="" className="size-[14px] shrink-0" src="/assets/55e7d.svg" />
                    <span className="font-semibold text-[11px] leading-[17px] text-[#001637] whitespace-nowrap">
                      {badge}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Pickup Stop 1 */}
        <div className="px-[16px] w-full">
          <section className="bg-white border border-[#dde1ec] drop-shadow-[0px_2px_6px_rgba(23,43,77,0.06)] flex flex-col rounded-[12px] w-full overflow-hidden">
            <div className="flex gap-[8px] items-center p-[16px]">
              <div className="bg-[#001637] flex items-center justify-center rounded-full shrink-0 size-[28px]">
                <span className="font-bold text-[13px] leading-[20px] text-white whitespace-nowrap">1</span>
              </div>
              <div className="flex-1 flex flex-col gap-[2px] min-w-0">
                <p className="font-semibold text-[11px] leading-[17px] text-[#5f5e5a]">จุดรับที่ 1</p>
                <p className="font-bold text-[15px] leading-[23px] text-[#001637]">
                  ร้านสมใจ สาขาประชาอุทิศ
                </p>
              </div>
              <span className="bg-[#ebeef7] shrink-0 px-[10px] py-[4px] rounded-full font-semibold text-[11px] leading-[17px] text-[#001637] whitespace-nowrap">
                1.2 กม.
              </span>
            </div>

            <div className="bg-[#f1f3fd] flex gap-[12px] items-center p-[12px] w-full">
              <div className="relative rounded-[8px] shrink-0 size-[64px] overflow-hidden bg-[#ebeef7]">
                <img
                  alt="เชลฟ์ร้านสมใจ"
                  className="size-full object-cover"
                  src="/assets/37e51.png"
                />
              </div>
              <div className="flex-1 flex flex-col gap-[2px] min-w-0">
                <div className="bg-[#f0fdf4] flex gap-[6px] items-center px-[10px] py-[5px] rounded-[8px] w-full">
                  <img alt="" className="size-[8px] shrink-0" src="/assets/f7a0e.svg" />
                  <span className="flex-1 min-w-0 font-semibold text-[11px] leading-[17px] text-[#15803d]">
                    เชลฟ์จริงอัปเดต 18 นาทีที่แล้ว · ร้านตรวจสเปคแล้ว
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="ดูรูปเชลฟ์จริงขยาย ร้านสมใจ สาขาประชาอุทิศ"
                  onClick={() =>
                    onZoomPhoto(
                      'ร้านสมใจ สาขาประชาอุทิศ',
                      'เชลฟ์จริงอัปเดต 18 นาทีที่แล้ว · ร้านตรวจสเปคแล้ว',
                      '/assets/37e51.png'
                    )
                  }
                  className="flex gap-[6px] h-[44px] items-center self-start cursor-pointer"
                >
                  <img alt="" className="size-[16px] shrink-0" src="/assets/471ba.svg" />
                  <span className="font-semibold text-[12px] leading-[18px] text-[#001637] whitespace-nowrap">
                    ดูรูปขยาย
                  </span>
                </button>
              </div>
            </div>

            {somjaiItems.map((item) => (
              <div key={item.name}>
                <div className="bg-[#dde1ec] h-px w-full" />
                <div className="flex flex-col gap-[6px] px-[16px] py-[12px]">
                  <div className="flex gap-[8px] items-start justify-between">
                    <p className="flex-1 font-semibold text-[13px] leading-[20px] text-[#001637]">
                      {item.name}
                    </p>
                    <span className="font-bold text-[14px] leading-[21px] text-[#001637] whitespace-nowrap">
                      ฿{item.price}
                    </span>
                  </div>
                  {item.tag && (
                    <div className="self-start bg-[#f1f3fd] border border-[#6b7385] flex gap-[6px] items-center px-[10px] py-[3px] rounded-full shrink-0">
                      <img alt="" className="size-[14px] shrink-0" src="/assets/7150a.svg" />
                      <span className="font-semibold text-[11px] leading-[17px] text-[#001637] whitespace-nowrap">
                        {item.tag}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </section>
        </div>

        {/* Pickup Stop 2 */}
        <div className="px-[16px] w-full">
          <section className="bg-white border border-[#dde1ec] drop-shadow-[0px_2px_6px_rgba(23,43,77,0.06)] flex flex-col rounded-[12px] w-full overflow-hidden">
            <div className="flex gap-[8px] items-center p-[16px]">
              <div className="bg-[#001637] flex items-center justify-center rounded-full shrink-0 size-[28px]">
                <span className="font-bold text-[13px] leading-[20px] text-white whitespace-nowrap">2</span>
              </div>
              <div className="flex-1 flex flex-col gap-[2px] min-w-0">
                <p className="font-semibold text-[11px] leading-[17px] text-[#5f5e5a]">จุดรับที่ 2</p>
                <p className="font-bold text-[15px] leading-[23px] text-[#001637]">
                  Atelier Paperie & Fine Supplies
                </p>
              </div>
              <span className="bg-[#ebeef7] shrink-0 px-[10px] py-[4px] rounded-full font-semibold text-[11px] leading-[17px] text-[#001637] whitespace-nowrap">
                +2.8 กม. (จุดแวะทางผ่าน)
              </span>
            </div>

            <div className="bg-[#f1f3fd] flex gap-[12px] items-center p-[12px] w-full">
              <div className="relative rounded-[8px] shrink-0 size-[64px] overflow-hidden bg-[#ebeef7]">
                <img
                  alt="เชลฟ์ Atelier Paperie"
                  className="size-full object-cover"
                  src="/assets/5f0c5.png"
                />
              </div>
              <div className="flex-1 flex flex-col gap-[2px] min-w-0">
                <div className="bg-[#f0fdf4] flex gap-[6px] items-center px-[10px] py-[5px] rounded-[8px] w-full">
                  <img alt="" className="size-[8px] shrink-0" src="/assets/f7a0e.svg" />
                  <span className="flex-1 min-w-0 font-semibold text-[11px] leading-[17px] text-[#15803d]">
                    เชลฟ์จริงอัปเดต 45 นาทีที่แล้ว · ซีลสมบูรณ์
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="ดูรูปเชลฟ์จริงขยาย Atelier Paperie & Fine Supplies"
                  onClick={() =>
                    onZoomPhoto(
                      'Atelier Paperie & Fine Supplies',
                      'เชลฟ์จริงอัปเดต 45 นาทีที่แล้ว · ซีลสมบูรณ์',
                      '/assets/5f0c5.png'
                    )
                  }
                  className="flex gap-[6px] h-[44px] items-center self-start cursor-pointer"
                >
                  <img alt="" className="size-[16px] shrink-0" src="/assets/471ba.svg" />
                  <span className="font-semibold text-[12px] leading-[18px] text-[#001637] whitespace-nowrap">
                    ดูรูปขยาย
                  </span>
                </button>
              </div>
            </div>

            {atelierItems.map((item) => (
              <div key={item.name}>
                <div className="bg-[#dde1ec] h-px w-full" />
                <div className="flex flex-col gap-[6px] px-[16px] py-[12px]">
                  <div className="flex gap-[8px] items-start justify-between">
                    <p className="flex-1 font-semibold text-[13px] leading-[20px] text-[#001637]">
                      {item.name}
                    </p>
                    <span className="font-bold text-[14px] leading-[21px] text-[#001637] whitespace-nowrap">
                      ฿{item.price}
                    </span>
                  </div>
                  {item.tag && (
                    <div className="self-start bg-[#f1f3fd] border border-[#6b7385] flex gap-[6px] items-center px-[10px] py-[3px] rounded-full shrink-0">
                      <img alt="" className="size-[14px] shrink-0" src="/assets/7150a.svg" />
                      <span className="font-semibold text-[11px] leading-[17px] text-[#001637] whitespace-nowrap">
                        {item.tag}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </section>
        </div>

        {/* Cost breakdown */}
        <div className="px-[16px] w-full">
          <section className="bg-white border border-[#dde1ec] drop-shadow-[0px_2px_6px_rgba(23,43,77,0.06)] flex flex-col gap-[12px] p-[16px] rounded-[12px] w-full">
            <h2 className="font-bold text-[16px] leading-[24px] text-[#001637]">
              สรุปค่าใช้จ่ายรวม
            </h2>
            <div className="flex gap-[12px] items-start justify-between">
              <p className="font-normal text-[12px] leading-[18px] text-[#5f5e5a]">
                ค่าสินค้า ({totalCount} รายการ จาก 2 ร้านค้า)
              </p>
              <span className="font-bold text-[14px] leading-[21px] text-[#001637] whitespace-nowrap">
                ฿{itemsTotal.toLocaleString()}
              </span>
            </div>
            <div className="flex gap-[12px] items-start justify-between">
              <div className="flex-1 flex flex-col gap-[6px]">
                <p className="font-normal text-[12px] leading-[18px] text-[#5f5e5a]">
                  {deliveryMethod === 'pickup'
                    ? 'รับสินค้าเองที่ร้าน'
                    : 'ค่าจัดส่งรวมแบบจุดแวะ (Multi-stop 2 ร้าน + กล่องขนาดใหญ่)'}
                </p>
                {deliveryMethod === 'relay' && !isArchesSeparate && (
                  <span className="self-start bg-[#f0fdf4] px-[10px] py-[3px] rounded-full font-semibold text-[11px] leading-[17px] text-[#15803d] whitespace-nowrap">
                    ประหยัด ฿25 จากเส้นทางพ่วง
                  </span>
                )}
              </div>
              <div className="text-right whitespace-nowrap">
                <p className="font-bold text-[14px] leading-[21px] text-[#001637]">
                  ฿{deliveryFee}
                </p>
                {deliveryMethod === 'relay' && !isArchesSeparate && (
                  <p className="font-normal text-[12px] leading-[18px] text-[#5f5e5a] line-through">฿90</p>
                )}
              </div>
            </div>
            <div className="bg-[#dde1ec] h-px w-full" />
            <div className="flex items-center justify-between font-bold text-[#001637]">
              <span className="text-[15px] leading-[23px]">ยอดชำระสุทธิ</span>
              <span className="text-[22px] leading-[33px] whitespace-nowrap">฿{netTotal.toLocaleString()}</span>
            </div>
          </section>
        </div>
      </div>

      {/* Sticky Checkout Bar */}
      <footer className="sticky bottom-0 z-30 bg-white border-t border-[#dde1ec] drop-shadow-[0px_-4px_6px_rgba(0,22,55,0.1)] flex gap-[12px] items-center p-[16px] w-full">
        <div className="flex-1 min-w-0">
          <p className="font-normal text-[11px] leading-[17px] text-[#5f5e5a]">
            ยอดรวมสุทธิ ({deliveryMethod === 'pickup' ? 'รับเองที่ร้าน' : '2 จุดรับ'})
          </p>
          <p className="font-bold text-[20px] leading-[30px] text-[#001637]">
            ฿{netTotal.toLocaleString()}
          </p>
        </div>
        <button
          type="button"
          aria-label={`ยืนยันคำสั่งซื้อและเรียกไรเดอร์ ยอดรวม ${netTotal.toLocaleString()} บาท`}
          onClick={() => onConfirmOrder(netTotal)}
          className="bg-[#001637] flex h-[48px] items-center justify-center px-[14px] rounded-[8px] shrink-0 cursor-pointer"
        >
          <span className="font-bold text-[13px] leading-[20px] text-white whitespace-nowrap">
            ยืนยันคำสั่งซื้อและเรียกไรเดอร์ →
          </span>
        </button>
      </footer>
    </div>
  );
}
