import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-animated-toast',
  imports: [],
  templateUrl: './animated-toast.html',
  styleUrl: './animated-toast.css'
})
export class AnimatedToast {
  readonly visible = signal<boolean>(true);
  readonly message = input<string>('Thao tác thành công!');
  readonly type = input<'success' | 'error'>('success');

  close() : void {
    this.visible.set(false);
  }
}
