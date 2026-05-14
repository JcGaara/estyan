import { Directive, ElementRef, HostListener, inject, Input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { CommonUtils } from '../utils/common-utils';

@Directive({
  selector: '[appNumberFormat]',
  standalone: true,
  providers: [DecimalPipe]
})
export class NumberFormatDirective {
  @Input() numberFormat: string = '1.2-2'; // Formato por defecto
  @Input() locale: string = 'es-PE';
    utils = inject(CommonUtils);

  private value: number = 0;

  constructor(
    private el: ElementRef,
    // private decimalPipe: DecimalPipe
  ) {    console.log(this.value);
}

  @HostListener('input', ['$event'])
  onInput(event: any): void {
    const input = this.el.nativeElement;
    let cleanValue = input.value.replace(/[^\d.]/g, '');
    
    // // Manejar múltiples puntos decimales
    // const parts = cleanValue.split('.');
    // console.log(parts)
    // if (parts.length > 2) {
    //   cleanValue = parts[0] + '.' + parts.slice(1).join('');
    //   console.log(cleanValue)
    // }
    
    // this.value = parseFloat(cleanValue) || 0;
        this.el.nativeElement.value = this.utils.formatPublicSale(cleanValue);

  }

  @HostListener('blur', ['$event'])
  onBlur(event: any): void {
    // const formatted = this.decimalPipe.transform(
    //   this.value,
    //   this.numberFormat,
    //   this.locale
    // );
    // this.el.nativeElement.value = formatted || '0.00';
    // console.log('OMAC');
    console.log(this.value);
    console.log(event.target.value);
    // this.value = Number(this.utils.formatPublicSale(this.value));
    if(event.target.value == '$0') {
        this.el.nativeElement.value = this.utils.formatPublicSale(1)
    }
    this.el.nativeElement.value = event.target.value;
  }

//   @HostListener('focus')
//   onFocus(): void {
//     this.el.nativeElement.value = this.value === 0 ? '' : this.value.toString();
//   }

//   @HostListener('keypress', ['$event'])
//   onKeyPress(event: KeyboardEvent): boolean {
//     const charCode = event.which ? event.which : event.keyCode;
//     const currentValue = this.el.nativeElement.value;
    
//     // Permitir números (48-57)
//     if (charCode >= 48 && charCode <= 57) {
//       return true;
//     }
    
//     // Permitir punto decimal (46) solo si no existe ya
//     if (charCode === 46 && !currentValue.includes('.')) {
//       return true;
//     }
    
//     event.preventDefault();
//     return false;
//   }
}