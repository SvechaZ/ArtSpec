import { NotificationItem, ReportRecord, SpecChip } from '../types';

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

export const COMPARATOR_MISSING_ITEMS = [
  {
    id: 'paper',
    categoryTile: 'กระดาษ',
    requestedName: 'Arches Aquarelle 300 GSM Cold-Pressed',
    summaryLine: 'AI แนะนำ: Saunders Waterford · ตรงสเปค 92% · ฿790',
    recommendedName: 'Saunders Waterford 300 GSM Cold-Pressed',
    matchPct: 'ตรงสเปค 92%',
    availability: 'มีของที่ร้านสมใจ · เหลือ 3 เล่ม',
    shelfUpdate: 'เชลฟ์จริงอัปเดต 18 นาทีที่แล้ว · ซีลสมบูรณ์',
    specRow1Requested: '300 GSM · Cold-Pressed',
    specRow1Recommended: '300 GSM · Cold-Pressed',
    specRow1Status: 'ตรงสเปคบังคับ',
    specRow2Label: 'เนื้อกระดาษ',
    specRow2Requested: '100% Cotton · Gelatin',
    specRow2Recommended: '100% Cotton · Internal Sizing',
    specRow2Status: 'ต่างเล็กน้อย',
    priceRequested: '฿850',
    priceRecommended: '฿790',
    deliveryTag: 'ส่งรวมออเดอร์เดิม ฿0 ค่าส่งเพิ่ม',
    impactSummary:
      'เนื้อกระดาษยี่ห้อนี้ซับน้ำช้ากว่าตัวเดิม 15% เหมาะกับงานลงสีทับหลายชั้น แต่สีจะดรอปลงเล็กน้อยเมื่อแห้ง',
    impactTipTitle: 'ผลต่อเทคนิคเปียกบนเปียก',
    impactTipBody:
      'เกลี่ยเม็ดสีได้นานขึ้นและควบคุมขอบฟุ้งง่าย แนะนำให้ผสมสีเข้มขึ้นประมาณ 10% ตอนเปียกเพื่อชดเชยสีที่ดรอปตอนแห้ง',
    requestedImage: '/assets/5f0c5.png',
    recommendedImage: '/assets/37e51.png',
  },
  {
    id: 'brush',
    categoryTile: 'พู่กัน',
    requestedName: 'พู่กันกลมขนกระรอก เบอร์ 8',
    summaryLine: 'AI แนะนำ: ขนผสม Squirrel-Mix · ตรงสเปค 90% · ฿380',
    recommendedName: 'พู่กันกลม Squirrel-Mix เบอร์ 8',
    matchPct: 'ตรงสเปค 90%',
    availability: 'มีของที่ร้านสมใจ · เหลือ 5 ด้าม',
    shelfUpdate: 'เชลฟ์จริงอัปเดต 18 นาทีที่แล้ว · ปลายพู่กันสมบูรณ์',
    specRow1Requested: 'เบอร์ 8 · ขนกระรอกแท้',
    specRow1Recommended: 'เบอร์ 8 · ขนกระรอกผสมสังเคราะห์',
    specRow1Status: 'ตรงสเปคบังคับ',
    specRow2Label: 'การอุ้มน้ำ',
    specRow2Requested: 'อุ้มน้ำสูงมาก (100%)',
    specRow2Recommended: 'อุ้มน้ำสูง · ดีดตัวไวกว่า (+15%)',
    specRow2Status: 'ต่างเล็กน้อย',
    priceRequested: '฿450',
    priceRecommended: '฿380',
    deliveryTag: 'ส่งรวมออเดอร์เดิม ฿0 ค่าส่งเพิ่ม',
    impactSummary:
      'ขนผสม Squirrel-Mix อุ้มน้ำได้ใกล้เคียงขนกระรอกแท้ แต่สปริงปลายพู่กันดีกว่า เหมาะกับการเก็บรายละเอียดขอบก้อนเมฆและต้นไม้',
    impactTipTitle: 'ผลต่อเทคนิคเปียกบนเปียก',
    impactTipBody:
      'คุมจังหวะปล่อยน้ำลงบนกระดาษเปียกได้แม่นยำขึ้น ลดโอกาสเกิดดอกกะหล่ำ (Backrun) จากน้ำเกิน',
    requestedImage: '/assets/37e51.png',
    recommendedImage: '/assets/37e51.png',
  },
];

export const EXTRA_MISSING_ITEMS = [
  {
    id: 'tape',
    categoryTile: 'เทป',
    requestedName: 'เทปกาวขึงกระดาษ Gummed Tape 2 นิ้ว',
    summaryLine: 'AI แนะนำ: เทปผ้ากระดาษ Acid-Free · ตรงสเปค 88% · ฿145',
  },
  {
    id: 'palette',
    categoryTile: 'จานสี',
    requestedName: 'จานผสมสีพอร์ซเลน 12 หลุม',
    summaryLine: 'AI แนะนำ: จานเซรามิกเคลือบด้าน 10 หลุม · ตรงสเปค 85% · ฿290',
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
