import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
  standalone: false
})
export class RegisterComponent implements OnInit {
  registerForm!: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      userName: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(4)]],
      confirmPassword: ['', [Validators.required]],
      roleId: [3] // Default 'User' role as per previous investigation
    }, { validator: this.passwordMatchValidator });
  }

  passwordMatchValidator(g: FormGroup) {
    return g.get('password')?.value === g.get('confirmPassword')?.value
      ? null : { 'mismatch': true };
  }

  onSubmit(): void {
    if (this.registerForm.invalid) return;

    this.loading = true;
    const { confirmPassword, ...registerData } = this.registerForm.value;

    this.authService.register(registerData).subscribe({
      next: () => {
        this.authService.currentUser$.subscribe(user => {
        debugger
        if (!user) return;

        this.snackBar.open('Login successful!', 'Close', { duration: 3000 });

        // 🎯 Role-based routing
        if (user.role === 'Admin') {
          this.router.navigate(['/admin']);
        }
        else if (user.role === 'ProductOwner') {
          this.router.navigate(['/products/manage']);
        }
        else {
          this.router.navigate(['/products']);
        }
      });
      },
      error: (err) => {
        this.snackBar.open(err.message || 'Registration failed', 'Close', { duration: 5000 });
        this.loading = false;
      }
    });
  }
}
