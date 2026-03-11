export interface RevenueDataPoint {
  month: string;
  revenue: number;
  target: number;
}

export interface CategoryDataPoint {
  category: string;
  sales: number;
  returns: number;
}

export interface TrafficSource {
  name: string;
  value: number;
  color: string;
}

export interface Transaction {
  id: string;
  customer: string;
  email: string;
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  date: string;
  product: string;
}

export interface KPIData {
  title: string;
  value: string;
  change: number;
  changeType: 'increase' | 'decrease';
  icon: string;
  color: string;
}

export const revenueData: RevenueDataPoint[] = [
  { month: 'Mar', revenue: 42000, target: 40000 },
  { month: 'Apr', revenue: 38500, target: 42000 },
  { month: 'May', revenue: 51000, target: 44000 },
  { month: 'Jun', revenue: 47800, target: 46000 },
  { month: 'Jul', revenue: 56200, target: 48000 },
  { month: 'Aug', revenue: 61500, target: 52000 },
  { month: 'Sep', revenue: 58900, target: 55000 },
  { month: 'Oct', revenue: 67300, target: 58000 },
  { month: 'Nov', revenue: 72100, target: 62000 },
  { month: 'Dec', revenue: 84600, target: 68000 },
  { month: 'Jan', revenue: 79400, target: 72000 },
  { month: 'Feb', revenue: 91200, target: 78000 },
];

export const categoryData: CategoryDataPoint[] = [
  { category: 'Electronics', sales: 4200, returns: 320 },
  { category: 'Clothing', sales: 3800, returns: 480 },
  { category: 'Home & Garden', sales: 2900, returns: 210 },
  { category: 'Sports', sales: 3400, returns: 290 },
  { category: 'Beauty', sales: 2600, returns: 180 },
  { category: 'Books', sales: 1800, returns: 95 },
];

export const trafficSources: TrafficSource[] = [
  { name: 'Organic Search', value: 38, color: '#6366f1' },
  { name: 'Direct', value: 24, color: '#8b5cf6' },
  { name: 'Social Media', value: 19, color: '#a78bfa' },
  { name: 'Email', value: 12, color: '#c4b5fd' },
  { name: 'Referral', value: 7, color: '#ddd6fe' },
];

export const transactions: Transaction[] = [
  {
    id: 'TXN-001',
    customer: 'Alice Johnson',
    email: 'alice@example.com',
    amount: 1249.99,
    status: 'completed',
    date: '2026-03-10',
    product: 'MacBook Pro 14"',
  },
  {
    id: 'TXN-002',
    customer: 'Bob Martinez',
    email: 'bob@example.com',
    amount: 89.95,
    status: 'completed',
    date: '2026-03-10',
    product: 'Running Shoes',
  },
  {
    id: 'TXN-003',
    customer: 'Carol White',
    email: 'carol@example.com',
    amount: 349.00,
    status: 'pending',
    date: '2026-03-10',
    product: 'Smart Watch Series 9',
  },
  {
    id: 'TXN-004',
    customer: 'David Lee',
    email: 'david@example.com',
    amount: 24.99,
    status: 'failed',
    date: '2026-03-09',
    product: 'Novel Collection',
  },
  {
    id: 'TXN-005',
    customer: 'Emma Davis',
    email: 'emma@example.com',
    amount: 599.00,
    status: 'completed',
    date: '2026-03-09',
    product: 'DSLR Camera Kit',
  },
  {
    id: 'TXN-006',
    customer: 'Frank Wilson',
    email: 'frank@example.com',
    amount: 129.50,
    status: 'pending',
    date: '2026-03-09',
    product: 'Yoga Mat & Blocks Set',
  },
  {
    id: 'TXN-007',
    customer: 'Grace Chen',
    email: 'grace@example.com',
    amount: 2199.00,
    status: 'completed',
    date: '2026-03-08',
    product: 'Standing Desk Pro',
  },
  {
    id: 'TXN-008',
    customer: 'Henry Brown',
    email: 'henry@example.com',
    amount: 45.00,
    status: 'completed',
    date: '2026-03-08',
    product: 'Skincare Routine Kit',
  },
];

export const kpiData: KPIData[] = [
  {
    title: 'Total Revenue',
    value: '$91,200',
    change: 14.8,
    changeType: 'increase',
    icon: 'DollarSign',
    color: 'indigo',
  },
  {
    title: 'Active Users',
    value: '24,531',
    change: 8.2,
    changeType: 'increase',
    icon: 'Users',
    color: 'violet',
  },
  {
    title: 'Total Orders',
    value: '3,842',
    change: 5.4,
    changeType: 'increase',
    icon: 'ShoppingCart',
    color: 'purple',
  },
  {
    title: 'Growth Rate',
    value: '18.6%',
    change: 2.1,
    changeType: 'decrease',
    icon: 'TrendingUp',
    color: 'fuchsia',
  },
];
