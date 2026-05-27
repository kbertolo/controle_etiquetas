export type OrderStatus = 'pending' | 'production' | 'printed' | 'finished' | 'delivered';

export interface Product {
  id: string;
  name: string;
  category?: string;
  label_size?: string;
  material_type?: string;
  price: number;
  notes?: string;
  image_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  customer_name: string;
  customer_phone?: string;
  total_amount: number;
  deadline?: string;
  notes?: string;
  status: OrderStatus;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  unit_price: number;
  subtotal: number;
  created_at: string;
  product?: Product;
}

export interface OrderFile {
  id: string;
  order_id: string;
  file_name: string;
  file_url: string;
  file_type?: string;
  file_size?: number;
  created_at: string;
}

export interface OrderWithItems extends Order {
  order_items: OrderItem[];
  order_files?: OrderFile[];
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'Pendente',
  production: 'Em Produção',
  printed: 'Impresso',
  finished: 'Finalizado',
  delivered: 'Entregue',
};

export const ORDER_STATUS_COLORS: Record<OrderStatus, string> = {
  pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  production: 'bg-blue-100 text-blue-800 border-blue-200',
  printed: 'bg-purple-100 text-purple-800 border-purple-200',
  finished: 'bg-green-100 text-green-800 border-green-200',
  delivered: 'bg-gray-100 text-gray-800 border-gray-200',
};

// Made with Bob
