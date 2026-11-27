import { useCallback, useEffect, useRef, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import {
  AddSpecSheet,
  EditSpecSheet,
  NotInTestRoundModal,
  ReportSubmittedModal,
  ShelfPhotoZoomModal,
} from './components/Overlays';
import { PageLoadingOverlay } from './components/PageLoadingOverlay';
import {
  INITIAL_AI_SPECS,
  INITIAL_NOTIFICATIONS,
  INITIAL_REPORTS,
} from './data/mockData';
import { AccountScreen } from './screens/AccountScreen';
import { ComparatorScreen } from './screens/ComparatorScreen';
import { ConfirmOrderScreen } from './screens/ConfirmOrderScreen';
import { ExpressSearchScreen } from './screens/ExpressSearchScreen';
import { HomeScreen } from './screens/HomeScreen';
import { MyReportsScreen } from './screens/MyReportsScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { PaymentCompleteScreen } from './screens/PaymentCompleteScreen';
import { PaymentQRScreen } from './screens/PaymentQRScreen';
import { ReportIssueScreen } from './screens/ReportIssueScreen';
import { SearchResultsScreen } from './screens/SearchResultsScreen';
import { TrackOrderScreen } from './screens/TrackOrderScreen';
import {
  BottomNavTab,
  ExpressSelection,
  NotificationItem,
  ReportRecord,
  ScreenId,
  SearchCartState,
  SpecChip,
  SpecRequirement,
} from './types';

export function App() {
  const [screen, setScreen] = useState<ScreenId>('home');
  const [prevScreen, setPrevScreen] = useState<ScreenId>('home');

  // Home AI Analyzer state
  const [prompt, setPrompt] = useState('');
  const [aiPhase, setAiPhase] = useState<'initial' | 'loading' | 'error' | 'expanded'>('initial');
  const [specs, setSpecs] = useState<SpecChip[]>(INITIAL_AI_SPECS);

  // Search & Cart state
  const [cart, setCart] = useState<SearchCartState>({
    saundersSelected: false,
    archesSeparateSelected: false,
    brushSelected: true,
    winsorSelected: true,
    hasChosenSubstitute: false,
    substituteChoice: 'none',
    sortBy: 'recommended',
    atelierExpanded: false,
  });

  // Where the Confirm Order back button returns to (Search Results or Express Search)
  const [confirmBackTo, setConfirmBackTo] = useState<ScreenId>('search');

  // Order & Payment state
  const [orderAmount, setOrderAmount] = useState<number>(1895);
  const [orderDelivered, setOrderDelivered] = useState<boolean>(false);

  // Reports & Notifications
  const [reports, setReports] = useState<ReportRecord[]>(INITIAL_REPORTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  // Shared loading interstitial (~0.8s per user preference)
  const [pageLoading, setPageLoading] = useState<{ label: string; hint: string } | null>(null);
  const loadingTimerRef = useRef<number | null>(null);
  const aiTimerRef = useRef<number | null>(null);

  // Modals / Overlays
  const [showNotInTestRound, setShowNotInTestRound] = useState(false);
  const [editingSpec, setEditingSpec] = useState<SpecChip | null>(null);
  const [showAddSpec, setShowAddSpec] = useState(false);
  const [zoomPhoto, setZoomPhoto] = useState<{
    title: string;
    subtitle: string;
    imageSrc: string;
  } | null>(null);
  const [submittedReportId, setSubmittedReportId] = useState<string | null>(null);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollContainerRef.current?.scrollTo({ top: 0 });
  }, [screen]);

  useEffect(() => {
    return () => {
      if (loadingTimerRef.current) window.clearTimeout(loadingTimerRef.current);
      if (aiTimerRef.current) window.clearTimeout(aiTimerRef.current);
    };
  }, []);

  const navigateWithLoading = useCallback(
    (target: ScreenId, label = 'กำลังโหลด...', hint = 'กำลังผสมสีให้หน้าถัดไป รอสักครู่') => {
      if (loadingTimerRef.current) window.clearTimeout(loadingTimerRef.current);
      setPageLoading({ label, hint });
      loadingTimerRef.current = window.setTimeout(() => {
        setPageLoading(null);
        setPrevScreen(screen);
        setScreen(target);
      }, 800);
    },
    [screen]
  );

  const navigateDirect = useCallback(
    (target: ScreenId) => {
      setPrevScreen(screen);
      setScreen(target);
    },
    [screen]
  );

  const handlePromptChange = (val: string) => {
    setPrompt(val);
    if (aiPhase === 'error' && val.trim() !== '') {
      setAiPhase('initial');
    }
  };

  const handleAnalyze = () => {
    if (!prompt.trim()) {
      setAiPhase('error');
      return;
    }
    if (aiTimerRef.current) window.clearTimeout(aiTimerRef.current);
    setAiPhase('loading');
    aiTimerRef.current = window.setTimeout(() => {
      setAiPhase('expanded');
    }, 800);
  };

  const handleUpdateSpecRequirement = (id: string, requirement: SpecRequirement) => {
    setSpecs((prev) => prev.map((s) => (s.id === id ? { ...s, requirement } : s)));
  };

  const handleDeleteSpec = (id: string) => {
    setSpecs((prev) => prev.filter((s) => s.id !== id));
  };

  const handleAddSpec = (label: string) => {
    setSpecs((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        group: 'เพิ่มเอง',
        label,
        requirement: 'must-have',
        isCustom: true,
      },
    ]);
  };

  const handleUpdateCart = (patch: Partial<SearchCartState>) => {
    setCart((prev) => ({ ...prev, ...patch }));
  };

  const handleSelectSaunders = () => {
    setCart((prev) => ({
      ...prev,
      hasChosenSubstitute: true,
      substituteChoice: 'saunders',
      saundersSelected: true,
    }));
    navigateDirect('search');
  };

  const handleSelectArchesSeparate = () => {
    setCart((prev) => ({
      ...prev,
      hasChosenSubstitute: true,
      substituteChoice: 'arches-separate',
      saundersSelected: false,
      archesSeparateSelected: true,
    }));
    setConfirmBackTo('search');
    navigateWithLoading('confirm', 'กำลังจัดเส้นทางรวมส่ง...', 'กำลังจับคู่ไรเดอร์กล่องใหญ่ รอสักครู่');
  };

  const handleExpressCheckout = (selection: ExpressSelection) => {
    setCart((prev) => ({
      ...prev,
      saundersSelected: selection.saunders,
      brushSelected: selection.brush,
      winsorSelected: selection.winsor,
      hasChosenSubstitute: selection.saunders,
      substituteChoice: selection.saunders ? 'saunders' : 'none',
    }));
    setConfirmBackTo('express-search');
    navigateWithLoading(
      'confirm',
      'กำลังคำนวณเส้นทางรวมส่ง...',
      'กำลังจับคู่ไรเดอร์กล่องใหญ่ รอสักครู่'
    );
  };

  const handleConfirmOrder = (totalAmount: number) => {
    setOrderAmount(totalAmount);
    navigateWithLoading('payment-qr', 'กำลังสร้าง QR พร้อมเพย์...', 'กำลังเชื่อมต่อระบบชำระเงิน รอสักครู่');
  };

  const handlePaymentConfirmed = () => {
    setOrderDelivered(false);
    navigateWithLoading('payment-complete', 'กำลังตรวจสอบยอดชำระ...', 'กำลังยืนยันการชำระเงิน รอสักครู่');
  };

  const handleSubmitReport = (report: ReportRecord) => {
    setReports((prev) => [report, ...prev.filter((r) => r.id !== report.id)]);
    setSubmittedReportId(report.id);
  };

  const unreadNotifCount = notifications.filter((n) => n.unread).length;

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const handleSelectNotification = (id: string, target?: ScreenId) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)));
    if (target) {
      navigateDirect(target);
    }
  };

  const bottomNavActive: BottomNavTab | null =
    screen === 'home'
      ? 'Home'
      : screen === 'track' || screen === 'report-issue'
      ? 'Requests'
      : screen === 'account' || screen === 'my-reports'
      ? 'Account'
      : null;

  return (
    <div className="h-dvh md:h-auto md:min-h-screen w-full flex justify-center items-start bg-[#e9ecf5] md:py-[20px]">
      <div className="relative w-full max-w-[390px] h-dvh md:h-[844px] bg-[#f9f9ff] md:rounded-[28px] md:shadow-[0px_20px_60px_rgba(0,22,55,0.16)] md:border md:border-[#dde1ec] overflow-hidden flex flex-col">
        {/* Scrollable Screen Viewport */}
        <div
          ref={scrollContainerRef}
          className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden flex flex-col no-scrollbar"
        >
          <div className="flex-1 flex flex-col">
            {screen === 'home' && (
              <HomeScreen
                prompt={prompt}
                onPromptChange={handlePromptChange}
                aiPhase={aiPhase}
                onAnalyze={handleAnalyze}
                specs={specs}
                onEditSpec={setEditingSpec}
                onDeleteSpec={handleDeleteSpec}
                onOpenAddSpec={() => setShowAddSpec(true)}
                onSearchStores={() =>
                  navigateWithLoading(
                    'search',
                    'กำลังค้นหาร้านที่มีของครบ...',
                    'กำลังตรวจสอบสต็อกเชลฟ์จริง รอสักครู่'
                  )
                }
                onOpenNotifications={() => navigateDirect('notifications')}
                unreadNotifCount={unreadNotifCount}
                onOutOfScope={() => setShowNotInTestRound(true)}
                onNavigate={navigateDirect}
              />
            )}

            {screen === 'search' && (
              <SearchResultsScreen
                cart={cart}
                onUpdateCart={handleUpdateCart}
                onBackToSpecs={() => {
                  setAiPhase('expanded');
                  navigateDirect('home');
                }}
                onGoToComparator={() => navigateDirect('comparator')}
                onGoToExpress={() => navigateDirect('express-search')}
                onGoToConfirm={() => {
                  setConfirmBackTo('search');
                  navigateWithLoading(
                    'confirm',
                    'กำลังคำนวณเส้นทางรวมส่ง...',
                    'กำลังจับคู่ไรเดอร์กล่องใหญ่ รอสักครู่'
                  );
                }}
              />
            )}

            {screen === 'express-search' && (
              <ExpressSearchScreen
                onBack={() => navigateDirect('home')}
                onTurnOffExpress={() => navigateDirect('search')}
                onCheckout={handleExpressCheckout}
                onOutOfScope={() => setShowNotInTestRound(true)}
              />
            )}

            {screen === 'comparator' && (
              <ComparatorScreen
                onBack={() => navigateDirect('search')}
                onSelectSaunders={handleSelectSaunders}
                onSelectArchesSeparate={handleSelectArchesSeparate}
                onZoomPhoto={(title, subtitle, imageSrc) =>
                  setZoomPhoto({ title, subtitle, imageSrc })
                }
                onOutOfScope={() => setShowNotInTestRound(true)}
              />
            )}

            {screen === 'confirm' && (
              <ConfirmOrderScreen
                cart={cart}
                onBack={() => navigateDirect(confirmBackTo)}
                onConfirmOrder={handleConfirmOrder}
                onZoomPhoto={(title, subtitle, imageSrc) =>
                  setZoomPhoto({ title, subtitle, imageSrc })
                }
                onOutOfScope={() => setShowNotInTestRound(true)}
              />
            )}

            {screen === 'payment-qr' && (
              <PaymentQRScreen
                amount={orderAmount}
                onBack={() => navigateDirect('confirm')}
                onCheckPaymentStatus={handlePaymentConfirmed}
              />
            )}

            {screen === 'payment-complete' && (
              <PaymentCompleteScreen
                amount={orderAmount}
                isArchesSeparate={cart.substituteChoice === 'arches-separate'}
                onTrackOrder={() => {
                  setOrderDelivered(false);
                  navigateDirect('track');
                }}
                onBackHome={() => navigateDirect('home')}
              />
            )}

            {screen === 'track' && (
              <TrackOrderScreen
                delivered={orderDelivered}
                onMarkDelivered={() => setOrderDelivered(true)}
                onBackHome={() => navigateDirect('home')}
                onReportIssue={() => navigateDirect('report-issue')}
                onOutOfScope={() => setShowNotInTestRound(true)}
              />
            )}

            {screen === 'report-issue' && (
              <ReportIssueScreen
                onBack={() => navigateDirect('track')}
                onSubmitReport={handleSubmitReport}
              />
            )}

            {screen === 'account' && (
              <AccountScreen
                orderDelivered={orderDelivered}
                reports={reports}
                onGoTrackOrder={() => navigateDirect('track')}
                onGoAIProject={() => {
                  setPrompt((p) => p || 'วาดสีน้ำแนว Landscape บนเฟรมขนาด 50×70 ซม. เน้นเทคนิคเปียกบนเปียก');
                  setAiPhase('expanded');
                  navigateDirect('home');
                }}
                onGoMyReports={() => navigateDirect('my-reports')}
              />
            )}

            {screen === 'my-reports' && (
              <MyReportsScreen reports={reports} onBack={() => navigateDirect('account')} />
            )}

            {screen === 'notifications' && (
              <NotificationsScreen
                notifications={notifications}
                onBack={() => navigateDirect(prevScreen === 'notifications' ? 'home' : prevScreen)}
                onMarkAllRead={handleMarkAllRead}
                onSelectNotification={handleSelectNotification}
              />
            )}
          </div>

        </div>
        {bottomNavActive && (
          <div className="shrink-0">
            <BottomNav active={bottomNavActive} onNavigate={navigateDirect} />
          </div>
        )}

        {/* Shared Interstitial Page Loading Overlay */}
        {pageLoading && (
          <PageLoadingOverlay label={pageLoading.label} hint={pageLoading.hint} />
        )}

        {/* Overlays / Modals */}
        {showNotInTestRound && (
          <NotInTestRoundModal onClose={() => setShowNotInTestRound(false)} />
        )}

        {editingSpec && (
          <EditSpecSheet
            spec={editingSpec}
            onClose={() => setEditingSpec(null)}
            onUpdateRequirement={handleUpdateSpecRequirement}
            onDelete={handleDeleteSpec}
          />
        )}

        {showAddSpec && (
          <AddSpecSheet
            existingLabels={specs.map((s) => s.label)}
            onClose={() => setShowAddSpec(false)}
            onAddSpec={handleAddSpec}
          />
        )}

        {zoomPhoto && (
          <ShelfPhotoZoomModal
            title={zoomPhoto.title}
            subtitle={zoomPhoto.subtitle}
            imageSrc={zoomPhoto.imageSrc}
            onClose={() => setZoomPhoto(null)}
          />
        )}

        {submittedReportId && (
          <ReportSubmittedModal
            reportId={submittedReportId}
            onViewInAccount={() => {
              setSubmittedReportId(null);
              navigateDirect('my-reports');
            }}
            onBackToTrack={() => {
              setSubmittedReportId(null);
              setOrderDelivered(true);
              navigateDirect('track');
            }}
          />
        )}
      </div>
    </div>
  );
}

export default App;
