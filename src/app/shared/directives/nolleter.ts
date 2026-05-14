import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[noLetters]',
  standalone: true,
})
export class NoLettersDirective {
  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    const allowedKeys = [
      'Backspace',
      'Tab',
      'ArrowLeft',
      'ArrowRight',
      'Delete',
    ];

    if (allowedKeys.includes(event.key)) {
      return;
    }

    // Permite números y símbolos (NO letras)
    if (/^[a-zA-Z]$/.test(event.key)) {
      event.preventDefault();
    }
    if (/[^\d]/.test(event.key)) {
      event.preventDefault();
    }
  }

  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent) {
    const pastedText = event.clipboardData?.getData('text') || '';

    if (/[a-zA-Z]/.test(pastedText)) {
      event.preventDefault();
    }
  }
}
