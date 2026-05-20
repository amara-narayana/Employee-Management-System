import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  isExpanded = true;
  userRole = '';

  menuItems: any[] = [];

  constructor(private authService: AuthService) {
    this.userRole = this.authService.getRole();
    this.loadMenuItems();
  }

  loadMenuItems(): void {
    const commonItems = [
      { icon: 'fas fa-home', label: 'Dashboard', route: '/dashboard' },
      { icon: 'fas fa-user', label: 'Profile', route: '/profile' }
    ];

    const adminHrItems = [
      { icon: 'fas fa-users', label: 'Employees', route: '/employees' },
      { icon: 'fas fa-building', label: 'Departments', route: '/departments' },
      { icon: 'fas fa-calendar-check', label: 'Attendance', route: '/attendance' },
      { icon: 'fas fa-calendar-times', label: 'Leave Management', route: '/leaves' },
      { icon: 'fas fa-chart-bar', label: 'Reports', route: '/reports' }
    ];

    const employeeItems = [
      { icon: 'fas fa-calendar-check', label: 'My Attendance', route: '/attendance' },
      { icon: 'fas fa-calendar-times', label: 'My Leaves', route: '/leaves' }
    ];

    if (this.authService.isAdmin() || this.authService.isHR()) {
      this.menuItems = [...commonItems, ...adminHrItems];
    } else {
      this.menuItems = [...commonItems, ...employeeItems];
    }
  }

  toggleSidebar(): void {
    this.isExpanded = !this.isExpanded;
  }
}
