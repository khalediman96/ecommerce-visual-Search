export interface CartDTO { id: string; userId: string; items: Array<{ productId: string; quantity: number; price: number }>; total: number }
