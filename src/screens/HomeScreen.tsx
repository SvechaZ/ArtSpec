import { useState } from 'react';
import { SAMPLE_PROJECT_PROMPT } from '../data/mockData';
import { ScreenId, SpecChip } from '../types';

interface HomeScreenProps {
  prompt: string;
  onPromptChange: (val: string) => void;
  aiPhase: 'initial' | 'loading' | 'error' | 'expanded';
  onAnalyze: () => void;
  specs: SpecChip[];
  onEditSpec: (spec: SpecChip) => void;
  onDeleteSpec: (id: string) => void;
  onOpenAddSpec: () => void;
  onSearchStores: () => void;
  onOpenNotifications: () => void;
  unreadNotifCount: number;
  onOutOfScope: () => void;
  onNavigate: (screen: ScreenId) => void;
}

export function HomeScreen({
  prompt,
  onPromptChange,
  aiPhase,
  onAnalyze,
  specs,
  onEditSpec,
  onDeleteSpec,
  onOpenAddSpec,
  onSearchStores,
  onOpenNotifications,
  unreadNotifCount,
  onOutOfScope,
  onNavigate,
}: HomeScreenProps) {
  const [specEmptyError, setSpecEmptyError] = useState(false);

  const sizePaperSpecs = specs.filter((s) => s.group === 'ขนาดเฟรม / กระดาษ');
  const paintSpecs = specs.filter((s) => s.group === 'ประเภทสี');
  const customSpecs = specs.filter((s) => s.group === 'เพิ่มเอง');

  const isInitial = aiPhase === 'initial';
  const isLoading = aiPhase === 'loading';
  const isError = aiPhase === 'error';
  const isExpanded = aiPhase === 'expanded';
  // Every phase after 'initial' uses the longer copy in the AI card and the SOS panel.
  const isAiOpen = !isInitial;
  const isSamplePrompt = prompt.trim() === SAMPLE_PROJECT_PROMPT;

  const handleSearchClick = () => {
    if (specs.length === 0) {
      setSpecEmptyError(true);
      return;
    }
    setSpecEmptyError(false);
    onSearchStores();
  };

  const renderSpecGroup = (title: string, items: SpecChip[]) => {
    if (items.length === 0) return null;
    return (
      <div className="flex flex-col gap-[8px] items-start w-full">
        <p className="font-bold leading-[18px] text-[12px] text-[#5f5e5a]">{title}</p>
        {items.map((chip) => {
          const isMustHave = chip.requirement === 'must-have';
          const requirementLabel = isMustHave ? 'ต้องตรง' : 'ยืดหยุ่นได้';
          const subLabel = chip.isCustom ? `${requirementLabel} · เพิ่มโดยคุณ` : requirementLabel;
          return (
            <div
              key={chip.id}
              aria-label={`${chip.label}, ${subLabel}`}
              className={`flex gap-[4px] items-center min-h-[52px] pl-[16px] pr-[4px] rounded-[26px] w-full transition-colors ${
                isMustHave
                  ? 'bg-[#001637] text-white'
                  : 'bg-white border-[1.5px] border-[#6b7385] text-[#001637]'
              }`}
            >
              <button
                type="button"
                onClick={() => onEditSpec(chip)}
                className="flex-1 min-w-0 flex flex-col items-start py-[4px] text-left cursor-pointer"
              >
                <span className="font-semibold leading-[21px] text-[14px] w-full">
                  {chip.label}
                </span>
                <span
                  className={`font-normal leading-[17px] text-[11px] w-full ${
                    isMustHave ? 'text-white' : 'text-[#5f5e5a]'
                  }`}
                >
                  {subLabel}
                </span>
              </button>
              <button
                type="button"
                aria-label={`แก้ไข ${chip.label}`}
                onClick={() => onEditSpec(chip)}
                className="flex items-center justify-center shrink-0 size-[44px] cursor-pointer rounded-full"
              >
                <img
                  alt=""
                  className="size-[18px]"
                  src={isMustHave ? '/assets/28f7d.svg' : '/assets/1512e.svg'}
                />
              </button>
              <button
                type="button"
                aria-label={`ลบ ${chip.label}`}
                onClick={() => onDeleteSpec(chip.id)}
                className="flex items-center justify-center shrink-0 size-[44px] cursor-pointer rounded-full"
              >
                <img
                  alt=""
                  className="size-[18px]"
                  src={isMustHave ? '/assets/5639e.svg' : '/assets/e4a64.svg'}
                />
              </button>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="bg-[#f9f9ff] min-h-full flex flex-col relative pb-[24px]">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-20 backdrop-blur-[24px] bg-[#f9f9ff]/85 shadow-[0px_1px_8px_0px_rgba(0,0,0,0.03)] px-[16px] h-[64px] flex items-center justify-between">
        <div className="flex flex-col items-start">
          <p className="font-bold text-[16px] leading-[22px] tracking-[-0.4px] text-[#001637]">
            ArtSpec
          </p>
          <button
            type="button"
            onClick={onOutOfScope}
            className="flex items-center gap-[8px] min-h-[28px] cursor-pointer text-left"
          >
            <img alt="" className="h-[13.333px] w-[10.667px]" src="/assets/76e45.svg" />
            <span className="text-[12px] leading-[18px] tracking-[0.12px] text-[#44474e] whitespace-nowrap">
              ใกล้ มจธ. ประชาอุทิศ
            </span>
            <img alt="" className="h-[4.317px] w-[11px]" src="/assets/91cae.svg" />
          </button>
        </div>
        <button
          type="button"
          onClick={onOpenNotifications}
          aria-label={`การแจ้งเตือน ใหม่ ${unreadNotifCount} รายการ`}
          className="relative flex items-center justify-center rounded-full size-[44px] cursor-pointer hover:bg-[#ebeef7]/60"
        >
          <img alt="" className="h-[18.333px] w-[14.667px]" src="/assets/0a541.svg" />
          {unreadNotifCount > 0 && (
            <span className="absolute right-[10px] top-[10px] size-[8px] rounded-full bg-[#ba1a1a] ring-2 ring-[#f9f9ff]" />
          )}
        </button>
      </header>

      <main className="flex flex-col gap-[8px] px-[16px] pt-[14px]">
        {/* Dynamic Greeting & Search */}
        <section className="flex flex-col w-full">
          <h1 className="font-bold text-[28px] leading-[34px] tracking-[-0.7px] text-[#001637]">
            ค้นหาวัสดุสเปค
          </h1>

          <div className="flex flex-col gap-[12px] pt-[12px] w-full">
            <div className="bg-white drop-shadow-[0px_2px_6px_rgba(23,43,77,0.06)] flex items-center rounded-[12px] w-full relative">
              <div className="flex items-center shrink-0">
                <img alt="" className="h-[16.5px] w-[30.5px] shrink-0" src="/assets/14f2d.svg" />
              </div>
              <button
                type="button"
                onClick={onOutOfScope}
                className="flex-1 min-w-0 h-[48px] flex items-center pl-[12px] pr-[40px] text-left cursor-pointer"
              >
                <span className="text-[14px] text-[#75777f] tracking-[0.07px] truncate">
                  ค้นหาอุปกรณ์ศิลปะ แบรนด์ สเปกวัสดุ...
                </span>
              </button>
              <button
                type="button"
                aria-label="กรองข้อมูลละเอียด"
                onClick={onOutOfScope}
                className="absolute right-[8px] top-0 h-[48px] w-[29px] flex items-center justify-center cursor-pointer"
              >
                <img alt="" className="h-[48px] w-[29px]" src="/assets/4c163.svg" />
              </button>
            </div>

            <div className="flex gap-[10px] items-center overflow-x-auto no-scrollbar py-[2px] w-full">
              <button
                type="button"
                onClick={onOutOfScope}
                className="bg-[#ebeef7] flex gap-[6px] items-center px-[12px] py-[6px] rounded-[8px] shrink-0 cursor-pointer"
              >
                <img alt="" className="size-[11.25px]" src="/assets/db60c.svg" />
                <span className="font-semibold text-[12px] leading-[18px] text-[#001637] tracking-[0.12px] whitespace-nowrap">
                  กระดาษสีน้ำ 300 GSM
                </span>
              </button>
              <button
                type="button"
                onClick={onOutOfScope}
                className="bg-[#ebeef7] flex gap-[6px] items-center px-[12px] py-[6px] rounded-[8px] shrink-0 cursor-pointer"
              >
                <img alt="" className="size-[12.5px]" src="/assets/58aee.svg" />
                <span className="font-semibold text-[12px] leading-[18px] text-[#001637] tracking-[0.12px] whitespace-nowrap">
                  เฟรมผ้าใบลินิน
                </span>
              </button>
              <button
                type="button"
                onClick={onOutOfScope}
                className="bg-[#ebeef7] flex gap-[6px] items-center px-[12px] py-[6px] rounded-[8px] shrink-0 cursor-pointer"
              >
                <img alt="" className="h-[11.243px] w-[11.875px]" src="/assets/9951b.svg" />
                <span className="font-semibold text-[12px] leading-[18px] text-[#001637] tracking-[0.12px] whitespace-nowrap">
                  พู่กันขนสัตว์แท้ Kolinsky
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* AI Project Analyzer Card */}
        <section
          aria-busy={isLoading ? 'true' : undefined}
          className={`bg-white drop-shadow-[0px_2px_6px_rgba(23,43,77,0.06)] flex flex-col gap-[12px] items-start p-[16px] rounded-[12px] w-full ${
            isLoading || isError ? 'border-[1.5px] border-[#001637]' : ''
          }`}
        >
          <div
            className={`flex gap-[12px] w-full ${isInitial ? 'items-center justify-center' : 'items-start'}`}
          >
            <div
              className={`flex items-center justify-center rounded-[10px] shrink-0 size-[40px] ${
                isLoading || isError ? 'bg-[#f1f3fd]' : ''
              }`}
            >
              <img alt="" className="size-[22px]" src="/assets/ca6a6.svg" />
            </div>
            <div className="flex-1 min-w-0 flex flex-col gap-[2px]">
              <h2 className="font-bold leading-[24px] text-[16px] text-[#001637]">
                ให้ AI ช่วยจัดลิสต์จากโปรเจกต์ของคุณ
              </h2>
              {(isLoading || isError) && (
                <p className="font-normal leading-[18px] text-[12px] text-[#5f5e5a]">
                  พิมพ์แนวงาน ขนาดเฟรม หรือแนบภาพร่าง
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-[6px] w-full">
            <div className="flex items-center justify-between w-full">
              <label
                htmlFor="project-prompt-input"
                className="font-semibold leading-[18px] text-[12px] text-[#001637]"
              >
                อธิบายโปรเจกต์ของคุณ
              </label>
              {!isLoading && !prompt.trim() && (
                <button
                  type="button"
                  onClick={() => onPromptChange(SAMPLE_PROJECT_PROMPT)}
                  className="text-[11px] font-semibold text-[#002766] underline cursor-pointer"
                >
                  ใช้ข้อความตัวอย่าง
                </button>
              )}
            </div>
            <textarea
              id="project-prompt-input"
              aria-label="รายละเอียดโปรเจกต์"
              aria-invalid={isError ? 'true' : undefined}
              aria-describedby={isError ? 'prompt-error' : undefined}
              disabled={isLoading}
              rows={2}
              value={prompt}
              onChange={(e) => onPromptChange(e.target.value)}
              placeholder="พิมพ์แนวงาน ขนาดเฟรม หรือแนบภาพร่าง..."
              className={`bg-white min-h-[72px] p-[12px] rounded-[8px] w-full text-[14px] leading-[21px] text-[#001637] placeholder:text-[#5f5e5a] resize-none ${
                isError
                  ? 'border-[1.5px] border-[#b91c1c]'
                  : 'border border-[#6b7385]'
              } ${isLoading ? 'opacity-60' : ''}`}
            />

            {isError && (
              <div
                id="prompt-error"
                role="alert"
                className="bg-[#fef2f2] flex gap-[8px] items-center p-[12px] rounded-[8px] w-full"
              >
                <img alt="" className="size-[18px] shrink-0" src="/assets/2e088.svg" />
                <p className="flex-1 min-w-0 font-semibold leading-[20px] text-[13px] text-[#b91c1c]">
                  กรุณาพิมพ์รายละเอียดโปรเจกต์ก่อนกดวิเคราะห์
                </p>
              </div>
            )}
          </div>

          <div className="flex gap-[8px] items-start w-full">
            <button
              type="button"
              disabled={isLoading}
              aria-label="แนบรูป Reference"
              onClick={onOutOfScope}
              className={`bg-white border-[1.5px] border-[#6b7385] flex flex-1 gap-[8px] h-[48px] items-center justify-center rounded-[8px] cursor-pointer ${
                isLoading ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <img alt="" className="size-[18px]" src="/assets/21c1a.svg" />
              <span className="font-semibold leading-[21px] text-[14px] text-[#001637] whitespace-nowrap">
                {isAiOpen ? 'แนบรูป Reference' : 'แนบรูป Ref'}
              </span>
            </button>

            <button
              type="button"
              disabled={isLoading}
              aria-label="วิเคราะห์สเปค"
              onClick={onAnalyze}
              className={`flex flex-1 h-[48px] items-center justify-center rounded-[8px] font-semibold leading-[21px] text-[14px] whitespace-nowrap transition-colors ${
                isLoading
                  ? 'bg-[#002766] text-white opacity-60 cursor-wait'
                  : isExpanded && isSamplePrompt
                  ? 'bg-[#ebeef7] text-[#75777f] cursor-pointer'
                  : 'bg-[#002766] text-white cursor-pointer'
              }`}
            >
              {isLoading ? 'กำลังวิเคราะห์...' : 'วิเคราะห์สเปค'}
            </button>
          </div>

          {/* 1A-L AI Loading State */}
          {isLoading && (
            <div
              aria-live="polite"
              aria-busy="true"
              className="flex flex-col gap-[12px] items-start w-full"
            >
              <div className="flex gap-[12px] items-center w-full">
                <img
                  alt=""
                  className="size-[24px] shrink-0 animate-spin-loader"
                  src="/assets/fc3b7.svg"
                />
                <p className="flex-1 min-w-0 font-semibold leading-[20px] text-[13px] text-[#001637]">
                  AI กำลังวิเคราะห์ขนาดเฟรมและประเภทสี...
                </p>
              </div>
              <div className="bg-gradient-to-r from-[#ebeef7] via-white to-[#ebeef7] h-[48px] rounded-[8px] w-full animate-shimmer" />
              <div className="bg-gradient-to-r from-[#ebeef7] via-white to-[#ebeef7] h-[20px] rounded-[8px] w-full animate-shimmer" />
              <div className="bg-gradient-to-r from-[#ebeef7] via-white to-[#ebeef7] h-[20px] rounded-[8px] w-[220px] animate-shimmer" />
            </div>
          )}

          {/* 1B Inline Expanded AI Spec Checklist */}
          {isExpanded && (
            <>
              <div className="bg-[#dde1ec] h-px w-full" />
              <div
                aria-live="polite"
                className="flex flex-col gap-[12px] items-start w-full"
              >
                <p className="font-normal leading-[18px] text-[12px] text-[#5f5e5a]">
                  แตะเพื่อแก้ไขหรือลบสเปคที่ไม่ต้องการก่อนค้นหา
                </p>

                {specs.length === 0 && (
                  <div
                    role="status"
                    className="bg-[#f1f3fd] border border-dashed border-[#6b7385] flex flex-col gap-[8px] items-center overflow-hidden p-[16px] rounded-[12px] w-full"
                  >
                    <p className="font-bold leading-[normal] text-[14px] text-[#001637] text-center w-full">
                      ยังไม่มีสเปคในลิสต์
                    </p>
                    <p className="font-normal leading-[18px] text-[12px] text-[#5f5e5a] text-center w-full">
                      ต้องมีอย่างน้อย 1 สเปคเพื่อค้นหาร้านที่มีของครบ เพิ่มสเปคเอง หรือให้ AI วิเคราะห์ใหม่จากโปรเจกต์เดิม
                    </p>
                    <div className="flex gap-[8px] items-start w-full">
                      <button
                        type="button"
                        onClick={onOpenAddSpec}
                        className="bg-white border border-[#6b7385] flex flex-1 h-[44px] items-center justify-center min-w-0 overflow-hidden px-[12px] rounded-[8px] cursor-pointer"
                      >
                        <span className="font-bold leading-[normal] text-[13px] text-[#001637] whitespace-nowrap">
                          + เพิ่มสเปคเอง
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={onAnalyze}
                        className="bg-[#001637] flex flex-1 h-[44px] items-center justify-center min-w-0 overflow-hidden px-[12px] rounded-[8px] cursor-pointer"
                      >
                        <span className="font-bold leading-[normal] text-[13px] text-white whitespace-nowrap">
                          ให้ AI วิเคราะห์ใหม่
                        </span>
                      </button>
                    </div>
                  </div>
                )}

                {renderSpecGroup('ขนาดเฟรม / กระดาษ', sizePaperSpecs)}
                {renderSpecGroup('ประเภทสี', paintSpecs)}
                {renderSpecGroup('เพิ่มเอง', customSpecs)}

                <button
                  type="button"
                  aria-label="เพิ่มหมวดหรือสเปคเอง"
                  onClick={onOpenAddSpec}
                  className="flex gap-[8px] items-center cursor-pointer"
                >
                  <img alt="" className="size-[16px]" src="/assets/9da29.svg" />
                  <span className="font-semibold leading-[20px] text-[13px] text-[#001637]">
                    เพิ่มหมวดหรือสเปคเอง
                  </span>
                </button>

                {specEmptyError && (
                  <div
                    id="spec-error"
                    role="alert"
                    className="bg-[#fef2f2] flex gap-[8px] items-center p-[12px] rounded-[8px] w-full"
                  >
                    <img alt="" className="size-[18px] shrink-0" src="/assets/2e088.svg" />
                    <p className="flex-1 min-w-0 font-semibold leading-[20px] text-[13px] text-[#b91c1c]">
                      เลือกอย่างน้อย 1 สเปคก่อนค้นหาร้าน
                    </p>
                  </div>
                )}
              </div>

              <button
                type="button"
                aria-label="ค้นหาร้านที่มีของครบตามสเปคที่เลือก"
                aria-describedby={specEmptyError ? 'spec-error' : undefined}
                onClick={handleSearchClick}
                className="bg-[#002766] flex font-bold h-[48px] items-center justify-center leading-[21px] rounded-[8px] text-[14px] text-white w-full whitespace-nowrap cursor-pointer"
              >
                ค้นหาร้านที่มีของครบ ({specs.length} สเปค)
              </button>
            </>
          )}
        </section>

        {/* Deadline SOS Panel */}
        <section className={`${isInitial ? 'pt-[8px]' : ''} w-full`}>
          <div className="bg-[#172b4d] flex flex-col items-start overflow-hidden p-[20px] relative rounded-[12px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] w-full">
            <div className="absolute bg-[#002766]/40 blur-[40px] bottom-[-39.5px] right-[-40px] rounded-full size-[176px] pointer-events-none" />
            <div className="relative flex flex-col w-full">
              <div className="flex items-start justify-between w-full">
                <div className="backdrop-blur-[12px] bg-white/10 flex gap-[6px] items-center px-[10px] py-[4px] rounded-[6px]">
                  <img alt="" className="h-[13.333px] w-[10.667px]" src="/assets/a5f65.svg" />
                  <span className="font-bold text-[#d7e2ff] text-[11px] leading-[14px] tracking-[0.55px] uppercase">
                    {isAiOpen ? 'บริการเร่งด่วนสำหรับศิลปิน' : 'บริการเร่งด่วน'}
                  </span>
                </div>
                <div className="bg-[#ffb436] px-[8px] py-[2px] rounded-[4px]">
                  <span className="font-bold text-[11px] leading-[14px] text-white tracking-[0.22px]">
                    24/7 Priority
                  </span>
                </div>
              </div>

              <div className="pt-[15px] flex flex-col gap-[4px] w-full">
                <h2 className="font-bold text-[22px] leading-[27.5px] tracking-[-0.33px] text-white">
                  {isAiOpen ? 'Deadline SOS ด่วนพิเศษ' : 'ส่งด่วนพิเศษ'}
                </h2>
                {isAiOpen && (
                  <p className="font-normal text-[12px] leading-[18px] tracking-[0.12px] text-[#8093bb]">
                    จัดส่งด่วนภายใน 30-45 นาที สำหรับส่งธีสิส โปรเจกต์จัด แสดง และงานนิทรรศการเร่งด่วน การันตีตรวจสอบสต็อกเรียล ไทม์
                  </p>
                )}
              </div>

              <div className="pt-[16px] w-full">
                <div className="backdrop-blur-[4px] bg-white/10 flex gap-[10px] items-start p-[12px] rounded-[8px] w-full">
                  <div className="flex flex-1 gap-[8px] items-center min-w-0">
                    <img alt="" className="h-[15.75px] w-[16.5px] shrink-0" src="/assets/84b48.svg" />
                    <div className="flex flex-col min-w-0">
                      <span className="font-semibold text-[#d7e2ff] text-[11px] leading-[14px] tracking-[0.22px]">
                        ยืนยันเบอร์สี/เกรน
                      </span>
                      <span className="font-normal text-[#8093bb] text-[10px] leading-[22px] tracking-[0.07px]">
                        ตรงเกรดศิลปิน 100%
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 gap-[8px] items-center min-w-0">
                    <img alt="" className="h-[10.5px] w-[18px] shrink-0" src="/assets/d8a9f.svg" />
                    <div className="flex flex-col min-w-0">
                      <span className="font-bold text-[#d7e2ff] text-[11px] leading-[14px] tracking-[0.22px]">
                        ไรเดอร์แพ็กพิเศษ
                      </span>
                      <span className="font-normal text-[#8093bb] text-[10px] leading-[22px] tracking-[0.07px]">
                        กันยับ กันแดด กันกระแทก
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-[16px] w-full">
                <button
                  type="button"
                  onClick={() => onNavigate('express-search')}
                  className="bg-[#5c8eff] flex gap-[8px] h-[48px] items-center justify-center rounded-[8px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] w-full cursor-pointer"
                >
                  <span className="font-bold text-[16px] leading-[22px] text-white tracking-[-0.08px]">
                    ค้นหาวัสดุด่วนใกล้ฉัน
                  </span>
                  <img alt="" className="h-[16.667px] w-[13.333px]" src="/assets/24bf6.svg" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Categories by Medium */}
        <section className="pt-[8px] w-full">
          <div className="flex items-center justify-between w-full">
            <div className="flex flex-col">
              <h2 className="font-bold text-[18px] leading-[24px] tracking-[-0.18px] text-[#001637]">
                สำรวจงาน
              </h2>
              <p className="text-[11px] leading-[14px] tracking-[0.22px] text-[#5f5e5a]">
                จัดหมวดตามคุณสมบัติทางเคมีและโครงสร้างฟิสิกส์
              </p>
            </div>
            <button
              type="button"
              onClick={onOutOfScope}
              className="font-bold text-[11px] leading-[14px] tracking-[0.22px] text-[#002766] cursor-pointer py-[8px]"
            >
              ดูทั้งหมด
            </button>
          </div>

          <div className="pt-[12px] grid grid-cols-3 gap-[10px] w-full">
            {[
              { label: 'Watercolor', icon: '/assets/cfaea.svg', iconCls: 'h-[20px] w-[16px]' },
              { label: 'Drawing & Ink', icon: '/assets/c7c9d.svg', iconCls: 'h-[18px] w-[19px]' },
              { label: 'Printmaking', icon: '/assets/4c014.svg', iconCls: 'h-[19.05px] w-[18px]' },
              { label: 'Prototyping', icon: '/assets/5b077.svg', iconCls: 'size-[20px]' },
              { label: 'Painting', icon: '/assets/6da92.svg', iconCls: 'h-[19px] w-[16px]' },
              { label: 'Drafting', icon: '/assets/006af.svg', iconCls: 'h-[18px] w-[11px]' },
            ].map((cat) => (
              <button
                key={cat.label}
                type="button"
                onClick={onOutOfScope}
                className="bg-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col items-center justify-center p-[12px] rounded-[12px] h-[112px] cursor-pointer"
              >
                <div className="bg-[#f1f3fd] flex items-center justify-center rounded-full size-[48px]">
                  <img alt="" className={cat.iconCls} src={cat.icon} />
                </div>
                <span className="pt-[8px] font-bold text-[12px] leading-[14px] tracking-[0.12px] text-[#001637] text-center whitespace-nowrap">
                  {cat.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Recently Viewed Technical Specs */}
        <section className="pt-[8px] w-full">
          <div className="flex items-center justify-between w-full">
            <div className="flex flex-col">
              <h2 className="font-semibold text-[18px] leading-[24px] tracking-[-0.18px] text-[#001637]">
                สินค้าที่ดูล่าสุด
              </h2>
              <p className="font-normal text-[11px] leading-[14px] tracking-[0.22px] text-[#5f5e5a]">
                บันทึกพารามิเตอร์เพื่อการเทียบเคียงผลงาน
              </p>
            </div>
            <button
              type="button"
              aria-label="รีเฟรชสินค้าที่ดูล่าสุด"
              onClick={onOutOfScope}
              className="h-[26.333px] w-[21.333px] flex items-center justify-center cursor-pointer"
            >
              <img alt="" className="h-[26.333px] w-[21.333px]" src="/assets/5b28a.svg" />
            </button>
          </div>

          {/* Product Spec Card 1 */}
          <div className="pt-[12px] w-full">
            <div className="bg-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col p-[16px] rounded-[12px] w-full">
              <div className="flex gap-[12px] items-start w-full">
                <div className="bg-[#f1f3fd] overflow-hidden relative rounded-[8px] shrink-0 size-[96px]">
                  <img
                    alt="Arches Aquarelle 300 GSM"
                    className="h-full w-full object-cover"
                    src="/assets/ef832.png"
                  />
                  <span className="absolute bg-[#f9f9ff]/90 bottom-[4px] left-[4px] px-[6px] py-[2px] rounded-[4px] font-bold leading-[22px] text-[9px] tracking-[-0.225px] text-[#001637] uppercase">
                    COTTON
                  </span>
                </div>
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-center justify-between gap-[4px]">
                      <span className="font-medium text-[11px] leading-[14px] tracking-[0.22px] text-[#5f5e5a]">
                        Arches France
                      </span>
                      <span className="bg-[#ecfdf5] flex items-center gap-[4px] px-[6px] py-[2px] rounded-[4px] text-[11px] leading-[22px] tracking-[0.07px] font-medium text-[#047857]">
                        <span className="size-[6px] rounded-full bg-[#059669]" />
                        พร้อมส่ง
                      </span>
                    </div>
                    <h3 className="font-bold text-[16px] leading-[22px] tracking-[-0.08px] text-[#001637]">
                      Arches Aquarelle 300 GSM
                    </h3>
                    <p className="text-[12px] leading-[18px] tracking-[0.12px] text-[#5f5e5a]">
                      Cold Pressed Rough Grain • แผ่นใหญ่ 56x76 ซม.
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-[4px]">
                    <div className="flex items-baseline gap-[4px]">
                      <span className="font-bold text-[18px] leading-[24px] tracking-[-0.18px] text-[#001637]">
                        ฿380
                      </span>
                      <span className="text-[11px] leading-[14px] tracking-[0.22px] text-[#5f5e5a]">
                        / แผ่น
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={onOutOfScope}
                      className="bg-[#5c8eff] px-[12px] py-[6px] rounded-[8px] font-semibold text-[13px] leading-[22px] tracking-[0.07px] text-white cursor-pointer"
                    >
                      สั่งด่วน
                    </button>
                  </div>
                </div>
              </div>
              <div className="pt-[12px] w-full">
                <div className="bg-[#f1f3fd] grid grid-cols-3 gap-[6px] p-[8px] rounded-[8px] w-full text-center">
                  <div>
                    <p className="font-bold text-[11px] leading-[14px] tracking-[0.88px] text-[#5f5e5a] uppercase">
                      GRAMMAGE
                    </p>
                    <p className="font-bold text-[12px] leading-[16px] tracking-[0.24px] text-[#001637]">300 GSM</p>
                  </div>
                  <div>
                    <p className="font-bold text-[11px] leading-[14px] tracking-[0.88px] text-[#5f5e5a] uppercase">
                      COMPOSITION
                    </p>
                    <p className="font-bold text-[12px] leading-[16px] tracking-[0.24px] text-[#001637]">100% Rag</p>
                  </div>
                  <div>
                    <p className="font-bold text-[11px] leading-[14px] tracking-[0.88px] text-[#5f5e5a] uppercase">
                      PH RESERVE
                    </p>
                    <p className="font-bold text-[12px] leading-[16px] tracking-[0.24px] text-[#001637]">Acid-Free</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Spec Card 2 */}
          <div className="pt-[12px] w-full">
            <div className="bg-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col p-[16px] rounded-[12px] w-full">
              <div className="flex gap-[12px] items-start w-full">
                <div className="bg-[#f1f3fd] overflow-hidden relative rounded-[8px] shrink-0 size-[96px]">
                  <img
                    alt="French Ultramarine Extra"
                    className="h-full w-full object-cover"
                    src="/assets/c2d22.png"
                  />
                  <span className="absolute bg-[#f9f9ff]/90 bottom-[4px] left-[4px] px-[6px] py-[2px] rounded-[4px] font-bold leading-[22px] text-[9px] tracking-[-0.225px] text-[#001637] uppercase">
                    PB29
                  </span>
                </div>
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-center justify-between gap-[4px]">
                      <span className="font-medium text-[11px] leading-[14px] tracking-[0.22px] text-[#5f5e5a]">
                        Old Holland Classic
                      </span>
                      <span className="bg-[#fffbeb] flex items-center gap-[4px] px-[6px] py-[2px] rounded-[4px] text-[11px] leading-[22px] tracking-[0.07px] font-medium text-[#b45309]">
                        <span className="size-[6px] rounded-full bg-[#f59e0b]" />
                        เหลือ 2 หลอด
                      </span>
                    </div>
                    <h3 className="font-bold text-[16px] leading-[22px] tracking-[-0.08px] text-[#001637]">
                      French Ultramarine Extra
                    </h3>
                    <p className="text-[12px] leading-[18px] tracking-[0.12px] text-[#5f5e5a]">
                      Oil Color เกรดมาสเตอร์ • 40 ml
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-[4px]">
                    <span className="font-bold text-[18px] leading-[24px] tracking-[-0.18px] text-[#001637]">
                      ฿850
                    </span>
                    <button
                      type="button"
                      onClick={onOutOfScope}
                      className="bg-[#5c8eff] px-[12px] py-[6px] rounded-[8px] font-semibold text-[13px] leading-[22px] tracking-[0.07px] text-white cursor-pointer"
                    >
                      สั่งด่วน
                    </button>
                  </div>
                </div>
              </div>
              <div className="pt-[12px] w-full">
                <div className="bg-[#f1f3fd] grid grid-cols-3 gap-[6px] p-[8px] rounded-[8px] w-full text-center">
                  <div>
                    <p className="font-bold text-[11px] leading-[14px] tracking-[0.88px] text-[#5f5e5a] uppercase">
                      PIGMENT
                    </p>
                    <p className="font-bold text-[12px] leading-[16px] tracking-[0.24px] text-[#001637]">PB29 (Pure)</p>
                  </div>
                  <div>
                    <p className="font-bold text-[11px] leading-[14px] tracking-[0.88px] text-[#5f5e5a] uppercase">
                      LIGHTFASTNESS
                    </p>
                    <p className="font-bold text-[12px] leading-[16px] tracking-[0.24px] text-[#001637]">ASTM I (Max)</p>
                  </div>
                  <div>
                    <p className="font-bold text-[11px] leading-[14px] tracking-[0.88px] text-[#5f5e5a] uppercase">
                      OPACITY
                    </p>
                    <p className="font-bold text-[12px] leading-[16px] tracking-[0.24px] text-[#001637]">Semi-Opaque</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Verified Specialist Art Stores Nearby */}
        <section className="pt-[8px] w-full">
          <div className="flex items-center justify-between w-full">
            <div className="flex flex-col">
              <h2 className="font-bold text-[18px] leading-[24px] tracking-[-0.18px] text-[#001637]">
                ร้านศิลปะเฉพาะทางใกล้เคียง
              </h2>
              <p className="text-[11px] leading-[14px] tracking-[0.22px] text-[#5f5e5a]">
                ยืนยันความถูกต้องของสต็อกและระยะจัดส่งด่วน
              </p>
            </div>
            <button
              type="button"
              onClick={onOutOfScope}
              className="font-bold text-[11px] leading-[14px] tracking-[0.22px] text-[#002766] cursor-pointer py-[8px]"
            >
              แผนที่คลัง
            </button>
          </div>

          <div className="pt-[12px] flex flex-col gap-[12px] w-full">
            <div className="bg-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] p-[16px] rounded-[12px] flex flex-col gap-[12px]">
              <div className="flex items-start justify-between">
                <div className="flex gap-[12px] items-center">
                  <div className="bg-[#ebeef7] rounded-[12px] size-[48px] flex items-center justify-center font-bold text-[18px] leading-[28px] tracking-[0.07px] text-[#001637]">
                    AS
                  </div>
                  <div>
                    <div className="flex items-center gap-[6px]">
                      <h3 className="font-bold text-[16px] leading-[22px] tracking-[-0.08px] text-[#001637]">
                        Atelier Siam Fine Arts
                      </h3>
                      <img alt="" className="h-[14px] w-[14.667px]" src="/assets/07b57.svg" />
                    </div>
                    <p className="text-[12px] leading-[18px] tracking-[0.12px] text-[#5f5e5a]">
                      แยกปทุมวัน • ถัดจากหอศิลป์ BACC
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[12px] leading-[16px] tracking-[0.24px] text-[#001637]">800 ม.</p>
                  <p className="font-medium text-[11px] leading-[14px] tracking-[0.22px] text-[#5f5e5a]">~15 นาที</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-[4px]">
                <div className="flex gap-[8px] items-center flex-wrap">
                  <span className="bg-[#e5e8f2] px-[8px] py-[2px] rounded-[4px] font-semibold text-[11px] leading-[22px] tracking-[0.07px] text-[#001637]">
                    กระดาษพิมพ์ & สีน้ำ
                  </span>
                  <span className="bg-[#ecfdf5] flex items-center gap-[4px] px-[8px] py-[2px] rounded-[4px] text-[11px] leading-[22px] tracking-[0.07px] text-[#065f46]">
                    <span className="size-[6px] rounded-full bg-[#059669]" />
                    ตรวจสอบสต็อกแล้ว
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onOutOfScope}
                  className="flex items-center gap-[2px] font-bold text-[12px] leading-[18px] tracking-[0.12px] text-[#001637] cursor-pointer shrink-0"
                >
                  <span>เข้าชมร้าน</span>
                  <img alt="" className="h-[8px] w-[4.933px]" src="/assets/b04cc.svg" />
                </button>
              </div>
            </div>

            <div className="bg-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] p-[16px] rounded-[12px] flex flex-col gap-[12px]">
              <div className="flex items-start justify-between">
                <div className="flex gap-[12px] items-center">
                  <div className="bg-[#ebeef7] rounded-[12px] h-[48px] w-[42.44px] flex items-center justify-center font-bold text-[18px] leading-[28px] tracking-[0.07px] text-[#001637]">
                    CR
                  </div>
                  <div>
                    <div className="flex items-center gap-[6px]">
                      <h3 className="font-bold text-[16px] leading-[22px] tracking-[-0.08px] text-[#001637]">
                        Craft & Architecture Station
                      </h3>
                      <img alt="" className="h-[14px] w-[14.667px]" src="/assets/07b57.svg" />
                    </div>
                    <p className="text-[12px] leading-[18px] tracking-[0.12px] text-[#5f5e5a]">สยามสแควร์ ซอย 1</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-bold text-[12px] leading-[16px] tracking-[0.24px] text-[#001637]">1.2 กม.</p>
                  <p className="font-medium text-[11px] leading-[14px] tracking-[0.22px] text-[#5f5e5a]">~25 นาที</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-[4px]">
                <div className="flex gap-[8px] items-center flex-wrap">
                  <span className="bg-[#e5e8f2] px-[8px] py-[2px] rounded-[4px] font-semibold text-[11px] leading-[22px] tracking-[0.07px] text-[#001637]">
                    โมเดล & งานดราฟต์
                  </span>
                  <span className="bg-[#ecfdf5] flex items-center gap-[4px] px-[8px] py-[2px] rounded-[4px] text-[11px] leading-[22px] tracking-[0.07px] text-[#065f46]">
                    <span className="size-[6px] rounded-full bg-[#059669]" />
                    ตรวจสอบสต็อกแล้ว
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onOutOfScope}
                  className="flex items-center gap-[2px] font-bold text-[12px] leading-[18px] tracking-[0.12px] text-[#001637] cursor-pointer shrink-0"
                >
                  <span>เข้าชมร้าน</span>
                  <img alt="" className="h-[8px] w-[4.933px]" src="/assets/b04cc.svg" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Verification Standards & Atelier Guarantee */}
        <section className="w-full">
          <div className="bg-[#e5e8f2] flex gap-[12px] items-center p-[16px] rounded-[12px] w-full">
            <div className="bg-white flex items-center justify-center rounded-full shrink-0 size-[40px]">
              <img alt="" className="h-[15px] w-[15.048px]" src="/assets/e5e8a.svg" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-[13px] leading-[22px] tracking-[0.07px] text-[#001637]">
                มาตรฐานตรวจสอบสเปกทางกายภาพ
              </p>
              <p className="font-medium text-[11px] leading-[14px] tracking-[0.22px] text-[#5f5e5a]">
                รายงานดัชนีเม็ดสี ทนแสง ASTM และอายุความยืดหยุ่น ของกาวได้รับการรับรองจากแล็บศิลปะอนุรักษ์
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
