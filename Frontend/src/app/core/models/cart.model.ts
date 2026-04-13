export interface CartItemDto {
  productId: number;
  productName: string;
  price: number;
  quantity: number;
  subTotal: number;
}

export interface CartDto {
  items: CartItemDto[];
  total: number;
}

export interface AddToCartDto {
  productId: number;
  quantity: number;
}

export interface UpdateCartDto {
  productId: number;
  quantity: number;
}
