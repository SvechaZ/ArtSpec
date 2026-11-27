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
      className="sticky bottom-0 z-30 w-full backdrop-blur-[24px] bg-[#f9f9ff] border-t border-[#dde1ec] drop-shadow-[0px_-1px_6px_rgba(0,0,0,0.04)]"
    >
      <div className="flex h-[64px] items-center justify-around px-[4px] w-full">
        {tabs.map((tab) => {
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.target)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center min-h-[44px] min-w-[44px] px-[8px] py-[4px] rounded-[8px] shrink-0 cursor-pointer ${
                isActive ? 'bg-[#ebeef7]' : ''
              }`}
            >
              <span className={`relative shrink-0 ${tab.iconClass}`}>
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={isActive ? tab.activeIcon : tab.inactiveIcon}
                />
              </span>
              <span className="flex flex-col items-start pt-[2px] shrink-0">
                <span
                  className={`text-[11px] leading-[14px] tracking-[0.22px] font-normal whitespace-nowrap ${
                    isActive ? 'text-[#001637]' : 'text-[#5f5e5a]'
                  }`}
                >
                  {tab.label}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
