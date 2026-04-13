import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    const expectedRoles: string[] = route.data['roles'];
    const userRole = this.authService.getRole();

    if (this.authService.isAuthenticated() && expectedRoles.includes(userRole || '')) {
      return true;
    }

    // If authenticated but wrong role, redirect to home or unauthorized page
    this.router.navigate(['/products']);
    return false;
  }
}
