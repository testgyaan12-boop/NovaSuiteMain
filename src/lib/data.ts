import type { User, Subscription, Transaction, Client, LoginHistory, Advertisement } from './types';

export const mockClients: Client[] = [
  { id: 'cli_001', name: 'Globex Corporation', email: 'contact@globex.com', avatar: 'G', status: 'Active' },
  { id: 'cli_002', name: 'Stark Industries', email: 'hr@stark.com', avatar: 'S', status: 'Active' },
  { id: 'cli_003', name: 'Wayne Enterprises', email: 'info@wayne.com', avatar: 'W', status: 'Inactive' },
  { id: 'cli_004', name: 'Cyberdyne Systems', email: 'support@cyberdyne.com', avatar: 'C', status: 'Active' },
];

export const mockUsers: User[] = [
  { id: 'usr_001', name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', avatar: 'A', status: 'Active', isRestricted: false },
  { id: 'usr_002', name: 'Bob Williams', email: 'bob@example.com', role: 'Gym Owner', avatar: 'B', status: 'Active', clientId: 'cli_001', isRestricted: false },
  { id: 'usr_003', name: 'Charlie Brown', email: 'charlie@example.com', role: 'Member', avatar: 'C', status: 'Active', clientId: 'cli_001', isRestricted: false },
  { id: 'usr_004', name: 'Diana Miller', email: 'diana@example.com', role: 'Member', avatar: 'D', status: 'Inactive', clientId: 'cli_002', isRestricted: true },
  { id: 'usr_005', name: 'Ethan Davis', email: 'ethan@example.com', role: 'Gym Owner', avatar: 'E', status: 'Active', clientId: 'cli_002', isRestricted: false },
  { id: 'usr_006', name: 'Fiona Garcia', email: 'fiona@example.com', role: 'Member', avatar: 'F', status: 'Active', clientId: 'cli_003', isRestricted: false },
  { id: 'usr_007', name: 'George Rodriguez', email: 'george@example.com', role: 'Member', avatar: 'G', status: 'Active', clientId: 'cli_004', isRestricted: false },
  { id: 'usr_008', name: 'Hannah Martinez', email: 'hannah@example.com', role: 'Admin', avatar: 'H', status: 'Active', isRestricted: false },
];

export const mockSubscriptions: Subscription[] = [
  { id: 'sub_001', name: 'Basic', price: 29.99, features: ['Gym Access', 'Locker Room'], status: 'Active' },
  { id: 'sub_002', name: 'Premium', price: 49.99, features: ['Gym Access', 'Locker Room', 'Group Classes', 'Sauna'], status: 'Active' },
  { id: 'sub_003', name: 'VIP', price: 99.99, features: ['All Premium Features', 'Personal Training', 'Towel Service'], status: 'Active' },
  { id: 'sub_004', name: 'Student Pass', price: 19.99, features: ['Gym Access'], status: 'Archived' },
];

export const mockTransactions: Transaction[] = [
  { id: 'txn_001', userId: 'usr_003', user: { name: 'Charlie Brown', email: 'charlie@example.com' }, subscription: 'Premium', amount: 49.99, date: '2024-07-20', status: 'Paid' },
  { id: 'txn_002', userId: 'usr_006', user: { name: 'Fiona Garcia', email: 'fiona@example.com' }, subscription: 'Basic', amount: 29.99, date: '2024-07-19', status: 'Paid' },
  { id: 'txn_003', userId: 'usr_007', user: { name: 'George Rodriguez', email: 'george@example.com' }, subscription: 'VIP', amount: 99.99, date: '2024-07-19', status: 'Pending' },
  { id: 'txn_004', userId: 'usr_003', user: { name: 'Charlie Brown', email: 'charlie@example.com' }, subscription: 'Premium', amount: 49.99, date: '2024-06-20', status: 'Paid' },
  { id: 'txn_005', userId: 'usr_004', user: { name: 'Diana Miller', email: 'diana@example.com' }, subscription: 'Basic', amount: 29.99, date: '2024-06-18', status: 'Failed' },
  { id: 'txn_006', userId: 'usr_006', user: { name: 'Fiona Garcia', email: 'fiona@example.com' }, subscription: 'Basic', amount: 29.99, date: '2024-06-19', status: 'Paid' },
];

export const mockLoginHistory: LoginHistory[] = [
  { id: 'log_001', userId: 'usr_001', date: '2024-07-23T10:00:00Z', ipAddress: '192.168.1.1', device: 'Chrome on macOS', status: 'Success' },
  { id: 'log_002', userId: 'usr_002', date: '2024-07-23T10:05:00Z', ipAddress: '203.0.113.45', device: 'Safari on iOS', status: 'Success' },
  { id: 'log_003', userId: 'usr_003', date: '2024-07-23T10:10:00Z', ipAddress: '198.51.100.22', device: 'Firefox on Windows', status: 'Success' },
  { id: 'log_004', userId: 'usr_004', date: '2024-07-23T10:12:00Z', ipAddress: '198.51.100.23', device: 'Chrome on Android', status: 'Failed' },
  { id: 'log_005', userId: 'usr_004', date: '2024-07-22T12:30:00Z', ipAddress: '198.51.100.23', device: 'Chrome on Android', status: 'Success' },
  { id: 'log_006', userId: 'usr_005', date: '2024-07-22T14:00:00Z', ipAddress: '203.0.113.46', device: 'Safari on macOS', status: 'Success' },
  { id: 'log_007', userId: 'usr_001', date: '2024-07-21T09:00:00Z', ipAddress: '192.168.1.1', device: 'Chrome on macOS', status: 'Success' },
];

export const mockAdvertisements: Advertisement[] = [
  { id: 'ad_001', title: 'Summer Fitness Challenge', description: 'Join our 30-day challenge to get in the best shape of your life.', imageUrl: 'https://picsum.photos/seed/1/600/400', status: 'Active' },
  { id: 'ad_002', title: 'New Yoga Classes', description: 'Mindful movement and meditation classes now available.', imageUrl: 'https://picsum.photos/seed/2/600/400', status: 'Active' },
  { id: 'ad_003', title: 'Refer a Friend, Get a Month Free', description: 'Bring a friend and you both save!', imageUrl: 'https://picsum.photos/seed/3/600/400', status: 'Inactive' },
];
