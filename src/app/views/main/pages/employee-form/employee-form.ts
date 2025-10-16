import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { EmployeeService } from '../../../../shared/services/employee.service';
import { Employee } from '../../../../shared/models/employee.model';

@Component({
  selector: 'app-employee-form',
  imports: [],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeForm {
  private readonly fb = inject(FormBuilder);
  private readonly employeeService = inject(EmployeeService);

  employeeForm: FormGroup = this.fb.group({
    firstName: ['', [Validators.required, Validators.minLength(2)]],
    lastName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, this.phoneValidator]],
    position: ['', [Validators.required]],
    salary: [0, [Validators.required, Validators.min(0)]],
  });

  // Custom validator chỉ dùng cho employee form
  private phoneValidator(control: AbstractControl): ValidationErrors | null {
    const phone = control.value;
    if (!phone) return null;

    const vietnamPhoneRegex = /^(\+84|84|0)[3|5|7|8|9][0-9]{8}$/;
    return vietnamPhoneRegex.test(phone) ? null : { invalidPhone: true };
  }

  getFirstNameError(): string {
    const control = this.employeeForm.get('firstName');
    if (control?.hasError('required')) return 'Tên là bắt buộc';
    if (control?.hasError('minlength')) return 'Tên phải có ít nhất 2 ký tự';
    return '';
  }

  getLastNameError(): string {
    const control = this.employeeForm.get('lastName');
    if (control?.hasError('required')) return 'Họ là bắt buộc';
    if (control?.hasError('minlength')) return 'Họ phải có ít nhất 2 ký tự';
    return '';
  }

  getEmailError(): string {
    const control = this.employeeForm.get('email');
    if (control?.hasError('required')) return 'Email là bắt buộc';
    if (control?.hasError('email')) return 'Email không đúng định dạng';
    return '';
  }

  getPhoneError(): string {
    const control = this.employeeForm.get('phone');
    if (control?.hasError('required')) return 'Số điện thoại là bắt buộc';
    if (control?.hasError('invalidPhone')) return 'Số điện thoại không đúng định dạng Việt Nam';
    return '';
  }

  onSubmit(): void {
  if (this.employeeForm.valid) {
    const employee: Employee = this.employeeForm.value;
    this.employeeService.createEmployee(employee).subscribe(() => {
      console.log('Employee created successfully');
    });
  } else {
    this.employeeForm.markAllAsTouched();
  }
}
}
