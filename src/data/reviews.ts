import { Review } from '../types';

export const reviews: Review[] = [
  {
    id: '1',
    productId: '1',
    userName: 'John Doe',
    rating: 5,
    comment: 'Amazing sound quality! Best headphones I ever owned.',
    date: '2024-01-15',
  },
  {
    id: '2',
    productId: '1',
    userName: 'Jane Smith',
    rating: 4,
    comment: 'Great product, but a bit pricey.',
    date: '2024-01-20',
  },
  {
    id: '3',
    productId: '2',
    userName: 'Mike Johnson',
    rating: 5,
    comment: 'Perfect for fitness tracking. Highly recommended!',
    date: '2024-02-01',
  },
];