import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'defaultValue',
    standalone: false
})

export class DefaultValuePipe implements PipeTransform {
  transform(value: any, defaultValue: string = '-'): string {
    // Verifica si el valor es nulo, undefined, vacío o solo espacios
    return value?.toString().trim() ? value : defaultValue;
  }
}