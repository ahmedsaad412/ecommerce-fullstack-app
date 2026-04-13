import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductService } from '../../../core/services/product.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CreateCategoryDto } from '../../../core/models/product.model';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-category-form',
  standalone: false,
  templateUrl: './category-form.component.html',
  styleUrls: ['./category-form.component.css']
})
export class CategoryFormComponent {
  @Output() finished = new EventEmitter<boolean>();
  categoryForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private snackBar: MatSnackBar
  ) {
    this.categoryForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]]
    });
  }

  onSubmit(): void {
  if (this.categoryForm.valid) {
    this.loading = true;
    const categoryData: CreateCategoryDto = this.categoryForm.value;
    this.productService.createCategory(categoryData)
      .pipe(finalize(() => this.loading = false))
      .subscribe({
        next: (response) => {
          if (response.status) {
            this.snackBar.open(response.message || 'Category created successfully', 'Close', { duration: 3000 });
            this.finished.emit(true);
          } else {
            this.snackBar.open(response.message, 'Close', { duration: 5000 });
          }
        },
        error: (err) => {
          this.snackBar.open(err.message || 'Error creating category', 'Close', { duration: 5000 });
        }
      });
  }
}

  onCancel(): void {
    this.finished.emit(false);
  }
}

