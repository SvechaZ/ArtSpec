import { ReportRecord } from '../types';

interface AccountScreenProps {
  orderDelivered: boolean;
  reports: ReportRecord[];
  onGoTrackOrder: () => void;
  onGoAIProject: () => void;
  onGoMyReports: () => void;
}

export function AccountScreen({
  orderDelivered,
  reports,
  onGoTrackOrder,
  onGoAIProject,
  onGoMyReports,
}: AccountScreenProps) {
  const latestReport = reports[0];

  return (
    <div className="bg-[#f9f9ff] min-h-full flex flex-col gap-[16px] leading-[normal] pb-[24px] pt-[16px] px-[16px]">
      <h1 className="font-bold text-[24px] text-[#001637]">บัญชี</h1>

      {/* Profile card */}
      <div className="bg-white border border-[#dde1ec] flex gap-[12px] items-center p-[16px] rounded-[12px] w-full">
        <div
          aria-hidden="true"
          className="bg-[#001637] flex items-center justify-center rounded-full shrink-0 size-[56px]"
        >
          <span className="font-bold text-[18px] text-white whitespace-nowrap">SS</span>
        </div>
        <div className="flex-1 min-w-0 flex flex-col gap-[2px]">
          <p className="font-bold text-[16px] text-[#001637]">Sebastian S.</p>
          <p className="text-[12px] text-[#5f5e5a]">นักศึกษาคณะสถาปัตยกรรมศาสตร์ฯ มจธ.</p>
        </div>
      </div>

      {/* Menu list */}
      <ul className="bg-white border border-[#dde1ec] flex flex-col rounded-[12px] overflow-hidden w-full">
        <li>
          <button
            type="button"
            onClick={onGoTrackOrder}
            className="flex items-center justify-between min-h-[56px] px-[16px] py-[10px] text-left w-full cursor-pointer hover:bg-[#f9f9ff]"
          >
            <div className="flex flex-col gap-[2px]">
              <span className="font-semibold text-[14px] text-[#001637]">
                คำสั่งซื้อและคำขอของฉัน
              </span>
              <span className="text-[12px] text-[#5f5e5a]">
                {orderDelivered ? '1 ส่งมอบสำเร็จ (#AS-8842)' : '1 กำลังจัดส่ง'}
              </span>
            </div>
            <span className="font-bold text-[20px] text-[#5f5e5a] whitespace-nowrap">›</span>
          </button>
        </li>

        <li className="border-t border-[#dde1ec]">
          <button
            type="button"
            onClick={onGoAIProject}
            className="flex items-center justify-between min-h-[56px] px-[16px] py-[10px] text-left w-full cursor-pointer hover:bg-[#f9f9ff]"
          >
            <div className="flex flex-col gap-[2px]">
              <span className="font-semibold text-[14px] text-[#001637]">
                โปรเจกต์ที่ให้ AI วิเคราะห์
              </span>
              <span className="text-[12px] text-[#5f5e5a]">สีน้ำ Landscape 50×70 cm</span>
            </div>
            <span className="font-bold text-[20px] text-[#5f5e5a] whitespace-nowrap">›</span>
          </button>
        </li>

        <li className="border-t border-[#dde1ec]">
          <button
            type="button"
            onClick={onGoMyReports}
            className="flex items-center justify-between min-h-[56px] px-[16px] py-[10px] text-left w-full cursor-pointer hover:bg-[#f9f9ff]"
          >
            <div className="flex flex-col gap-[2px]">
              <span className="font-semibold text-[14px] text-[#001637]">เรื่องที่แจ้งปัญหา</span>
              <span className="text-[12px] text-[#5f5e5a]">
                {reports.length} เรื่อง · {latestReport?.id ?? '#RP-2291'} รอร้านตรวจสอบ
              </span>
            </div>
            <span className="font-bold text-[20px] text-[#5f5e5a] whitespace-nowrap">›</span>
          </button>
        </li>

        <li className="border-t border-[#dde1ec] flex items-center justify-between min-h-[56px] px-[16px] py-[10px] w-full">
          <div className="flex flex-col gap-[2px]">
            <span className="font-semibold text-[14px] text-[#001637]">ที่อยู่จัดส่ง</span>
            <span className="text-[12px] text-[#5f5e5a]">สตูดิโอคณะสถาปัตย์ฯ (มจธ.)</span>
          </div>
        </li>

        <li className="border-t border-[#dde1ec] flex items-center justify-between min-h-[56px] px-[16px] py-[10px] w-full">
          <div className="flex flex-col gap-[2px]">
            <span className="font-semibold text-[14px] text-[#001637]">วิธีชำระเงิน</span>
            <span className="text-[12px] text-[#5f5e5a]">พร้อมเพย์ (PromptPay)</span>
          </div>
        </li>
      </ul>
    </div>
  );
}
