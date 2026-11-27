import { useEffect, useState } from 'react';

interface PaymentCompleteScreenProps {
  amount: number;
  isArchesSeparate: boolean;
  onTrackOrder: () => void;
  onBackHome: () => void;
}

export function PaymentCompleteScreen({
  amount,
  isArchesSeparate,
  onTrackOrder,
  onBackHome,
}: PaymentCompleteScreenProps) {
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setIntroDone(true), 450);
    return () => window.clearTimeout(t);
  }, []);

  const somjaiTotal = isArchesSeparate ? 450 : 1240;
  const somjaiCount = isArchesSeparate ? 1 : 2;
  const atelierTotal = isArchesSeparate ? 1440 : 590;
  const atelierCount = isArchesSeparate ? 2 : 1;
  const shippingFee = isArchesSeparate ? 110 : 65;

  return (
    <div className="bg-[#f9f9ff] min-h-full flex flex-col justify-between">
      <div className="flex flex-col gap-[16px] pb-[24px] relative">
        {/* Hero */}
        <section
          aria-live="polite"
          className="relative flex flex-col gap-[12px] items-center pb-[8px] pt-[24px] px-[16px]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 w-full h-[230px]"
          >
            <img
              alt=""
              className="size-full object-contain"
              src={introDone ? '/assets/4bb38.svg' : '/assets/c1658.svg'}
            />
          </div>

          <div
            role="img"
            aria-label="ชำระเงินสำเร็จ"
            className="relative z-10 size-[112px] animate-celebrate-pop"
          >
            <img
              alt=""
              className="size-full"
              src={introDone ? '/assets/98af5.svg' : '/assets/445ed.svg'}
            />
          </div>

          <div
            className={`relative z-10 bg-[#f0fdf4] border border-[#15803d] flex items-center px-[12px] py-[4px] rounded-full transition-opacity duration-300 ${
              introDone ? 'opacity-100 animate-fade-up' : 'opacity-0'
            }`}
          >
            <span className="font-semibold text-[11px] text-[#15803d]">
              ชำระเงินแล้ว · PromptPay
            </span>
          </div>

          <h1
            className={`relative z-10 font-bold text-[24px] text-[#001637] text-center transition-opacity duration-300 ${
              introDone ? 'opacity-100 animate-fade-up' : 'opacity-0'
            }`}
          >
            ชำระเงินสำเร็จ
          </h1>

          <p
            className={`relative z-10 font-normal text-[13px] leading-[20px] text-[#5f5e5a] text-center transition-opacity duration-300 ${
              introDone ? 'opacity-100 animate-fade-up' : 'opacity-0'
            }`}
          >
            คำสั่งซื้อของคุณถูกส่งให้ร้านค้าแล้ว ร้านกำลังเตรียมสินค้า เราจะแจ้งเตือนเมื่อพร้อมส่ง
          </p>
        </section>

        {/* Receipt card */}
        <div className="px-[16px] w-full">
          <section
            aria-label="สรุปการชำระเงิน"
            className="bg-white border border-[#dde1ec] flex flex-col gap-[12px] p-[16px] rounded-[12px] w-full"
          >
            <h2 className="font-bold text-[15px] text-[#001637]">รายละเอียดการชำระเงิน</h2>
            <div className="flex items-center justify-between leading-[18px]">
              <span className="font-normal text-[12px] text-[#5f5e5a]">เลขที่คำสั่งซื้อ</span>
              <span className="font-semibold text-[13px] text-[#001637]">#AS-8842</span>
            </div>
            <div className="flex items-center justify-between leading-[18px]">
              <span className="font-normal text-[12px] text-[#5f5e5a]">ชำระผ่าน</span>
              <span className="font-semibold text-[13px] text-[#001637]">พร้อมเพย์ (PromptPay)</span>
            </div>
            <div className="flex items-center justify-between leading-[18px]">
              <span className="font-normal text-[12px] text-[#5f5e5a]">วันเวลา</span>
              <span className="font-semibold text-[13px] text-[#001637]">12 ม.ค. 2569 · 16:58</span>
            </div>
            <div className="bg-[#dde1ec] h-px w-full" />
            <div className="flex items-center justify-between leading-[18px]">
              <span className="font-normal text-[12px] text-[#5f5e5a]">
                ร้านสมใจ สาขาประชาอุทิศ · {somjaiCount} ชิ้น
              </span>
              <span className="font-semibold text-[13px] text-[#001637]">
                ฿{somjaiTotal.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between leading-[18px]">
              <span className="font-normal text-[12px] text-[#5f5e5a]">
                Atelier Paperie & Fine Supplies · {atelierCount} ชิ้น
              </span>
              <span className="font-semibold text-[13px] text-[#001637]">
                ฿{atelierTotal.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between leading-[18px]">
              <span className="font-normal text-[12px] text-[#5f5e5a]">ค่าจัดส่ง Multi-stop 2 ร้าน</span>
              <span className="font-semibold text-[13px] text-[#001637]">฿{shippingFee}</span>
            </div>
            <div className="bg-[#dde1ec] h-px w-full" />
            <div className="flex items-center justify-between font-bold text-[#001637]">
              <span className="text-[13px] leading-[18px]">ยอดชำระทั้งหมด</span>
              <span className="text-[24px] leading-[32px]">฿{amount.toLocaleString()}</span>
            </div>
          </section>
        </div>

        {/* Status banners */}
        <div className="flex flex-col gap-[8px] px-[16px] w-full">
          <div className="bg-[#f0fdf4] border border-[#15803d] flex gap-[8px] items-start p-[12px] rounded-[12px] w-full">
            <img alt="" className="size-[8px] shrink-0" src="/assets/f7a0e.svg" />
            <div className="flex flex-col gap-[2px]">
              <p className="font-bold text-[13px] leading-[18px] text-[#15803d]">
                ร้านค้ายืนยันสต็อกแล้วทั้ง 2 ร้าน
              </p>
              <p className="font-normal text-[12px] leading-[18px] text-[#5f5e5a]">
                รวมส่งในครั้งเดียว · คาดว่าจะถึงภายใน ~45 นาที
              </p>
            </div>
          </div>
          <div className="bg-[#ebeef7] flex gap-[8px] items-start p-[12px] rounded-[12px] w-full">
            <img alt="" className="size-[8px] shrink-0" src="/assets/79b02.svg" />
            <div className="flex flex-col gap-[2px]">
              <p className="font-bold text-[13px] leading-[18px] text-[#001637]">
                โปรเจกต์: สีน้ำ Landscape 50×70 cm
              </p>
              <p className="font-normal text-[12px] leading-[18px] text-[#5f5e5a]">
                ครบ 3/3 สเปคที่ AI จัดลิสต์ไว้ให้ · ดูได้ใน &quot;คำขอของฉัน&quot;
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Action Bar */}
      <footer className="sticky bottom-0 z-30 bg-white border border-[#dde1ec] drop-shadow-[0px_-4px_8px_rgba(0,22,55,0.08)] flex flex-col gap-[8px] p-[16px] w-full">
        <button
          type="button"
          aria-label="ติดตามคำสั่งซื้อ #AS-8842"
          onClick={onTrackOrder}
          className="bg-[#001637] flex h-[48px] items-center justify-center rounded-[8px] w-full cursor-pointer"
        >
          <span className="font-bold text-[13px] text-white">ติดตามคำสั่งซื้อ</span>
        </button>
        <button
          type="button"
          aria-label="กลับหน้าแรก"
          onClick={onBackHome}
          className="bg-white border border-[#6b7385] flex h-[44px] items-center justify-center rounded-[8px] w-full cursor-pointer"
        >
          <span className="font-bold text-[13px] text-[#001637]">กลับหน้าแรก</span>
        </button>
      </footer>
    </div>
  );
}
