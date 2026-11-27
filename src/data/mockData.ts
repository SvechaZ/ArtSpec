import {
  CompactMissingItem,
  ComparatorSourceData,
  NotificationItem,
  ReportRecord,
  SpecChip,
} from '../types';

export const SAMPLE_PROJECT_PROMPT =
  'วาดสีน้ำแนว Landscape บนเฟรมขนาด 50×70 ซม. เน้นเทคนิคเปียกบนเปียก';

export const INITIAL_AI_SPECS: SpecChip[] = [
  {
    id: 'size',
    group: 'ขนาดเฟรม / กระดาษ',
    label: 'ขนาด 50×70 cm',
    requirement: 'must-have',
  },
  {
    id: 'gsm',
    group: 'ขนาดเฟรม / กระดาษ',
    label: '300 GSM',
    requirement: 'must-have',
  },
  {
    id: 'surface',
    group: 'ขนาดเฟรม / กระดาษ',
    label: 'ผิวหยาบ Cold-Pressed',
    requirement: 'flexible',
  },
  {
    id: 'paint',
    group: 'ประเภทสี',
    label: 'สีน้ำเกรด Artist',
    requirement: 'must-have',
  },
  {
    id: 'pigment',
    group: 'ประเภทสี',
    label: 'เม็ดสีกระจายตัวดี',
    requirement: 'flexible',
  },
];

export const AI_SUGGESTED_SPECS = [
  'พู่กันกลมขนกระรอก เบอร์ 8',
  'เทปกาวกันน้ำ (Gummed Tape)',
  'จานผสมสีเซรามิก',
];

// Missing item 1 (paper): full comparison table with two sources.
// `substitute` = tab 1 (same shop), `original` = tab 2 (original brand at another shop).
export const COMPARATOR_PAPER_ITEM: {
  id: string;
  categoryTile: string;
  requestedName: string;
  summaryLine: string;
  requestedImage: string;
  substitute: ComparatorSourceData;
  original: ComparatorSourceData;
} = {
  id: 'paper',
  categoryTile: 'กระดาษ',
  requestedName: 'Arches Aquarelle 300 GSM Cold-Pressed',
  summaryLine: 'AI แนะนำ: Saunders Waterford · ตรงสเปค 92% · ฿790',
  requestedImage: '/assets/5f0c5.png',
  substitute: {
    recommendedName: 'Saunders Waterford 300 GSM Cold-Pressed',
    matchPct: 'ตรงสเปค 92%',
    availability: 'มีของที่ร้านสมใจ · เหลือ 3 เล่ม',
    shelfUpdate: 'เชลฟ์จริงอัปเดต 18 นาทีที่แล้ว · ซีลสมบูรณ์',
    recommendedImage: '/assets/37e51.png',
    shelfImage: '/assets/37e51.png',
    specRow1Requested: '300 GSM · Cold-Pressed',
    specRow1Recommended: '300 GSM · Cold-Pressed',
    specRow1Status: 'ตรงสเปคบังคับ',
    specRow2Label: 'เนื้อกระดาษ',
    specRow2Requested: '100% Cotton · Gelatin',
    specRow2Recommended: '100% Cotton · Internal Sizing',
    specRow2Status: 'ต่างเล็กน้อย',
    specRow2Tone: 'warning',
    priceRequested: '฿850',
    priceRecommended: '฿790',
    deliveryTag: 'ส่งรวมออเดอร์เดิม ฿0 ค่าส่งเพิ่ม',
    deliveryTone: 'verified',
    impactSummary:
      'เนื้อกระดาษยี่ห้อนี้ซับน้ำช้ากว่าตัวเดิม 15% เหมาะกับงานลงสีทับหลายชั้น แต่สีจะดรอปลงเล็กน้อยเมื่อแห้ง',
    impactTipTitle: 'ผลต่อเทคนิคเปียกบนเปียก',
    impactTipBody:
      'เกลี่ยเม็ดสีได้นานขึ้นและควบคุมขอบฟุ้งง่าย แนะนำให้ผสมสีเข้มขึ้นประมาณ 10% ตอนเปียกเพื่อชดเชยสีที่ดรอปตอนแห้ง',
  },
  original: {
    recommendedName: 'Arches Aquarelle 300 GSM Cold-Pressed',
    matchPct: 'ตรงสเปค 100%',
    availability: 'มีของที่ Atelier Paperie · +2.8 กม.',
    shelfUpdate: 'เชลฟ์จริงอัปเดต 45 นาทีที่แล้ว · ซีลสมบูรณ์',
    recommendedImage: '/assets/5f0c5.png',
    shelfImage: '/assets/37e51.png',
    specRow1Requested: '300 GSM · Cold-Pressed',
    specRow1Recommended: '300 GSM · Cold-Pressed',
    specRow1Status: 'ตรงสเปคบังคับ',
    specRow2Label: 'เนื้อกระดาษ',
    specRow2Requested: '100% Cotton · Gelatin',
    specRow2Recommended: '100% Cotton · Gelatin',
    specRow2Status: 'ตรงสเปคเดิม',
    specRow2Tone: 'verified',
    priceRequested: '฿850',
    priceRecommended: '฿850',
    deliveryTag: '+ ค่าส่งแยก ฿45 (รอบส่งที่ 2)',
    deliveryTone: 'warning',
    impactSummary:
      'Arches Aquarelle ตรงสเปคเดิม 100% ไม่ต้องปรับเทคนิคเปียกบนเปียก แต่ต้องรับของจากอีกร้าน (+2.8 กม.) และมีค่าส่งแยก ฿45',
    impactTipTitle: 'ผลต่อเทคนิคเปียกบนเปียก',
    impactTipBody:
      'ใช้สัดส่วนน้ำและสีแบบเดิมได้เลย ไม่ต้องผสมสีเข้มขึ้น แต่ของจะมาถึงช้ากว่าประมาณ 15 นาทีเพราะต้องแวะอีกร้าน',
  },
};

// Missing items 2-4: compact requested-vs-recommended cards
export const COMPARATOR_COMPACT_ITEMS: CompactMissingItem[] = [
  {
    id: 'brush',
    categoryTile: 'พู่กัน',
    requestedName: 'พู่กันกลมขนกระรอก เบอร์ 8',
    summaryLine: 'AI แนะนำ: ขนผสม Squirrel-Mix · ตรงสเปค 90% · ฿380',
    recommendedName: 'พู่กันกลมขนผสม Squirrel-Mix เบอร์ 8',
    matchPct: 'ตรงสเปค 90%',
    availability: 'มีของที่ร้านสมใจ · เหลือ 5 ด้าม',
    rows: [
      { label: 'วัสดุขน', requested: 'ขนกระรอกแท้', recommended: 'ขนผสมกระรอก+สังเคราะห์' },
      { label: 'การอุ้มน้ำ', requested: 'สูงมาก', recommended: 'สูง (ต่ากว่า ~10%)' },
      { label: 'ราคา', requested: '฿450', recommended: '฿380' },
    ],
    note: 'หัวพู่กันคงรูปในงานล้างสีกว้าง แต่ปลายจะหยาบกว่าเล็กน้อย ผลกระทบต่องานน้อย',
  },
  {
    id: 'paint',
    categoryTile: 'สีน้ำ',
    requestedName: 'สีน้ำ Winsor & Newton เกรด Artist 14 ml',
    summaryLine: 'AI แนะนำ: สีน้ำเกรด Artist ยี่ห้ออื่น · ตรงสเปค 86% · ฿540',
    recommendedName: 'สีน้ำเกรด Artist 14 ml (ชุดเทียบสีเดียวกัน)',
    matchPct: 'ตรงสเปค 86%',
    availability: 'มีของที่ร้านสมใจ · เหลือ 8 หลอด',
    rows: [
      { label: 'เกรดเม็ดสี', requested: 'Artist', recommended: 'Artist' },
      { label: 'ความทนแสง', requested: 'I (ทนมาก)', recommended: 'I–II' },
      { label: 'ราคา', requested: '฿590', recommended: '฿540' },
    ],
    note: 'สีออกทางเดียวกันแต่ทนแสงต่ากว่าเล็กน้อย ไม่กระทบงานที่ไม่ตากแดดจัด',
  },
  {
    id: 'tape',
    categoryTile: 'เทป',
    requestedName: 'เทปกาวกันซึมกระดาษ 24 มม.',
    summaryLine: 'AI แนะนำ: เทปกาวกระดาษ Low-tack · ตรงสเปค 94% · ฿95',
    recommendedName: 'เทปกาวกระดาษ Low-tack 24 มม.',
    matchPct: 'ตรงสเปค 94%',
    availability: 'มีของที่ร้านสมใจ · เหลือ 12 ม้วน',
    rows: [
      { label: 'ความเหนียว', requested: 'กาวปานกลาง', recommended: 'กาวปานกลาง' },
      { label: 'กันซึม', requested: 'ดี', recommended: 'ดี (ในงาน ≤ 24 ชม.)' },
      { label: 'ราคา', requested: '฿110', recommended: '฿95' },
    ],
    note: 'ลอกง่ายกว่าเทปเดิม เหมาะกับกระดาษสีน้ำผิวหยาบที่เปียกบนเปียก',
  },
];

export const INITIAL_REPORTS: ReportRecord[] = [
  {
    id: '#RP-2291',
    submittedAt: 'ส่งเมื่อ วันนี้ · 17:52 น.',
    statusLabel: '● รอร้านตรวจสอบ',
    items: ['กระดาษสีน้ำ Saunders Waterford 300 GSM'],
    issueType: 'สเปคไม่ตรงที่สั่ง',
    resolution: 'เปลี่ยนสินค้า',
    details: 'กระดาษที่ได้ผิวเรียบกว่าที่ระบุ ไม่ใช่ Cold-Pressed ตามที่สั่ง',
    hasPhoto: true,
    orderRef: '#AS-8842 · ร้านสมใจ',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    group: 'วันนี้',
    category: 'คำสั่งซื้อ',
    title: 'ส่งมอบสำเร็จ',
    subtitle: 'Order #AS-8842 · ได้รับวัสดุครบ 3 รายการ',
    time: '17:47 น.',
    unread: true,
    iconType: 'check',
    highlighted: 'green',
    targetScreen: 'track',
  },
  {
    id: 'n2',
    group: 'วันนี้',
    category: 'คำสั่งซื้อ',
    title: 'ไรเดอร์รับของร้านที่ 2 แล้ว',
    subtitle: 'Atelier Paperie · แพ็กกันกระแทกเรียบร้อย',
    time: '17:24 น.',
    unread: false,
    iconType: 'bike',
    targetScreen: 'track',
  },
  {
    id: 'n3',
    group: 'วันนี้',
    category: 'คำสั่งซื้อ',
    title: 'ไรเดอร์รับของร้านที่ 1 แล้ว',
    subtitle: 'ร้านสมใจ · ตรวจเช็กสภาพแล้ว',
    time: '17:12 น.',
    unread: false,
    iconType: 'box',
    targetScreen: 'track',
  },
  {
    id: 'n4',
    group: 'วันนี้',
    category: 'คำสั่งซื้อ',
    title: 'ชำระเงินสำเร็จ ฿1,895',
    subtitle: 'พร้อมเพย์ · Order #AS-8842',
    time: '17:05 น.',
    unread: false,
    iconType: 'pay',
    targetScreen: 'payment-complete',
  },
  {
    id: 'n5',
    group: 'วันนี้',
    category: 'AI และสเปค',
    title: 'AI จัดลิสต์จากโปรเจกต์เสร็จแล้ว',
    subtitle: 'พบสเปค 5 รายการ · แตะเพื่อดูร้านที่มีของครบ',
    time: '16:52 น.',
    unread: true,
    iconType: 'spark',
    highlighted: 'tint',
    targetScreen: 'search',
  },
  {
    id: 'n6',
    group: 'เมื่อวาน',
    category: 'ร้านค้า',
    title: 'เชลฟ์ร้านสมใจอัปเดตใหม่',
    subtitle: 'กระดาษสีน้ำ 300 GSM เข้าใหม่ · แตะเพื่อดูร้าน',
    time: 'เมื่อวาน 15:30 น.',
    unread: false,
    iconType: 'store',
    targetScreen: 'search',
  },
  {
    id: 'n7',
    group: 'เมื่อวาน',
    category: 'AI และสเปค',
    title: 'ลองให้ AI ช่วยจัดลิสต์วัสดุ',
    subtitle: 'พิมพ์แนวงานและขนาดเฟรม แล้วให้ AI แตกสเปคให้',
    time: 'เมื่อวาน 10:05 น.',
    unread: false,
    iconType: 'spark',
    targetScreen: 'home',
  },
];
