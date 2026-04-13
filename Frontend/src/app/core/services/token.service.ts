import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class TokenService {
  private readonly TOKEN_KEY = 'token';

  saveToken(token: string): void {
    debugger
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  getToken(): string | null {
    debugger
    return localStorage.getItem(this.TOKEN_KEY);
  }

  removeToken(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }

  decodeToken(token: string): any {
    try {
      return jwtDecode(token);
    } catch (e) {
      return null;
    }
  }

  getRole(): string | null {
    const token = this.getToken();
    if (!token) return null;

    const decoded = this.decodeToken(token);
    return decoded ? decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"] : null;
  }

  getUserId(): number | null {
    const token = this.getToken();
    if (!token) return null;

    const decoded = this.decodeToken(token);
    return decoded ? decoded.id : null;
  }

  getUserName(): string | null {
      const token = this.getToken();
      if (!token) return null;

      const decoded = this.decodeToken(token);
      return decoded ? decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"] : null;
  }

  isTokenExpired(): boolean {
    const token = this.getToken();
    if (!token) return true;

    const decoded = this.decodeToken(token);
    if (!decoded || !decoded.exp) return true;

    const expirationDate = decoded.exp * 1000;
    return Date.now() > expirationDate;
  }
}
