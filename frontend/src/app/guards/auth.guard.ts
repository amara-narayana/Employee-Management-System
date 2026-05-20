import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): boolean {
    
    if (this.authService.isAuthenticated()) {
      const expectedRole = next.data['expectedRole'];
      
      if (expectedRole) {
        const userRole = this.authService.getRole();
        if (userRole === expectedRole || expectedRole.includes(userRole)) {
          return true;
        }
        this.router.navigate(['/unauthorized']);
        return false;
      }
      
      return true;
    }
    
    this.router.navigate(['/login']);
    return false;
  }
}
