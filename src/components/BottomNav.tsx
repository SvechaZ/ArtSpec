import { BottomNavTab, ScreenId } from '../types';

interface BottomNavProps {
  active: BottomNavTab;
  onNavigate: (screen: ScreenId) => void;
}

export function BottomNav({ active, onNavigate }: BottomNavProps) {
  const tabs: {
    id: BottomNavTab;
    label: string;
    target: ScreenId;
    activeIcon: string;
    inactiveIcon: string;
    iconClass: string;
  }[] = [
    {
      id: 'Home',
      label: 'หน้าแรก',
      target: 'home',
      activeIcon: '/assets/43846.svg',
      inactiveIcon: '/assets/b316e.svg',
      iconClass: 'w-[16px] h-[18px]',
    },
    {
      id: 'Search',
      label: 'ค้นหา',
      target: 'search',
      activeIcon: '/assets/0de36.svg',
      inactiveIcon: '/assets/10e70.svg',
      iconClass: 'w-[18px] h-[18px]',
    },
    {
      id: 'Requests',
      label: 'ติดตามคำสั่งซื้อ',
      target: 'track',
      activeIcon: '/assets/88e63.svg',
      inactiveIcon: '/assets/18176.svg',
      iconClass: 'w-[18px] h-[20px]',
    },
    {
      id: 'Account',
      label: 'บัญชี',
      target: 'account',
      activeIcon: '/assets/a4a4d.svg',
      inactiveIcon: '/assets/41827.svg',
      iconClass: 'w-[16px] h-[16px]',
    },
  ];

  return (
    <nav
      aria-label="เมนูหลัก"
      className="sticky bottom-0 z-30 w-full backdrop-blur-[24px] bg-[#f9f9ff]/95 border-t border-[#dde1ec] shadow-[0px_-1px_6px_rgba(0,0,0,0.04)]"
    >
      <div className="grid grid-cols-4 h-[64px] items-center px-[4px]">
        {tabs.map((tab) => {
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.target)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center min-h-[44px] min-w-[44px] px-[6px] py-[4px] rounded-[8px] cursor-pointer transition-colors ${
                isActive ? 'bg-[#ebeef7]' : 'hover:bg-[#f1f3fd]'
              }`}
            >
              <div className={`relative shrink-0 flex items-center justify-center ${tab.iconClass}`}>
                <img
                  alt=""
                  className="block max-w-none size-full object-contain"
                  src={isActive ? tab.activeIcon : tab.inactiveIcon}
                />
              </div>
              <span
                className={`pt-[2px] text-[11px] leading-[14px] tracking-[0.22px] whitespace-nowrap ${
                  isActive ? 'text-[#001637] font-medium' : 'text-[#5f5e5a] font-normal'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
