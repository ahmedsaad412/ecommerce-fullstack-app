import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CartService } from '../../../core/services/cart.service';
import { CartDto, CartItemDto } from '../../../core/models/cart.model';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cart: CartDto | null = null;
  displayedColumns: string[] = ['productName', 'price', 'quantity', 'subTotal', 'actions'];
  loading = false;

  constructor(
    private cartService: CartService,
    private snackBar: MatSnackBar,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadCart();
    debugger
    this.cartService.cart$.subscribe(cart => this.cart = cart)
    debugger;
    this.cd.detectChanges();
  }

  loadCart(): void {
    this.loading = true;
    this.cd.detectChanges();
    this.cartService.getCart().subscribe({
      next: (data) => {
        debugger
        this.cart = data;
        debugger
        this.cartService.cart$.subscribe(cart => this.cart = data)
        this.loading = false;
        this.cd.detectChanges();
      },
      error: (err) => {
        this.showError(err.message);
        this.loading = false;
        this.cd.detectChanges();
      }
    });
  }

  updateQuantity(item: CartItemDto, delta: number): void {
    debugger
    const newQuantity = item.quantity + delta;
    if (newQuantity < 0) return;

    this.cartService.updateCart({ productId: item.productId, quantity: newQuantity }).subscribe({
      next: () => {
     if (this.cart && this.cart.items) {
      debugger
        // find the item by productId
        const target = this.cart.items.find(i => i.productId === item.productId);
        if (target) {
          target.quantity = newQuantity;
          target.subTotal = target.price * newQuantity;
        }

        // recalc totals
        this.cart.total = this.cart.items.reduce((sum, i) => sum + i.subTotal, 0);

        // trigger UI refresh if OnPush
        this.cd.markForCheck();
      }
        this.snackBar.open('Cart updated', 'Close', { duration: 2000 });
        
      },
      error: (err) => this.showError(err.message)
    });
  }

  removeItem(item: CartItemDto): void {
    debugger
    this.cartService.updateCart({ productId: item.productId, quantity: 0 }).subscribe({
      next: () => {
        debugger
      if (this.cart && this.cart.items) {
        const index = this.cart.items.findIndex(i => i.productId === item.productId);
        if (index !== -1) {
          this.cart.items.splice(index, 1);
          // reassign to trigger table update
          this.cart.items = [...this.cart.items];
        }

        this.cart.total = this.cart.items.reduce((sum, i) => sum + i.subTotal, 0);
        this.cd.markForCheck();
      }
        this.snackBar.open('Item removed', 'Close', { duration: 2000 });
      },
      error: (err) => this.showError(err.message)
    });
  }

  private showError(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 5000 });
  }
}
