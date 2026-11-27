export type ScreenId =
  | 'home'
  | 'search'
  | 'express-search'
  | 'comparator'
  | 'confirm'
  | 'payment-qr'
  | 'payment-complete'
  | 'track'
  | 'report-issue'
  | 'account'
  | 'my-reports'
  | 'notifications';

export type BottomNavTab = 'Home' | 'Search' | 'Requests' | 'Account';

export type SpecRequirement = 'must-have' | 'flexible';

export interface SpecChip {
  id: string;
  group: 'ขนาดเฟรม / กระดาษ' | 'ประเภทสี' | 'เพิ่มเอง';
  label: string;
  requirement: SpecRequirement;
  isCustom?: boolean;
}

export interface SearchCartState {
  // Items checked in Search Results
  saundersSelected: boolean; // Saunders Waterford 300 GSM at Somjai (฿790) - unlocked after choosing substitute
  archesSeparateSelected: boolean; // Arches 300 GSM separate at Atelier Paperie (฿850 + ฿45 delivery)
  brushSelected: boolean; // พู่กันกลมขนกระรอก เบอร์ 8 at Somjai (฿450)
  winsorSelected: boolean; // สีน้ำ Winsor & Newton at Atelier Paperie (฿590)
  hasChosenSubstitute: boolean;
  substituteChoice: 'none' | 'saunders' | 'arches-separate';
  sortBy: 'recommended' | 'nearest' | 'latest';
  atelierExpanded: boolean;
}

export interface ExpressSelection {
  saunders: boolean; // Saunders Waterford 300 GSM at Somjai (฿790)
  brush: boolean; // พู่กันกลมขนกระรอก เบอร์ 8 at Somjai (฿450)
  winsor: boolean; // สีน้ำ Winsor & Newton at Atelier Paperie (฿590)
}

// One source of the paper comparison: the substitute at the same shop, or the original brand at another shop
export interface ComparatorSourceData {
  recommendedName: string;
  matchPct: string;
  availability: string;
  shelfUpdate: string;
  recommendedImage: string;
  shelfImage: string;
  specRow1Requested: string;
  specRow1Recommended: string;
  specRow1Status: string;
  specRow2Label: string;
  specRow2Requested: string;
  specRow2Recommended: string;
  specRow2Status: string;
  specRow2Tone: 'verified' | 'warning';
  priceRequested: string;
  priceRecommended: string;
  deliveryTag: string;
  deliveryTone: 'verified' | 'warning';
  impactSummary: string;
  impactTipTitle: string;
  impactTipBody: string;
}

// Missing items 2-4 use a compact requested-vs-recommended card
export interface CompactMissingItem {
  id: string;
  categoryTile: string;
  requestedName: string;
  summaryLine: string;
  recommendedName: string;
  matchPct: string;
  availability: string;
  rows: { label: string; requested: string; recommended: string }[];
  note: string;
}

export interface ReportRecord {
  id: string;
  submittedAt: string;
  statusLabel: string;
  items: string[];
  issueType: string;
  resolution: string;
  details: string;
  hasPhoto: boolean;
  orderRef: string;
}

export interface NotificationItem {
  id: string;
  group: 'วันนี้' | 'เมื่อวาน';
  category: 'คำสั่งซื้อ' | 'AI และสเปค' | 'ร้านค้า';
  title: string;
  subtitle: string;
  time: string;
  unread: boolean;
  iconType: 'check' | 'bike' | 'box' | 'pay' | 'spark' | 'store';
  highlighted?: 'green' | 'tint';
  targetScreen?: ScreenId;
}
