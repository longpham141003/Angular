import { Component, inject, OnInit, signal } from '@angular/core';
import { EmployeeService } from '../../../../shared/services/employee.service';
import { Employee } from '../../../../shared/models/employee.model';
import { Loading } from '../../../../shared/components/loading/loading';
import { ConfirmDialog } from '../../../../shared/components/confirm-dialog/confirm-dialog';
import { AnimatedToast } from "../../../../shared/components/animated-toast/animated-toast";

@Component({
  selector: 'app-employee-list',
  imports: [Loading,  ConfirmDialog, AnimatedToast],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList implements OnInit {
  private readonly employeeService = inject(EmployeeService);
  readonly errorMessage = signal<string>('');
  readonly loading = signal<boolean>(false);
  readonly employees = signal<Employee[]>([]);

  readonly showToast = signal<boolean>(false);
  readonly toastMessage = signal<string>('');
  readonly toastType = signal<'success' | 'error'>('success');

  readonly confirmDialogVisible = signal(false);
  readonly employeeToDelete = signal<Employee | null>(null);

  ngOnInit(): void {
    this.loadEmployees();
  }

  showSuccessToast(message: string): void {
    this.toastMessage.set(message);
    this.toastType.set('success');
    this.showToast.set(true);
  }

  showErrorToast(message: string): void {
    this.toastMessage.set(message);
    this.toastType.set('error');
    this.showToast.set(true);
  }

  loadEmployees(): void {
    this.loading.set(true);
    this.employeeService.getAllEmployees().subscribe({
      next: (employess) => {
        this.employees.set(employess);
        this.loading.set(false);
      },
      error: (error) => {
        this.errorMessage.set('Failed to load employees: ' + error.message);
        this.loading.set(false);
      },
    });
  }

  onDeleteClick(employee: Employee): void {
    this.employeeToDelete.set(employee);
    this.confirmDialogVisible.set(true);
  }

  onConfirmDelete(): void {
    const employee = this.employeeToDelete();
    if (employee) {
      this.loading.set(true);
      this.employeeService.deleteEmployee(employee.id).subscribe({
        next: () => {
          this.employees.set(this.employees().filter((emp) => emp.id !== employee.id));
          this.loading.set(false);
          this.showSuccessToast('Xóa nhân viên thành công!');
        },
        error: (error) => {
          this.errorMessage.set('Failed to delete employee: ' + error.message);
          this.loading.set(false);
          this.showErrorToast('Xóa nhân viên thất bại!');
        },
      });
    }
    this.confirmDialogVisible.set(false);
    this.employeeToDelete.set(null);
  }

  onCancelDelete(): void {
    this.confirmDialogVisible.set(false);
    this.employeeToDelete.set(null);
  }
}
