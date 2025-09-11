export type User = {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Gym Owner' | 'Member';
  avatar: string;
  status: 'Active' | 'Inactive';
  clientId?: string;
  isRestricted?: boolean;
};

export type Subscription = {
  id: string;
  name: string;
  price: number;
  features: string[];
  status: 'Active' | 'Archived';
};

export type Transaction = {
  id: string;
  userId: string;
  user: {
    name: string;
    email: string;
  };
  subscription: string;
  amount: number;
  date: string;
  status: 'Paid' | 'Pending' | 'Failed';
};

export type Client = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  status: 'Active' | 'Inactive';
};

export type LoginHistory = {
  id: string;
  userId: string;
  date: string;
  ipAddress: string;
  device: string;
  status: 'Success' | 'Failed';
};

export type Advertisement = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  status: 'Active' | 'Inactive';
};
