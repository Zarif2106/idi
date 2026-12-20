export type OrderStageKey =
  | 'matching_in_progress'
  | 'offer_ready'
  | 'paid_shipping';

export type PaymentStatus = 'unpaid' | 'awaiting_payment' | 'paid';

export interface OrderItem {
  id: number;
  clientName: string;
  supplierName: string | null;
  supplierSku: string | null;
  quantity: number;
  unit: string;
  unitPriceKopecks: number | null;
  lineTotalKopecks: number | null;
  shippingEta: string | null;
  status: 'matched' | 'pending';
}

export interface PayerInfo {
  name: string;
  inn: string;
  kpp: string;
  address: string;
  email: string;
  isFictional: boolean;
  note: string;
}

export interface InvoiceInfo {
  number: string;
  filename: string;
  url: string;
  isTraining: boolean;
  note: string;
}

export interface OrderData {
  number: string;
  createdAt: string;
  paymentStatus: PaymentStatus;
  processedCount: number;
  totalCount: number;
  currency: string;
  totalKopecks: number;
  payer: PayerInfo;
  invoice: InvoiceInfo;
  items: OrderItem[];
  processingNote: string;
}

export interface DemoScenario {
  key: OrderStageKey;
  label: string;
  shortBadge: string;
  stepIndex: number;
  paymentStatus: PaymentStatus;
  headline: string;
  description: string;
  nextAction: string;
  actionRequiredFromClient: boolean;
  includeTenthItem: boolean;
}

export const DEMO_SCENARIOS: DemoScenario[] = [
  {
    key: 'matching_in_progress',
    label: '1. Подбор товаров (9 из 10)',
    shortBadge: 'В работе · 9/10 позиций',
    stepIndex: 1,
    paymentStatus: 'unpaid',
    headline: 'Подбираем товары и согласуем последнюю позицию',
    description:
      'По 9 из 10 позиций уже найдены товары поставщиков и зафиксированы цены. По 10-й позиции («Тройник DN160/110 45°») менеджер уточняет наличие и срок поставки.',
    nextAction:
      'Ожидайте завершения подбора. Вы уже можете скачать предварительный счёт на 9 позиций или дождаться финального расчёта по всей заявке.',
    actionRequiredFromClient: false,
    includeTenthItem: false,
  },
  {
    key: 'offer_ready',
    label: '2. Подбор завершён · Ждёт оплаты (10/10)',
    shortBadge: 'Требуется оплата',
    stepIndex: 2,
    paymentStatus: 'awaiting_payment',
    headline: 'Все 10 позиций подобраны — можно оплачивать счёт',
    description:
      'Менеджер завершил подбор по всем позициям заявки. Цены и сроки отгрузки зафиксированы в счёте № DEMO-853933.',
    nextAction:
      'Скачайте PDF-счёт и проведите оплату по безналичному расчёту. После поступления средств заказ сразу перейдёт в комплектацию.',
    actionRequiredFromClient: true,
    includeTenthItem: true,
  },
  {
    key: 'paid_shipping',
    label: '3. Оплачен · Готовится отгрузка',
    shortBadge: 'Комплектация и отгрузка',
    stepIndex: 3,
    paymentStatus: 'paid',
    headline: 'Оплата получена, заказ передан на склад',
    description:
      'Платёж подтверждён. Склад комплектует позиции со сроком 2–3 рабочих дня, товары со сроком 5–7 рабочих дней перемещаются от поставщика.',
    nextAction:
      'Никаких действий не требуется. Когда заказ будет готов к выдаче или передан в доставку, мы отправим уведомление на buyer@example.com.',
    actionRequiredFromClient: false,
    includeTenthItem: true,
  },
];

export const BASE_ORDER: OrderData = {
  number: '853933',
  createdAt: '20.12.2026',
  paymentStatus: 'unpaid',
  processedCount: 9,
  totalCount: 10,
  currency: 'RUB',
  totalKopecks: 13178600,
  payer: {
    name: 'ООО Учебный покупатель',
    inn: '0000000000',
    kpp: '000000000',
    address: 'Учебный адрес, дом 0',
    email: 'buyer@example.com',
    isFictional: true,
    note: 'Вымышленные учебные реквизиты. Не для реальных платежей.',
  },
  invoice: {
    number: 'DEMO-853933',
    filename: 'invoice-demo.pdf',
    url: '/materials/invoice-demo.pdf',
    isTraining: true,
    note: 'Учебный счёт. Не для реальных платежей.',
  },
  items: [
    {
      id: 1,
      clientName: 'Труба НПВХ для наружной канализации SN4 Ду110, 3 м',
      supplierName: 'Труба ПВХ Sinikon DN110×3,2 SN4, 3000 мм',
      supplierSku: 'DEMO-001',
      quantity: 8,
      unit: 'шт.',
      unitPriceKopecks: 203800,
      lineTotalKopecks: 1630400,
      shippingEta: '2-3 рабочих дня после оплаты',
      status: 'matched',
    },
    {
      id: 2,
      clientName: 'Труба НПВХ SN4 Ду110, 2 м',
      supplierName: 'Труба ПВХ для наружной канализации DN110 SN4, 2000 мм',
      supplierSku: 'DEMO-002',
      quantity: 32,
      unit: 'шт.',
      unitPriceKopecks: 90500,
      lineTotalKopecks: 2896000,
      shippingEta: '2-3 рабочих дня после оплаты',
      status: 'matched',
    },
    {
      id: 3,
      clientName: 'Отвод DN110 45°',
      supplierName: 'Отвод ПВХ для наружной канализации DN110, 45°',
      supplierSku: 'DEMO-003',
      quantity: 12,
      unit: 'шт.',
      unitPriceKopecks: 41000,
      lineTotalKopecks: 492000,
      shippingEta: '2-3 рабочих дня после оплаты',
      status: 'matched',
    },
    {
      id: 4,
      clientName: 'Отвод DN110 87°',
      supplierName: 'Отвод ПВХ для наружной канализации DN110, 87°',
      supplierSku: 'DEMO-004',
      quantity: 10,
      unit: 'шт.',
      unitPriceKopecks: 45500,
      lineTotalKopecks: 455000,
      shippingEta: '2-3 рабочих дня после оплаты',
      status: 'matched',
    },
    {
      id: 5,
      clientName: 'Тройник DN110 45°',
      supplierName: 'Тройник ПВХ для наружной канализации DN110, 45°',
      supplierSku: 'DEMO-005',
      quantity: 6,
      unit: 'шт.',
      unitPriceKopecks: 98000,
      lineTotalKopecks: 588000,
      shippingEta: '2-3 рабочих дня после оплаты',
      status: 'matched',
    },
    {
      id: 6,
      clientName: 'Муфта DN110',
      supplierName: 'Муфта ПВХ соединительная для наружной канализации DN110',
      supplierSku: 'DEMO-006',
      quantity: 14,
      unit: 'шт.',
      unitPriceKopecks: 26500,
      lineTotalKopecks: 371000,
      shippingEta: '2-3 рабочих дня после оплаты',
      status: 'matched',
    },
    {
      id: 7,
      clientName: 'Заглушка DN110',
      supplierName: 'Заглушка ПВХ для наружной канализации DN110',
      supplierSku: 'DEMO-007',
      quantity: 8,
      unit: 'шт.',
      unitPriceKopecks: 19000,
      lineTotalKopecks: 152000,
      shippingEta: '2-3 рабочих дня после оплаты',
      status: 'matched',
    },
    {
      id: 8,
      clientName: 'Труба DN160, 3 м',
      supplierName: 'Труба ПВХ для наружной канализации DN160 SN4, 3000 мм',
      supplierSku: 'DEMO-008',
      quantity: 10,
      unit: 'шт.',
      unitPriceKopecks: 487000,
      lineTotalKopecks: 4870000,
      shippingEta: '5-7 рабочих дней после оплаты',
      status: 'matched',
    },
    {
      id: 9,
      clientName: 'Клапан обратный DN110',
      supplierName: 'Клапан обратный канализационный DN110',
      supplierSku: 'DEMO-009',
      quantity: 2,
      unit: 'шт.',
      unitPriceKopecks: 862100,
      lineTotalKopecks: 1724200,
      shippingEta: '5-7 рабочих дней после оплаты',
      status: 'matched',
    },
    {
      id: 10,
      clientName: 'Тройник DN160/110 45°',
      supplierName: null,
      supplierSku: null,
      quantity: 4,
      unit: 'шт.',
      unitPriceKopecks: null,
      lineTotalKopecks: null,
      shippingEta: null,
      status: 'pending',
    },
  ],
  processingNote:
    'Девять позиций подобраны, одна ожидает подбора. Статусы и их представление покупателю продумайте самостоятельно.',
};

export const TENTH_ITEM_RESOLVED: OrderItem = {
  id: 10,
  clientName: 'Тройник DN160/110 45°',
  supplierName: 'Тройник переходной ПВХ для наружной канализации DN160/110, 45°',
  supplierSku: 'DEMO-010',
  quantity: 4,
  unit: 'шт.',
  unitPriceKopecks: 145000,
  lineTotalKopecks: 580000,
  shippingEta: '5-7 рабочих дней после оплаты',
  status: 'matched',
};

export function formatMoney(kopecks: number): string {
  const rubles = kopecks / 100;
  const hasCents = kopecks % 100 !== 0;
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0,
  }).format(rubles);
}
