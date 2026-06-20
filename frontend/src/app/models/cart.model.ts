export interface CartItem {

  product: {
    _id: string;
    name: string;
    price: number;
    image: string;
    category: string;
  };

  quantity: number;
}

export interface Cart {

  _id: string;

  user: string;

  items: CartItem[];
}