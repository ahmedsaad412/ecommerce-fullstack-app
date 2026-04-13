import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ProductService } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';
import { ProductDto, CategoryDto } from '../../../core/models/product.model';
import { MatSnackBar } from '@angular/material/snack-bar';
import { JwtService } from '../../../core/services/jwt.service';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-list',
  standalone: false,
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: ProductDto[] = [];
  categories: CategoryDto[] = [];
  selectedCategoryId?: number;
  loading = false;
  showAddProductForm = false;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private snackBar: MatSnackBar,
    private cd: ChangeDetectorRef,
    private jwt: JwtService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const role = this.jwt.getRole();
    if (!role) {
      this.router.navigate(['/login']);
    } else {
      this.loadCategories();
      this.loadProducts();
      this.cd.detectChanges();
    }
  }

  loadCategories(): void {
    this.productService.getCategories().subscribe({
      next: (data) => {
        this.categories = data;
        this.loading = false;
        this.cd.detectChanges();
      },
      error: (err) => this.showError(err.message)
    });
  }

  loadProducts(categoryId?: number): void {
    this.loading = true;
    this.cd.detectChanges();

    let request$: Observable<ProductDto[]>;
    const role = this.jwt.getRole(); 
    
    if (role === 'ProductOwner') {
      request$ = this.productService.getOwnerProducts(categoryId);
    } else {
      request$ = this.productService.getProducts(categoryId);
    }

    request$.subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
        this.cd.markForCheck();
      },
      error: (err) => {
        this.showError(err.message);
        this.loading = false;
        this.cd.markForCheck();
      }
    });
  }


  onCategoryChange(): void {
    this.loadProducts(this.selectedCategoryId);
    
  }

  addToCart(product: ProductDto): void {
    if (product.stock === 0) return;

    this.cartService.addToCart({ productId: product.id, quantity: 1 }).subscribe({
      next: () => {
        this.snackBar.open('Added to cart', 'Close', { duration: 3000 });
      },
      error: (err) => this.showError(err.message)
    });
  }

  private showError(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 5000, panelClass: ['error-snackbar'] });
  }

  get isProductOwner(): boolean {
    return this.jwt.getRole() === 'ProductOwner';
  }

  toggleAddProductForm(): void {
    this.showAddProductForm = !this.showAddProductForm;
  }

  onProductFinished(success: boolean): void {
    this.showAddProductForm = false;
    if (success) {
      this.loadProducts(this.selectedCategoryId); // Refresh list
    }
  }
}

