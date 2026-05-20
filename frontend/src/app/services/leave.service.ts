import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LeaveRequest, Leave } from '../models/leave.model';

@Injectable({
  providedIn: 'root'
})
export class LeaveService {
  private apiUrl = 'http://localhost:8080/api/leaves';

  constructor(private http: HttpClient) { }

  getLeaves(): Observable<Leave[]> {
    return this.http.get<Leave[]>(this.apiUrl);
  }

  getLeave(id: number): Observable<Leave> {
    return this.http.get<Leave>(`${this.apiUrl}/${id}`);
  }

  applyLeave(leaveRequest: LeaveRequest): Observable<Leave> {
    return this.http.post<Leave>(this.apiUrl, leaveRequest);
  }

  approveLeave(id: number): Observable<Leave> {
    return this.http.put<Leave>(`${this.apiUrl}/${id}/approve`, {});
  }

  rejectLeave(id: number): Observable<Leave> {
    return this.http.put<Leave>(`${this.apiUrl}/${id}/reject`, {});
  }
}
