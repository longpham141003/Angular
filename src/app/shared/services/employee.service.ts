import { inject, Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Employee, CreateEmployeeRequest } from '../models/employee.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/employees';

  getAllEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.apiUrl).pipe(delay(1500));
  }

  getEmployeeById(id: number): Observable<Employee> {
    return this.http.get<Employee>(this.apiUrl + '/' + id);
  }

  createEmployee(employee: CreateEmployeeRequest): Observable<Employee> {
    return this.http.post<Employee>(this.apiUrl, employee);
  }

  updateEmployee(id: number, employee: Partial<Employee>): Observable<Employee> {
    return this.http.put<Employee>(this.apiUrl + '/' + id, employee);
  }

  deleteEmployee(id: number): Observable<void> {
    return this.http.delete<void>(this.apiUrl + '/' + id);
  }
}
