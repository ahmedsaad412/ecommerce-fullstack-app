import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { ApiService } from './api.service';
import { TokenService } from './token.service';
import { LoginRequest, RegisterRequest, AuthResponse } from '../models/auth.model';
import { User } from '../models/user.model';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private apiService: ApiService,
    private tokenService: TokenService,
    private router: Router
  ) {
    this.loadCurrentUser();
  }

  login(credentials: LoginRequest): Observable<string> {
    return this.apiService.post<string>('auth/login', credentials).pipe(
      map(token => {
        this.tokenService.saveToken(token);
        this.loadCurrentUser();
        return token;
      })
    );
  }

  register(userData: RegisterRequest): Observable<string> {
    return this.apiService.post<string>('auth/register', userData);
  }

  logout(): void {
    this.tokenService.removeToken();
    this.currentUserSubject.next(null);
    this.router.navigate(['/auth/login']);
  }

  isAuthenticated(): boolean {
    return !!this.tokenService.getToken() && !this.tokenService.isTokenExpired();
  }

  getRole(): string | null {
    return this.tokenService.getRole();
  }

  private loadCurrentUser(): void {
    const token = this.tokenService.getToken();
    if (token && !this.tokenService.isTokenExpired()) {
      const user: User = {
        id: this.tokenService.getUserId() || 0,
        userName: this.tokenService.getUserName() || '',
        role: this.tokenService.getRole() || ''
      };
      this.currentUserSubject.next(user);
    } else {
      this.currentUserSubject.next(null);
    }
  }
}
