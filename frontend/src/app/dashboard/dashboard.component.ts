import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  stats = {
    totalEmployees: 0,
    totalDepartments: 0,
    activeEmployees: 0,
    pendingLeaves: 0
  };

  constructor() {
    // In a real app, fetch these from backend
    this.loadDashboardStats();
  }

  loadDashboardStats(): void {
    // Mock data - replace with actual API calls
    this.stats = {
      totalEmployees: 150,
      totalDepartments: 8,
      activeEmployees: 142,
      pendingLeaves: 12
    };
  }
}
