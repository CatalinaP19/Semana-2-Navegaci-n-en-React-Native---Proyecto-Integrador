import { User, Order } from '../types';

export const userData: User = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  phone: '+1 234 567 8900',
  avatar: 'https://i.pravatar.cc/150?img=12',
  address: {
    street: '123 Main Street',
    city: 'New York',
    state: 'NY',
    zip: '10001',
    country: 'USA',
  },
};

export const orders: Order[] = [
  {
    id: 'ORD-001',
    date: '2024-11-01',
    status: 'delivered',
    total: 299.99,
    items: [],
  },
  {
    id: 'ORD-002',
    date: '2024-11-10',
    status: 'shipped',
    total: 449.98,
    items: [],
  },
];