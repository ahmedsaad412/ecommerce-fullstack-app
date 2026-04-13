import { Component, OnInit } from '@angular/core';
import { AuthService } from './core/services/auth.service';
import { CartService } from './core/services/cart.service';
import { User } from './core/models/user.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone: false
})
export class AppComponent implements OnInit {
  currentUser$: Observable<User | null>;
  currentUser: User | null = null;
  showAddCategoryForm = false;

  constructor(
    private authService: AuthService,
    private cartService: CartService
  ) {
    this.currentUser$ = this.authService.currentUser$;
  }

  ngOnInit(): void {
    this.currentUser$.subscribe(user => {
      this.currentUser = user;
      
      // Reset form state when user changes or logs out
      this.showAddCategoryForm = false;

      if (user && user.role === 'User') {
        this.cartService.getCart().subscribe();
      }
    });
  }

  get cartCount(): number {
    return this.currentUser?.role === 'User' ? this.cartService.getCartCount() : 0;
  }

  logout(): void {
    this.authService.logout();
  }

  toggleAddCategoryForm(): void {
    this.showAddCategoryForm = !this.showAddCategoryForm;
  }

  onCategoryFinished(success: boolean): void {
    this.showAddCategoryForm = false;
  }
}

