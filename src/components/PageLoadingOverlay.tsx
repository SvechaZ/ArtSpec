interface PageLoadingOverlayProps {
  label?: string;
  hint?: string;
}

export function PageLoadingOverlay({
  label = 'กำลังโหลด...',
  hint = 'กำลังผสมสีให้หน้าถัดไป รอสักครู่',
}: PageLoadingOverlayProps) {
  return (
    <div
      className="absolute inset-0 z-40 bg-white pt-[32px] overflow-hidden"
      data-name="Loading · shared"
    >
      <div
        aria-hidden="true"
        className="relative bg-[#f9f9ff] h-full w-full overflow-hidden animate-skeleton-pulse"
      >
        <div className="bg-white border border-[#dde1ec] h-[220px] mx-[16px] mt-[164px] rounded-[12px]" />
        <div className="bg-white border border-[#dde1ec] h-[160px] mx-[16px] mt-[16px] rounded-[12px]" />
        <div className="bg-white border-t border-[#dde1ec] h-[112px] w-full mt-[108px]" />

        <div className="absolute inset-0 pointer-events-none">
          <div className="bg-[#ebeef7] h-[32px] ml-[16px] mt-[16px] rounded-full w-[120px]" />
          <div className="bg-[#ebeef7] h-[28px] ml-[16px] mt-[16px] rounded-[8px] w-[240px]" />
          <div className="bg-[#ebeef7] h-[16px] ml-[16px] mt-[8px] rounded-[4px] w-[180px]" />
          <div className="bg-[#ebeef7] h-[48px] mx-[16px] mt-[16px] rounded-[12px]" />
          <div className="flex gap-[16px] px-[32px] mt-[32px]">
            <div className="bg-[#ebeef7] rounded-[8px] size-[96px] shrink-0" />
            <div className="flex-1 flex flex-col gap-[10px] pt-[4px]">
              <div className="bg-[#ebeef7] h-[16px] rounded-[4px] w-[180px]" />
              <div className="bg-[#ebeef7] h-[12px] rounded-[4px] w-[140px]" />
              <div className="bg-[#ebeef7] h-[12px] rounded-[4px] w-[100px]" />
            </div>
          </div>
          <div className="px-[32px] mt-[16px] flex flex-col gap-[10px]">
            <div className="bg-[#ebeef7] h-[12px] rounded-[4px] w-full" />
            <div className="bg-[#ebeef7] h-[12px] rounded-[4px] w-[280px]" />
            <div className="bg-[#ebeef7] h-[12px] rounded-[4px] w-[200px]" />
          </div>
          <div className="px-[32px] mt-[68px] flex flex-col gap-[10px]">
            <div className="bg-[#ebeef7] h-[16px] rounded-[4px] w-[200px]" />
            <div className="bg-[#ebeef7] h-[12px] rounded-[4px] w-full" />
            <div className="bg-[#ebeef7] h-[12px] rounded-[4px] w-[300px]" />
            <div className="bg-[#ebeef7] h-[44px] rounded-[8px] w-full mt-[4px]" />
          </div>
          <div className="px-[16px] mt-[136px]">
            <div className="bg-[#ebeef7] h-[48px] rounded-[8px] w-full" />
          </div>
        </div>
      </div>

      <div
        role="status"
        aria-live="polite"
        aria-busy="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white border border-[#dde1ec] flex flex-col gap-[8px] items-center p-[24px] rounded-[12px] shadow-[0px_8px_24px_0px_rgba(0,22,55,0.12)] w-[240px]"
      >
        <div className="relative shrink-0 size-[96px] animate-paint-dip">
          <img alt="" className="block max-w-none size-full" src="/assets/5484e.svg" />
        </div>
        <p className="font-bold text-[15px] text-[#001637] text-center">{label}</p>
        <p className="font-normal text-[12px] leading-[18px] text-[#5f5e5a] text-center">{hint}</p>
      </div>
    </div>
  );
}
