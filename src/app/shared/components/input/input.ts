import { Component, input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';

@Component({
  selector: 'app-input',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './input.html',
  styleUrl: './input.css',
})
export class Input {
  id = input<string>('input-id');
  label = input<string | null>(null);
  type = input<string>('text');
  placeholder = input<string>('');
  required = input<boolean>(false);
  disabled = input<boolean>(false);
  autocomplete = input<string>('off');
  errorMessage = input<string>('');

  control = input<FormControl | null>(null);

  hasError = computed(() => {
    const c = this.control();
    return !!(c && c.invalid && (c.dirty || c.touched));
  });
}
