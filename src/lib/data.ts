import type { User, Subscription, Transaction, Client } from './types';

export const mockClients: Client[] = [
  { id: 'cli_001', name: 'Globex Corporation', email: 'contact@globex.com', avatar: 'G', status: 'Active' },
  { id: 'cli_002', name: 'Stark Industries', email: 'hr@stark.com', avatar: 'S', status: 'Active' },
  { id: 'cli_003', name: 'Wayne Enterprises', email: 'info@wayne.com', avatar: 'W', status: 'Inactive' },
  { id: 'cli_004', name: 'Cyberdyne Systems', email: 'support@cyberdyne.com', avatar: 'C', status: 'Active' },
];

export const mockUsers: User[] = [
  { id: 'usr_001', name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', avatar: 'A', status: 'Active' },
  { id: 'usr_002', name: 'Bob Williams', email: 'bob@example.com', role: 'Gym Owner', avatar: 'B', status: 'Active', clientId: 'cli_001' },
  { id: 'usr_003', name: 'Charlie Brown', email: 'charlie@example.com', role: 'Member', avatar: 'C', status: 'Active', clientId: 'cli_001' },
  { id: 'usr_004', name: 'Diana Miller', email: 'diana@example.com', role: 'Member', avatar: 'D', status: 'Inactive', clientId: 'cli_002' },
  { id: 'usr_005', name: 'Ethan Davis', email: 'ethan@example.com', role: 'Gym Owner', avatar: 'E', status: 'Active', clientId: 'cli_002' },
  { id: 'usr_006', name: 'Fiona Garcia', email: 'fiona@example.com', role: 'Member', avatar: 'F', status: 'Active', clientId: 'cli_003' },
  { id: 'usr_007', name: 'George Rodriguez', email: 'george@example.com', role: 'Member', avatar: 'G', status: 'Active', clientId: 'cli_004' },
  { id: 'usr_008', name: 'Hannah Martinez', email: 'hannah@example.com', role: 'Admin', avatar: 'H', status: 'Active' },
];

export const mockSubscriptions: Subscription[] = [
  { id: 'sub_001', name: 'Basic', price: 29.99, features: ['Gym Access', 'Locker Room'], status: 'Active' },
  { id: 'sub_002', name: 'Premium', price: 49.99, features: ['Gym Access', 'Locker Room', 'Group Classes', 'Sauna'], status: 'Active' },
  { id: 'sub_003', name: 'VIP', price: 99.99, features: ['All Premium Features', 'Personal Training', 'Towel Service'], status: 'Active' },
  { id: 'sub_004', name: 'Student Pass', price: 19.99, features: ['Gym Access'], status: 'Archived' },
];

export const mockTransactions: Transaction[] = [
  { id: 'txn_001', user: { name: 'Charlie Brown', email: 'charlie@example.com' }, subscription: 'Premium', amount: 49.99, date: '2024-07-20', status: 'Paid' },
  { id: 'txn_002', user: { name: 'Fiona Garcia', email: 'fiona@example.com' }, subscription: 'Basic', amount: 29.99, date: '2024-07-19', status: 'Paid' },
  { id: 'txn_003', user: { name: 'George Rodriguez', email: 'george@example.com' }, subscription: 'VIP', amount: 99.99, date: '2024-07-19', status: 'Pending' },
  { id: 'txn_004', user: { name: 'Charlie Brown', email: 'charlie@example.com' }, subscription: 'Premium', amount: 49.99, date: '2024-06-20', status: 'Paid' },
  { id: 'txn_005', user: { name: 'Diana Miller', email: 'diana@example.com' }, subscription: 'Basic', amount: 29.99, date: '2024-06-18', status: 'Failed' },
  { id: 'txn_006', user: { name: 'Fiona Garcia', email: 'fiona@example.com' }, subscription: 'Basic', amount: 29.99, date: '2024-06-19', status: 'Paid' },
];
