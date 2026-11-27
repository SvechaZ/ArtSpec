import { useState } from 'react';
import { AI_SUGGESTED_SPECS } from '../data/mockData';
import { SpecChip, SpecRequirement } from '../types';

export function NotInTestRoundModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="relative w-full max-w-[390px] h-full flex items-center justify-center px-[35px]">
        <button
          type="button"
          aria-label="ปิดหน้าต่าง"
          onClick={onClose}
          className="absolute inset-0 bg-[#001637]/45 cursor-pointer"
        />
        <div
          role="alertdialog"
          aria-modal="true"
          className="relative z-10 bg-white flex flex-col gap-[8px] items-center px-[20px] py-[24px] rounded-[16px] w-full max-w-[320px] shadow-[0px_8px_24px_rgba(0,22,55,0.18)]"
        >
          <p className="font-bold text-[16px] text-[#001637] text-center">
            ฟีเจอร์นี้ยังไม่อยู่ในรอบทดสอบ
          </p>
          <p className="font-normal text-[13px] leading-[20px] text-[#5f5e5a] text-center">
            ลองทำตามโจทย์ที่ได้รับต่อได้เลย กดปิดเพื่อกลับไปหน้าเดิม
          </p>
          <div className="h-[8px]" />
          <button
            type="button"
            aria-label="ปิด"
            onClick={onClose}
            className="bg-[#001637] flex h-[48px] items-center justify-center rounded-[8px] w-full cursor-pointer"
          >
            <span className="font-bold text-[13px] text-white">เข้าใจแล้ว</span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface EditSpecSheetProps {
  spec: SpecChip;
  onClose: () => void;
  onUpdateRequirement: (id: string, requirement: SpecRequirement) => void;
  onDelete: (id: string) => void;
}

export function EditSpecSheet({
  spec,
  onClose,
  onUpdateRequirement,
  onDelete,
}: EditSpecSheetProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="relative w-full max-w-[390px] h-full flex items-end">
        <button
          type="button"
          aria-label="ปิดหน้าต่างแก้ไขสเปค"
          onClick={onClose}
          className="absolute inset-0 bg-[#001637]/45 cursor-pointer"
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="แก้ไขสเปค"
          className="relative z-10 bg-white flex flex-col gap-[16px] items-start pb-[32px] pt-[8px] px-[16px] rounded-tl-[16px] rounded-tr-[16px] w-full shadow-[0px_-8px_24px_rgba(0,22,55,0.15)]"
        >
          <div className="flex justify-center w-full">
            <div className="bg-[#dde1ec] h-[4px] rounded-[2px] w-[40px]" />
          </div>
          <div className="flex items-center justify-between w-full">
            <p className="font-bold text-[18px] text-[#001637]">แก้ไขสเปค</p>
            <button
              type="button"
              aria-label="ปิด"
              onClick={onClose}
              className="flex h-[44px] items-center justify-center px-[8px] min-w-[60px] cursor-pointer"
            >
              <span className="font-semibold text-[13px] text-[#5f5e5a]">ยกเลิก</span>
            </button>
          </div>
          <div className="bg-[#f1f3fd] flex flex-col gap-[2px] items-start p-[12px] rounded-[8px] w-full">
            <p className="font-semibold text-[11px] text-[#5f5e5a]">สเปคที่กำลังแก้ไข</p>
            <p className="font-bold text-[16px] text-[#001637]">{spec.label}</p>
          </div>
          <p className="font-normal text-[12px] text-[#5f5e5a]">
            เลือกว่าร้านต้องมีสเปคนี้ตรงทุกประการ หรือให้ AI เสนอของใกล้เคียงได้
          </p>
          <button
            type="button"
            onClick={() => {
              onUpdateRequirement(spec.id, 'must-have');
              onClose();
            }}
            className={`flex flex-col gap-[2px] items-start p-[12px] rounded-[12px] text-left w-full cursor-pointer border ${
              spec.requirement === 'must-have'
                ? 'bg-[#f1f3fd] border-[1.5px] border-[#001637]'
                : 'bg-white border-[#6b7385]'
            }`}
          >
            <p className="font-bold text-[14px] text-[#001637]">ต้องตรง</p>
            <p className="font-normal text-[12px] text-[#5f5e5a]">
              ค้นหาเฉพาะร้านที่มีสเปคนี้ตรงทุกประการ
            </p>
          </button>
          <button
            type="button"
            onClick={() => {
              onUpdateRequirement(spec.id, 'flexible');
              onClose();
            }}
            className={`flex flex-col gap-[2px] items-start p-[12px] rounded-[12px] text-left w-full cursor-pointer border ${
              spec.requirement === 'flexible'
                ? 'bg-[#f1f3fd] border-[1.5px] border-[#001637]'
                : 'bg-white border-[#6b7385]'
            }`}
          >
            <p className="font-bold text-[14px] text-[#001637]">ยืดหยุ่นได้</p>
            <p className="font-normal text-[12px] text-[#5f5e5a]">
              ให้ AI เสนอของทดแทนที่ใกล้เคียงได้ พร้อมบอกผลต่อชิ้นงาน
            </p>
          </button>
          <button
            type="button"
            aria-label="ลบสเปคนี้"
            onClick={() => {
              onDelete(spec.id);
              onClose();
            }}
            className="bg-[#fef2f2] flex h-[44px] items-center justify-center rounded-[8px] w-full cursor-pointer"
          >
            <span className="font-bold text-[13px] text-[#b91c1c]">ลบสเปคนี้</span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface AddSpecSheetProps {
  existingLabels: string[];
  onClose: () => void;
  onAddSpec: (label: string) => void;
}

export function AddSpecSheet({ existingLabels, onClose, onAddSpec }: AddSpecSheetProps) {
  const [customText, setCustomText] = useState('');

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customText.trim();
    if (!trimmed) return;
    onAddSpec(trimmed);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="relative w-full max-w-[390px] h-full flex items-end">
        <button
          type="button"
          aria-label="ปิดหน้าต่างเพิ่มสเปคเอง"
          onClick={onClose}
          className="absolute inset-0 bg-[#001637]/45 cursor-pointer"
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="เพิ่มสเปคเอง"
          className="relative z-10 bg-white flex flex-col gap-[16px] items-start pb-[32px] pt-[8px] px-[16px] rounded-tl-[16px] rounded-tr-[16px] w-full shadow-[0px_-8px_24px_rgba(0,22,55,0.15)]"
        >
          <div className="flex justify-center w-full">
            <div className="bg-[#dde1ec] h-[4px] rounded-[2px] w-[40px]" />
          </div>
          <div className="flex items-center justify-between w-full">
            <p className="font-bold text-[18px] text-[#001637]">เพิ่มสเปคเอง</p>
            <button
              type="button"
              aria-label="ปิด"
              onClick={onClose}
              className="flex h-[44px] items-center justify-center px-[8px] min-w-[60px] cursor-pointer"
            >
              <span className="font-semibold text-[13px] text-[#5f5e5a]">ยกเลิก</span>
            </button>
          </div>
          <form onSubmit={handleCustomSubmit} className="flex gap-[8px] w-full">
            <input
              type="text"
              aria-label="ชื่อสเปค"
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="พิมพ์ชื่อวัสดุหรือสเปค เช่น เทปกาวกันน้ำ"
              className="flex-1 bg-white border border-[#6b7385] h-[48px] px-[12px] rounded-[8px] text-[14px] text-[#001637] placeholder:text-[#5f5e5a]"
            />
            {customText.trim() && (
              <button
                type="submit"
                className="bg-[#001637] text-white font-bold text-[13px] px-[16px] h-[48px] rounded-[8px] cursor-pointer shrink-0"
              >
                เพิ่ม
              </button>
            )}
          </form>
          <p className="font-semibold text-[12px] text-[#5f5e5a]">
            AI แนะนำจากโปรเจกต์สีน้ำ 50×70 cm
          </p>
          <div className="flex flex-col gap-[12px] w-full">
            {AI_SUGGESTED_SPECS.map((suggestion) => {
              const alreadyAdded = existingLabels.includes(suggestion);
              return (
                <button
                  key={suggestion}
                  type="button"
                  disabled={alreadyAdded}
                  aria-label={`เพิ่ม ${suggestion}`}
                  onClick={() => {
                    onAddSpec(suggestion);
                    onClose();
                  }}
                  className={`border border-[#dde1ec] flex h-[52px] items-center justify-between px-[12px] rounded-[8px] text-left w-full ${
                    alreadyAdded
                      ? 'bg-[#f1f3fd] opacity-60 cursor-not-allowed'
                      : 'bg-white cursor-pointer hover:bg-[#f9f9ff]'
                  }`}
                >
                  <span className="font-semibold text-[14px] text-[#001637]">{suggestion}</span>
                  <span className="font-bold text-[13px] text-[#001637]">
                    {alreadyAdded ? 'เพิ่มแล้ว' : '+ เพิ่ม'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

interface ShelfPhotoZoomModalProps {
  title: string;
  subtitle: string;
  imageSrc: string;
  onClose: () => void;
}

export function ShelfPhotoZoomModal({
  title,
  subtitle,
  imageSrc,
  onClose,
}: ShelfPhotoZoomModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="relative w-full max-w-[390px] h-full flex items-center justify-center px-[20px]">
        <button
          type="button"
          aria-label="ปิดรูปขยาย"
          onClick={onClose}
          className="absolute inset-0 bg-[#001637]/65 cursor-pointer"
        />
        <div
          role="dialog"
          aria-modal="true"
          className="relative z-10 bg-white rounded-[16px] overflow-hidden w-full shadow-[0px_12px_32px_rgba(0,22,55,0.25)]"
        >
          <div className="relative w-full h-[260px] bg-[#ebeef7]">
            <img src={imageSrc} alt={title} className="w-full h-full object-cover" />
          </div>
          <div className="p-[16px] flex flex-col gap-[6px]">
            <p className="font-bold text-[15px] text-[#001637]">{title}</p>
            <p className="text-[12px] text-[#15803d] font-semibold">{subtitle}</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-[8px] bg-[#001637] text-white font-bold text-[13px] h-[44px] rounded-[8px] w-full cursor-pointer"
            >
              ปิดรูปขยาย
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ReportSubmittedModalProps {
  reportId: string;
  onViewInAccount: () => void;
  onBackToTrack: () => void;
}

export function ReportSubmittedModal({
  reportId,
  onViewInAccount,
  onBackToTrack,
}: ReportSubmittedModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="relative w-full max-w-[390px] h-full flex items-center justify-center px-[35px]">
        <button
          type="button"
          aria-label="ปิด"
          onClick={onBackToTrack}
          className="absolute inset-0 bg-[#001637]/45 cursor-pointer"
        />
        <div
          role="alertdialog"
          aria-modal="true"
          aria-live="polite"
          className="relative z-10 bg-white drop-shadow-[0px_8px_12px_rgba(0,22,55,0.18)] flex flex-col gap-[8px] items-center pb-[20px] pt-[24px] px-[20px] rounded-[16px] w-full max-w-[320px]"
        >
          <div className="bg-[#15803d] flex items-center justify-center rounded-full size-[56px]">
            <img alt="" className="size-[30px]" src="/assets/055e1.svg" />
          </div>
          <p className="font-bold leading-[27px] text-[18px] text-[#15803d] text-center">
            รับเรื่องแจ้งปัญหาแล้ว
          </p>
          <p className="font-semibold leading-[20px] text-[13px] text-[#001637] text-center">
            เลขที่เรื่อง {reportId}
          </p>
          <p className="font-normal leading-[18px] text-[12px] text-[#5f5e5a] text-center">
            ร้านสมใจและทีม ArtSpec จะตรวจสอบภาพที่แนบและตอบกลับภายใน 24 ชม. ดูสถานะได้ที่ บัญชี ›
            เรื่องที่แจ้งปัญหา
          </p>
          <div className="h-[8px]" />
          <button
            type="button"
            aria-label="ดูเรื่องที่แจ้งในบัญชี"
            onClick={onViewInAccount}
            className="bg-[#001637] flex h-[48px] items-center justify-center rounded-[8px] w-full cursor-pointer"
          >
            <span className="font-bold text-[13px] text-white">ดูเรื่องที่แจ้งในบัญชี</span>
          </button>
          <button
            type="button"
            aria-label="กลับไปติดตามคำสั่งซื้อ"
            onClick={onBackToTrack}
            className="bg-white border-[1.5px] border-[#6b7385] flex h-[48px] items-center justify-center rounded-[8px] w-full cursor-pointer"
          >
            <span className="font-semibold leading-[20px] text-[13px] text-[#001637]">
              กลับไปติดตามคำสั่งซื้อ
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
