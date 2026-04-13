import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductService } from '../../../core/services/product.service';
import { CategoryDto, CreateProductDto } from '../../../core/models/product.model';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-product-form',
  standalone: false,
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent implements OnInit {
  @Output() finished = new EventEmitter<boolean>();
  productForm: FormGroup;
  categories: CategoryDto[] = [];
  loading = false;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private snackBar: MatSnackBar
  ) {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      price: [0, [Validators.required, Validators.min(0.01)]],
      stock: [0, [Validators.required, Validators.min(0)]],
      categoryId: [null, Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.productService.getCategories().subscribe({
      next: (cats) => this.categories = cats,
      error: (err) => this.snackBar.open('Error loading categories', 'Close', { duration: 3000 })
    });
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      this.loading = true;
      const productData: CreateProductDto = this.productForm.value;
      this.productService.createProduct(productData).subscribe({
        next: (response) => {
          if (response.status) {
            this.snackBar.open(response.message || 'Product created successfully', 'Close', { duration: 3000 });
            this.finished.emit(true);
          } else {
            this.snackBar.open(response.message, 'Close', { duration: 5000 });
          }
          this.loading = false;
        },
        error: (err) => {
          this.snackBar.open(err.message || 'Error creating product', 'Close', { duration: 5000 });
          this.loading = false;
        }
      });
    }
  }

  onCancel(): void {
    this.finished.emit(false);
  }
}

