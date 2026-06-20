import { CartItem }
from './cart.model';

export interface Order {

  _id?: string;

  items: CartItem[];

  totalAmount: number;

  status: string;
}