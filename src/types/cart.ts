import type { Product } from '../data/catalog';

export interface CartItem {
  key: string;
  product: Product;
  variant: string;
  quantity: number;
  customName?: string;
  unitPrice: number;
}

export interface DeliveryAddress {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  county?: string;
  postcode: string;
  deliveryNotes?: string;
}

export interface Order {
  id: string;
  createdAt: string;
  fulfillment: 'delivery' | 'collect';
  collectionSlot?: string;
  address: DeliveryAddress;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  total: number;
  status: 'Confirmed' | 'Packed' | 'Dispatched';
}
