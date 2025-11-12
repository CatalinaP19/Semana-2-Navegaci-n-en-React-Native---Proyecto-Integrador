export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export const categories: Category[] = [
  { id: '1', name: 'Electronics', icon: 'laptop', color: '#3b82f6' },
  { id: '2', name: 'Clothing', icon: 'shirt', color: '#8b5cf6' },
  { id: '3', name: 'Books', icon: 'book', color: '#f59e0b' },
  { id: '4', name: 'Sports', icon: 'basketball', color: '#10b981' },
  { id: '5', name: 'Home & Garden', icon: 'home', color: '#ef4444' },
];