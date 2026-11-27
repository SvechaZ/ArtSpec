import { useEffect, useState } from 'react';

interface PaymentQRScreenProps {
  amount: number;
  onBack: () => void;
  onCheckPaymentStatus: () => void;
}

export function PaymentQRScreen({
  amount,
  onBack,
  onCheckPaymentStatus,
}: PaymentQRScreenProps) {
  const [secondsLeft, setSecondsLeft] = useState(14 * 60 + 59);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="bg-[#f9f9ff] min-h-full flex flex-col justify-between">
      <div className="flex flex-col gap-[16px] pb-[24px]">
        <header className="flex flex-col gap-[8px] pt-[8px] px-[16px]">
          <button
            type="button"
            aria-label="กลับไปตรวจสอบรายการ"
            onClick={onBack}
            className="flex gap-[8px] h-[44px] items-center self-start cursor-pointer"
          >
            <img alt="" className="size-[20px]" src="/assets/043a0.svg" />
            <span className="font-semibold text-[13px] leading-[20px] text-[#001637]">
              กลับไปตรวจสอบรายการ
            </span>
          </button>
          <h1 className="font-bold text-[24px] leading-[36px] text-[#001637]">
            ชำระเงินด้วยพร้อมเพย์
          </h1>
          <div className="bg-[#ebeef7] drop-shadow-[0px_2px_2px_rgba(0,0,0,0.25)] flex items-start p-[12px] rounded-[12px] w-full">
            <p className="font-semibold text-[12px] leading-[18px] text-[#001637]">
              Order #AS-8842 · 3 รายการ จาก 2 ร้านค้า
            </p>
          </div>
        </header>

        {/* QR payment card */}
        <div className="px-[16px] w-full">
          <div className="bg-white border border-[#dde1ec] drop-shadow-[0px_2px_6px_rgba(23,43,77,0.06)] flex flex-col gap-[12px] items-center p-[16px] rounded-[12px] w-full">
            <h2 className="font-bold text-[16px] leading-[24px] text-[#001637] text-center">
              สแกน QR เพื่อชำระเงิน
            </h2>
            <div
              role="img"
              aria-label={`QR พร้อมเพย์ ยอดชำระ ${amount.toLocaleString()} บาท`}
              className="size-[236px]"
            >
              <img alt="PromptPay QR" className="size-full" src="/assets/160bc.svg" />
            </div>
            <p className="font-normal text-[12px] leading-[18px] text-[#5f5e5a] text-center">ยอดชำระ</p>
            <p className="font-bold text-[28px] leading-[42px] text-[#001637] text-center">
              ฿{amount.toLocaleString()}
            </p>
            <div
              role="timer"
              className="bg-[#ebeef7] flex items-center px-[12px] py-[6px] rounded-full"
            >
              <span className="font-semibold text-[12px] leading-[18px] text-[#001637]">
                QR หมดอายุใน {mins}:{secs} นาที
              </span>
            </div>
          </div>
        </div>

        {/* Payment status */}
        <div className="px-[16px] w-full">
          <div
            aria-live="polite"
            className="bg-white border border-[#dde1ec] drop-shadow-[0px_2px_6px_rgba(23,43,77,0.06)] flex flex-col gap-[8px] p-[16px] rounded-[12px] w-full"
          >
            <div className="flex gap-[12px] items-center">
              <img
                alt=""
                className="size-[24px] shrink-0 animate-spin-loader"
                src="/assets/fc3b7.svg"
              />
              <p className="font-bold text-[14px] leading-[21px] text-[#001637]">
                กำลังรอการชำระเงิน...
              </p>
            </div>
            <p className="font-normal text-[12px] leading-[18px] text-[#5f5e5a]">
              ระบบจะพาไปหน้าถัดไปอัตโนมัติเมื่อได้รับยอดชำระ ไม่ต้องกดรีเฟรช
            </p>
          </div>
        </div>

        {/* How to pay */}
        <div className="px-[16px] w-full">
          <div className="bg-white border border-[#dde1ec] drop-shadow-[0px_2px_6px_rgba(23,43,77,0.06)] flex flex-col gap-[12px] p-[16px] rounded-[12px] w-full">
            <h2 className="font-bold text-[15px] leading-[23px] text-[#001637]">วิธีชำระเงิน</h2>
            <div role="list" className="flex flex-col gap-[10px]">
              {[
                'เปิดแอปธนาคารและเลือกสแกน QR',
                'สแกน QR ที่แสดงด้านบน',
                `ตรวจยอด ฿${amount.toLocaleString()} และยืนยันการชำระเงิน`,
              ].map((step, idx) => (
                <div key={step} role="listitem" className="flex gap-[12px] items-center">
                  <div className="bg-[#ebeef7] flex items-center justify-center rounded-full shrink-0 size-[28px]">
                    <span className="font-bold text-[12px] leading-[18px] text-[#001637]">{idx + 1}</span>
                  </div>
                  <p className="font-normal text-[13px] leading-[20px] text-[#001637]">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Action Bar */}
      <footer className="sticky bottom-0 z-30 bg-white border-t border-[#dde1ec] drop-shadow-[0px_-4px_6px_rgba(0,22,55,0.1)] flex flex-col gap-[8px] p-[16px] w-full">
        <button
          type="button"
          aria-label="บันทึก QR เป็นรูปภาพ"
          onClick={() => {
            setSavedNotice(true);
            window.setTimeout(() => setSavedNotice(false), 2000);
          }}
          className="bg-white border-[1.5px] border-[#6b7385] flex h-[44px] items-center justify-center rounded-[8px] w-full cursor-pointer"
        >
          <span className="font-semibold text-[13px] leading-[20px] text-[#001637]">
            {savedNotice ? 'บันทึกรูปภาพ QR ลงเครื่องแล้ว ✓' : 'บันทึก QR เป็นรูปภาพ'}
          </span>
        </button>
        <button
          type="button"
          aria-label="ตรวจสอบสถานะการชำระเงิน"
          onClick={onCheckPaymentStatus}
          className="bg-[#001637] flex h-[48px] items-center justify-center rounded-[8px] w-full cursor-pointer"
        >
          <span className="font-bold text-[13px] leading-[20px] text-white">
            ตรวจสอบสถานะการชำระเงิน
          </span>
        </button>
      </footer>
    </div>
  );
}
