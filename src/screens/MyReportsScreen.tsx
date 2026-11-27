import { ReportRecord } from '../types';

interface MyReportsScreenProps {
  reports: ReportRecord[];
  onBack: () => void;
}

export function MyReportsScreen({ reports, onBack }: MyReportsScreenProps) {
  return (
    <div className="bg-[#f9f9ff] min-h-full flex flex-col gap-[16px] pb-[24px]">
      <header className="flex flex-col gap-[8px] pt-[8px] px-[16px]">
        <button
          type="button"
          aria-label="กลับไปบัญชี"
          onClick={onBack}
          className="flex gap-[8px] h-[44px] items-center w-[150px] cursor-pointer"
        >
          <img alt="" className="size-[20px]" src="/assets/043a0.svg" />
          <span className="font-semibold text-[13px] leading-[20px] text-[#001637]">กลับ</span>
        </button>
        <h1 className="font-bold text-[24px] leading-[36px] text-[#001637]">
          เรื่องที่แจ้งปัญหา
        </h1>
        <div className="bg-[#ebeef7] flex items-start p-[12px] rounded-[12px] w-full">
          <p className="font-semibold text-[12px] leading-[18px] text-[#001637]">
            แจ้งแล้วทั้งหมด {reports.length} เรื่อง
          </p>
        </div>
      </header>

      <div role="list" className="flex flex-col gap-[12px] px-[16px] w-full">
        {reports.map((report) => (
          <article
            key={report.id}
            role="listitem"
            className="bg-white border border-[#dde1ec] flex flex-col gap-[12px] leading-[normal] p-[16px] rounded-[12px] w-full"
          >
            <div className="flex items-center justify-between gap-[8px]">
              <div className="flex flex-col gap-[2px]">
                <h2 className="font-bold text-[16px] text-[#001637]">เลขที่เรื่อง {report.id}</h2>
                <p className="text-[12px] text-[#5f5e5a]">{report.submittedAt}</p>
              </div>
              <span
                role="status"
                className="bg-[#fffbeb] px-[10px] py-[4px] rounded-[8px] font-semibold text-[12px] text-[#b45309] whitespace-nowrap"
              >
                {report.statusLabel}
              </span>
            </div>

            <div className="bg-[#dde1ec] h-px w-full" />

            <div className="flex gap-[12px] items-start">
              <span className="text-[12px] text-[#5f5e5a] w-[72px] shrink-0">รายการ</span>
              <span className="flex-1 font-semibold text-[14px] text-[#001637]">
                {report.items.join(', ')}
              </span>
            </div>

            <div className="flex gap-[12px] items-start">
              <span className="text-[12px] text-[#5f5e5a] w-[72px] shrink-0">ปัญหา</span>
              <span className="flex-1 font-semibold text-[14px] text-[#001637]">
                {report.issueType}
              </span>
            </div>

            <div className="flex gap-[12px] items-start">
              <span className="text-[12px] text-[#5f5e5a] w-[72px] shrink-0">ต้องการ</span>
              <span className="flex-1 font-semibold text-[14px] text-[#001637]">
                {report.resolution}
              </span>
            </div>

            <div className="flex gap-[12px] items-start">
              <span className="text-[12px] text-[#5f5e5a] w-[72px] shrink-0">หลักฐาน</span>
              <span className="flex-1 font-semibold text-[14px] text-[#001637]">
                {report.hasPhoto ? 'แนบรูป 1 ภาพ' : 'ไม่มีรูปแนบ'}
              </span>
            </div>

            <div className="flex gap-[12px] items-start">
              <span className="text-[12px] text-[#5f5e5a] w-[72px] shrink-0">คำสั่งซื้อ</span>
              <span className="flex-1 font-semibold text-[14px] text-[#001637]">
                {report.orderRef}
              </span>
            </div>

            <div
              aria-live="polite"
              className="bg-[#f1f3fd] px-[12px] py-[10px] rounded-[8px] w-full"
            >
              <p className="text-[12px] text-[#001637]">
                ร้านสมใจจะตอบกลับภายใน 24 ชม. เมื่อมีอัปเดตจะแจ้งเตือนที่นี่
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
