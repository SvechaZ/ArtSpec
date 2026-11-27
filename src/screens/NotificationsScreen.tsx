import { useState } from 'react';
import { NotificationItem, ScreenId } from '../types';

interface NotificationsScreenProps {
  notifications: NotificationItem[];
  onBack: () => void;
  onMarkAllRead: () => void;
  onSelectNotification: (id: string, target?: ScreenId) => void;
}

const FILTER_TABS = ['ทั้งหมด', 'คำสั่งซื้อ', 'AI และสเปค', 'ร้านค้า'] as const;

export function NotificationsScreen({
  notifications,
  onBack,
  onMarkAllRead,
  onSelectNotification,
}: NotificationsScreenProps) {
  const [selectedFilter, setSelectedFilter] =
    useState<(typeof FILTER_TABS)[number]>('ทั้งหมด');

  const unreadCount = notifications.filter((n) => n.unread).length;
  const filtered =
    selectedFilter === 'ทั้งหมด'
      ? notifications
      : notifications.filter((n) => n.category === selectedFilter);

  const todayItems = filtered.filter((n) => n.group === 'วันนี้');
  const yesterdayItems = filtered.filter((n) => n.group === 'เมื่อวาน');

  const iconSrcMap: Record<NotificationItem['iconType'], string> = {
    check: '/assets/ff879.svg',
    bike: '/assets/03d5d.svg',
    box: '/assets/c2cf1.svg',
    pay: '/assets/858e5.svg',
    spark: '/assets/b1018.svg',
    store: '/assets/78ad8.svg',
  };

  const renderGroup = (label: string, items: NotificationItem[]) => {
    if (items.length === 0) return null;
    return (
      <div className="flex flex-col gap-[8px] px-[16px] w-full">
        <p className="font-bold text-[12px] leading-[18px] text-[#5f5e5a]">{label}</p>
        <div
          role="list"
          className="bg-white border border-[#dde1ec] rounded-[12px] shadow-[0px_2px_12px_0px_rgba(23,43,77,0.06)] overflow-hidden w-full"
        >
          {items.map((item, idx) => {
            const bgClass =
              item.unread && item.highlighted === 'green'
                ? 'bg-[#ecfdf5]'
                : item.unread && item.highlighted === 'tint'
                ? 'bg-[#f1f3fd]'
                : 'bg-white';

            const badgeClass =
              item.highlighted === 'green'
                ? 'bg-[#15803d]'
                : item.highlighted === 'tint'
                ? 'bg-[#001637]'
                : 'bg-[#ebeef7]';

            const iconSrc =
              item.iconType === 'spark' && item.highlighted !== 'tint'
                ? '/assets/dd8d3.svg'
                : iconSrcMap[item.iconType];

            return (
              <div key={item.id}>
                {idx > 0 && <div className="bg-[#dde1ec] h-px w-full" />}
                <button
                  type="button"
                  role="listitem"
                  aria-label={`${item.unread ? 'ยังไม่ได้อ่าน: ' : ''}${item.title} ${item.time}`}
                  onClick={() => onSelectNotification(item.id, item.targetScreen)}
                  className={`${bgClass} flex gap-[12px] items-start min-h-[72px] p-[16px] text-left w-full cursor-pointer`}
                >
                  <div
                    className={`${badgeClass} flex items-center justify-center rounded-full shrink-0 size-[40px]`}
                  >
                    <img alt="" className="size-[20px]" src={iconSrc} />
                  </div>
                  <div className="flex-1 flex flex-col gap-[2px] min-w-0">
                    <p
                      className={`text-[13px] leading-[20px] text-[#001637] ${
                        item.unread ? 'font-bold' : 'font-semibold'
                      }`}
                    >
                      {item.title}
                    </p>
                    <p className="text-[12px] leading-[18px] text-[#5f5e5a]">{item.subtitle}</p>
                    <p
                      className={`text-[11px] leading-[17px] ${
                        item.unread
                          ? 'font-semibold text-[#001637]'
                          : 'font-normal text-[#5f5e5a]'
                      }`}
                    >
                      {item.time}
                      {item.unread ? ' · ยังไม่ได้อ่าน' : ''}
                    </p>
                  </div>
                  {item.unread && (
                    <img
                      alt=""
                      className="size-[10px] shrink-0 mt-[2px]"
                      src={
                        item.highlighted === 'green' ? '/assets/7b7c8.svg' : '/assets/1d0c5.svg'
                      }
                    />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-[#f9f9ff] min-h-full flex flex-col gap-[16px] pb-[40px]">
      <header className="flex flex-col gap-[8px] pt-[8px] px-[16px]">
        <div className="flex items-center justify-between w-full">
          <button
            type="button"
            aria-label="กลับ"
            onClick={onBack}
            className="flex gap-[8px] h-[44px] items-center cursor-pointer"
          >
            <img alt="" className="size-[20px]" src="/assets/043a0.svg" />
            <span className="font-semibold text-[13px] leading-[20px] text-[#001637]">กลับ</span>
          </button>
          {filtered.length > 0 && (
            <button
              type="button"
              aria-label="อ่านทั้งหมด"
              onClick={onMarkAllRead}
              className="flex h-[44px] items-center justify-center px-[8px] cursor-pointer"
            >
              <span className="font-semibold text-[13px] leading-[20px] text-[#001637] underline">
                อ่านทั้งหมด
              </span>
            </button>
          )}
        </div>

        <div className="flex gap-[8px] items-center">
          <h1 className="font-bold text-[24px] leading-[36px] text-[#001637]">การแจ้งเตือน</h1>
          {unreadCount > 0 && (
            <span className="bg-[#f1f3fd] border border-[#001637] px-[10px] py-[3px] rounded-full font-semibold text-[11px] leading-[17px] text-[#001637]">
              ใหม่ {unreadCount} รายการ
            </span>
          )}
        </div>
      </header>

      {/* Filter pills */}
      <div
        role="tablist"
        aria-label="กรองการแจ้งเตือน"
        className="flex gap-[8px] items-center overflow-x-auto no-scrollbar px-[16px]"
      >
        {FILTER_TABS.map((tab) => {
          const selected = selectedFilter === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setSelectedFilter(tab)}
              className="flex h-[44px] items-center shrink-0 cursor-pointer"
            >
              <span
                className={`px-[14px] py-[7px] rounded-full font-semibold text-[12px] leading-[18px] whitespace-nowrap ${
                  selected
                    ? 'bg-[#001637] text-white'
                    : 'bg-[#ebeef7] border border-[#6b7385] text-[#001637]'
                }`}
              >
                {tab}
              </span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="px-[16px] w-full">
          <div className="bg-white border border-[#dde1ec] flex flex-col gap-[8px] items-center p-[32px] rounded-[12px] w-full">
            <div className="bg-[#ebeef7] flex items-center justify-center rounded-full size-[64px]">
              <img alt="" className="size-[32px]" src="/assets/bf960.svg" />
            </div>
            <p className="font-bold text-[16px] leading-[24px] text-[#001637] text-center">
              ยังไม่มีการแจ้งเตือน
            </p>
            <p className="text-[12px] leading-[18px] text-[#5f5e5a] text-center">
              เมื่อมีอัปเดตคำสั่งซื้อ ผล AI หรือสต็อกจากร้านใกล้คุณ จะแสดงที่นี่
            </p>
          </div>
        </div>
      ) : (
        <>
          {renderGroup('วันนี้', todayItems)}
          {renderGroup('เมื่อวาน', yesterdayItems)}
        </>
      )}
    </div>
  );
}
