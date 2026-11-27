interface PageLoadingOverlayProps {
  label?: string;
  hint?: string;
}

// Matches Figma ArtSpec/Page loading (251:119). Figma offsets the skeleton 32px for the
// device status bar. That offset is not reproduced here, so skeleton coordinates start at 0.
export function PageLoadingOverlay({
  label = 'กำลังโหลด...',
  hint = 'กำลังผสมสีให้หน้าถัดไป รอสักครู่',
}: PageLoadingOverlayProps) {
  return (
    <div className="absolute inset-0 z-40 bg-white overflow-hidden" data-name="Loading · shared">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#f9f9ff] overflow-hidden animate-skeleton-pulse"
      >
        {/* Surfaces: two cards and the footer */}
        <div className="absolute left-[16px] right-[16px] top-[196px] h-[220px] bg-white border border-[#dde1ec] rounded-[12px]" />
        <div className="absolute left-[16px] right-[16px] top-[432px] h-[160px] bg-white border border-[#dde1ec] rounded-[12px]" />
        <div className="absolute left-0 right-0 top-[700px] h-[112px] bg-white border border-[#dde1ec]" />

        {/* Skeleton blocks (fill #ebeef7) */}
        <div className="absolute left-[16px] top-[16px] h-[32px] w-[120px] rounded-full bg-[#ebeef7]" />
        <div className="absolute left-[16px] top-[64px] h-[28px] w-[240px] rounded-[8px] bg-[#ebeef7]" />
        <div className="absolute left-[16px] top-[100px] h-[16px] w-[180px] rounded-[4px] bg-[#ebeef7]" />
        <div className="absolute left-[16px] right-[16px] top-[132px] h-[48px] rounded-[12px] bg-[#ebeef7]" />
        <div className="absolute left-[32px] top-[212px] size-[96px] rounded-[8px] bg-[#ebeef7]" />
        <div className="absolute left-[144px] top-[216px] h-[16px] w-[180px] rounded-[4px] bg-[#ebeef7]" />
        <div className="absolute left-[144px] top-[242px] h-[12px] w-[140px] rounded-[4px] bg-[#ebeef7]" />
        <div className="absolute left-[144px] top-[264px] h-[12px] w-[100px] rounded-[4px] bg-[#ebeef7]" />
        <div className="absolute left-[32px] right-[32px] top-[324px] h-[12px] rounded-[4px] bg-[#ebeef7]" />
        <div className="absolute left-[32px] top-[346px] h-[12px] w-[280px] rounded-[4px] bg-[#ebeef7]" />
        <div className="absolute left-[32px] top-[368px] h-[12px] w-[200px] rounded-[4px] bg-[#ebeef7]" />
        <div className="absolute left-[32px] top-[448px] h-[16px] w-[200px] rounded-[4px] bg-[#ebeef7]" />
        <div className="absolute left-[32px] right-[32px] top-[476px] h-[12px] rounded-[4px] bg-[#ebeef7]" />
        <div className="absolute left-[32px] top-[498px] h-[12px] w-[300px] rounded-[4px] bg-[#ebeef7]" />
        <div className="absolute left-[32px] right-[32px] top-[532px] h-[44px] rounded-[8px] bg-[#ebeef7]" />
        <div className="absolute left-[16px] right-[16px] top-[716px] h-[48px] rounded-[8px] bg-[#ebeef7]" />
      </div>

      {/* Loader card: centred in the 812px content area (Figma top 338.5 minus the 32px offset). */}
      <div
        role="status"
        aria-live="polite"
        aria-busy="true"
        className="absolute left-1/2 top-[406px] -translate-x-1/2 -translate-y-1/2 bg-white border border-[#dde1ec] flex flex-col gap-[8px] items-center p-[24px] rounded-[12px] shadow-[0px_8px_24px_0px_rgba(0,22,55,0.12)] w-[240px]"
      >
        <div className="relative shrink-0 size-[96px] animate-paint-dip">
          <div className="absolute inset-[-9.49%_0_0_0]">
            <img alt="" className="block max-w-none size-full" src="/assets/5484e.svg" />
          </div>
        </div>
        <p className="font-bold leading-[normal] text-[15px] text-[#001637] text-center">{label}</p>
        <p className="font-normal leading-[18px] text-[12px] text-[#5f5e5a] text-center">{hint}</p>
      </div>
    </div>
  );
}
