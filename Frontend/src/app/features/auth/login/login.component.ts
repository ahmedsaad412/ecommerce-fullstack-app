import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: false
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  loading = false;
  returnUrl: string = '/';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      userName: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(4)]]
    });

    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/products';
  }

  onSubmit(): void {
    debugger
    if (this.loginForm.invalid) return;

    this.loading = true;
    this.authService.login(this.loginForm.value).subscribe({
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
        this.snackBar.open(err.message || 'Login failed', 'Close', { duration: 5000 });
        this.loading = false;
      }
    });
  }
}
