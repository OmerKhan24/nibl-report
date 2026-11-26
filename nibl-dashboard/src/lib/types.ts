// Shared types for API responses and frontend components

export interface SaleOrder {
  id: number;
  name: string;
  partner_id: [number, string];
  amount_total: number;
  amount_untaxed: number;
  state: string;
  date_order: string;
  client_order_ref: string | false;
  invoice_status: string;
  channel?: string;
}

export interface Invoice {
  id: number;
  name: string;
  partner_id: [number, string];
  amount_total: number;
  amount_untaxed: number;
  state: string;
  invoice_date: string;
  payment_state: string;
  invoice_origin: string;
  nibl_channel?: string | false;
}

export interface MonthlyData {
  month: string;
  b2cOrders: number;
  b2cRevenue: number;
  b2bOrders: number;
  b2bRevenue: number;
}

export interface PartnerRevenue {
  name: string;
  orders: number;
  revenue: number;
  share: number;
  firstOrderDate: string;
}

export interface CityRevenue {
  city: string;
  orders: number;
  revenue: number;
  share: number;
}

export interface ChannelRevenue {
  channel: string;
  orders: number;
  revenue: number;
  share: number;
}

export interface DeliveryStats {
  delivered: number;        // invoice_status === 'invoiced'
  beingDelivered: number;   // invoice_status === 'to invoice'
  notStarted: number;       // invoice_status === 'nothing' or other
  deliveredRevenue: number;
  beingDeliveredRevenue: number;
  notStartedRevenue: number;
}

export interface DeliveryBreakdown {
  b2c: DeliveryStats;
  b2b: DeliveryStats;
}

export interface ChannelStats {
  orders: number;
  revenue: number;
  avgOrder: number;
  drafts: number;
}

export interface ChannelTargetsData {
  d2c: ChannelStats;
  ecommerce: ChannelStats;
  gyms: ChannelStats;
  retail: ChannelStats;
  institutions: ChannelStats;
}

export interface RepeatPerson {
  name: string;
  city: string;
  orders: number;   // orders placed in the selected range
  gapDays: number;  // shortest gap between two consecutive orders
}

export interface RepeatWindow {
  count: number;
  rate: number;
  people: RepeatPerson[];
}

export interface RepeatCustomers {
  customers: number;
  byCity: Record<string, number>; // customers who ordered in range, per city
  d30: RepeatWindow;
  d60: RepeatWindow;
}

export interface SalesApiResponse {
  repeatCustomers: RepeatCustomers;
  repeatCustomersB2b: RepeatCustomers;
  b2c: ChannelStats;
  b2b: ChannelStats;
  total: {
    orders: number;
    revenue: number;
  };
  monthly: MonthlyData[];
  topB2cChannels: PartnerRevenue[];
  topB2bCustomers: PartnerRevenue[];
  topEcommerceCustomers: PartnerRevenue[];
  topGymsCustomers: PartnerRevenue[];
  topRetailCustomers: PartnerRevenue[];
  topInstitutionsCustomers: PartnerRevenue[];
  cityBreakdown: CityRevenue[];
  channelBreakdown: ChannelRevenue[];
  deliveryStatus: DeliveryBreakdown;
  channelTargetsData: ChannelTargetsData;
}

export interface InvoicesApiResponse {
  total: number;
  totalAmount: number;
  paid: number;
  paidAmount: number;
  partial: number;
  partialAmount: number;
  notPaid: number;
  notPaidAmount: number;
  inPayment: number;
  inPaymentAmount: number;
  outstanding: number;
  collectionRate: number;
  returnsAmount: number;
  returnsCount: number;
  pnlRevenue: number;
  invoiceGrossRevenue: number;
  b2bInvoiceCount: number; // invoices excluding courier / Shopify D2C partners
  outstandingCustomers: OutstandingCustomer[];
}

export interface Payment {
  id: number;
  name: string;
  amount: number;
  date: string;
  partner_id: [number, string] | false;
  journal_id: [number, string];
  payment_type: string;
}

export interface CashSource {
  name: string;
  amount: number;
  count: number;
}

export interface CashApiResponse {
  total: number;
  sources: CashSource[];
  channelSources: CashSource[];
  channelTargetsData: {
    d2c: number;
    ecommerce: number;
    gyms: number;
    retail: number;
    institutions: number;
  };
}

export interface OutstandingCustomer {
  id: number;
  city?: string;
  name: string;
  amountOutstanding: number;
  invoiceCount: number;
}

export interface DashboardData {
  sales: SalesApiResponse;
  invoices: InvoicesApiResponse;
  cash: CashApiResponse;
  generatedAt: string;
}

export interface InventoryItem {
  id: number;
  name: string;
  soldLastMonth: number;
  currentStock: number;
}

export interface InventoryApiResponse {
  items: InventoryItem[];
  prevMonthStart: string;
  prevMonthEnd: string;
}

// ── AI Reporting System ──────────────────────────────────────────────────────

export interface ChartSeries {
  key: string;
  color: string;
  name: string;
}

export interface ChartSpec {
  __chartSpec: true;
  type: 'bar' | 'line' | 'pie' | 'area' | 'composed';
  title: string;
  data: Record<string, unknown>[];
  xKey: string;
  series: ChartSeries[];
  currency?: boolean;
}

export interface ReportTableColumn {
  key: string;
  header: string;
  width?: number;
  currency?: boolean;
}

export interface SavedReport {
  id: string;
  title: string;
  query: string;
  createdAt: string;
  narrative: string;
  tableData: Record<string, unknown>[];
  tableColumns: ReportTableColumn[];
  chartSpecs: ChartSpec[];
  model: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  chartSpecs?: ChartSpec[];
  model?: string;
  costUsd?: number;
  timestamp: string;
}

export interface UsageTotals {
  totalInputTokens: number;
  totalOutputTokens: number;
  totalCostUsd: number;
  sessionCount: number;
}

export interface DashboardSettings {
  apiBalance?: number;
  balanceSetAt?: string;
  monthlyBudgetUsd?: number;
}
