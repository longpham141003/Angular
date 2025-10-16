import { Component, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-confirm-dialog',
  imports: [],
  templateUrl: './confirm-dialog.html',
  styleUrl: './confirm-dialog.css'
})
export class ConfirmDialog {
  title = input<string>('Xác nhận');
  message = input<string>('Bạn có chắc chắn muốn thực hiện thao tác này?');
  confirmText = input<string>('Xác nhận');
  cancelText = input<string>('Hủy')

  confirmed = output<void>();
  cancelled = output<void>();

  isVisible = input<boolean>(false);



  onConfirm(): void {
    this.confirmed.emit();
  }

  onCancel(): void {
    this.cancelled.emit();
  }
}
