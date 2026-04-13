import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { ApiService } from './api.service';
import { CartDto, AddToCartDto, UpdateCartDto } from '../models/cart.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartSubject = new BehaviorSubject<CartDto | null>(null);
  cart$ = this.cartSubject.asObservable();

  constructor(private apiService: ApiService) {
    // Optionally load cart on init if user is logged in
    // This could also be triggered by a login event
  }

  getCart(): Observable<CartDto> {
    return this.apiService.get<CartDto>('cart').pipe(
      tap(cart => this.cartSubject.next(cart))
    );
  }

  addToCart(dto: AddToCartDto): Observable<any> {
    return this.apiService.post<any>('cart/add', dto).pipe(
      tap(() => this.refreshCart())
    );
  }

  updateCart(dto: UpdateCartDto): Observable<any> {
    return this.apiService.put<any>('cart/update', dto).pipe(
      tap(() => this.refreshCart())
    );
  }

  private refreshCart(): void {
    this.getCart().subscribe();
  }

  getCartCount(): number {
    const cart = this.cartSubject.value;
    if (!cart || !cart.items) return 0;
    return cart.items.reduce((acc, item) => acc + item.quantity, 0);
  }
}
