# Calendar Modal Component

Un componente de calendario modal reutilizable para Angular que permite mostrar rangos de fechas, fechas especiales y selección de fechas.

## Características

- ✅ Modal responsive con Bootstrap
- ✅ Navegación entre meses
- ✅ Resaltado de rangos de fechas
- ✅ Fechas especiales (deuda, fin de campaña)
- ✅ Selección de fechas
- ✅ Información contextual
- ✅ Diseño moderno y accesible
- ✅ Formato de fecha dd/mm/yyyy

## Uso Básico

### 1. Importar el componente

```typescript
import { CalendarModalComponent, CalendarModalConfig } from './shared/components/calendar-modal/calendar-modal.component';
```

### 2. Configurar el componente

```typescript
export class MyComponent {
  showCalendar = false;
  calendarConfig: CalendarModalConfig = {
    title: 'Campaña 7',
    startDate: '01/02/2025',
    endDate: '28/02/2025',
    debtDueDate: '19/02/2025',
    campaignEndDate: '22/02/2025',
    showInfo: true
  };

  openCalendar(): void {
    this.showCalendar = true;
  }

  onCalendarClosed(event: any): void {
    this.showCalendar = false;
  }

  onDateSelected(event: {date: string, formattedDate: string}): void {
    console.log('Fecha seleccionada:', event.formattedDate);
  }
}
```

### 3. Usar en el template

```html
<app-calendar-modal
  *ngIf="showCalendar"
  [config]="calendarConfig"
  (closedEvent)="onCalendarClosed($event)"
  (dateSelectedEvent)="onDateSelected($event)">
</app-calendar-modal>
```

## Configuración

### CalendarModalConfig

```typescript
interface CalendarModalConfig {
  title?: string;              // Título del modal (default: 'Campaña 7')
  startDate?: string;          // Fecha de inicio en formato dd/mm/yyyy
  endDate?: string;            // Fecha de fin en formato dd/mm/yyyy
  debtDueDate?: string;        // Fecha de vencimiento de deuda
  campaignEndDate?: string;    // Fecha de fin de campaña
  showInfo?: boolean;          // Mostrar información adicional (default: true)
}
```

## Eventos

### closedEvent
Emitido cuando se cierra el modal.

```typescript
(closedEvent)="onCalendarClosed($event)"
// event = { closed: true }
```

### dateSelectedEvent
Emitido cuando se selecciona una fecha.

```typescript
(dateSelectedEvent)="onDateSelected($event)"
// event = { date: '15/02/2025', formattedDate: '15/02/2025' }
```

## Ejemplos de Uso

### Ejemplo 1: Campaña completa
```typescript
calendarConfig = {
  title: 'Campaña 7',
  startDate: '01/02/2025',
  endDate: '28/02/2025',
  debtDueDate: '19/02/2025',
  campaignEndDate: '22/02/2025',
  showInfo: true
};
```

### Ejemplo 2: Solo rango de fechas
```typescript
calendarConfig = {
  title: 'Selección de Fechas',
  startDate: '15/01/2025',
  endDate: '31/01/2025',
  showInfo: false
};
```

### Ejemplo 3: Solo fecha especial
```typescript
calendarConfig = {
  title: 'Fin de Campaña',
  campaignEndDate: '15/03/2025',
  showInfo: true
};
```

## Estilos y Personalización

El componente utiliza las siguientes clases CSS para personalización:

### Clases principales
- `.calendar-modal-size`: Tamaño del modal
- `.calendar-navigation`: Navegación del calendario
- `.calendar-grid`: Grid del calendario
- `.calendar-day`: Días individuales

### Estados de los días
- `.today`: Día actual
- `.selected`: Día seleccionado
- `.in-range`: Día dentro del rango
- `.start-date`: Fecha de inicio
- `.end-date`: Fecha de fin
- `.debt-due`: Fecha de vencimiento de deuda
- `.campaign-end`: Fecha de fin de campaña
- `.other-month`: Días de otros meses

## Responsive

El componente es completamente responsive y se adapta a diferentes tamaños de pantalla:

- **Desktop**: Modal de 400px de ancho
- **Tablet**: Modal del 50% del ancho
- **Mobile**: Modal del 95% del ancho

## Dependencias

- Angular Common
- Bootstrap (para el modal)
- Font Awesome (para iconos)

## Notas

- Las fechas deben estar en formato `dd/mm/yyyy`
- El componente maneja automáticamente la navegación entre meses
- Los eventos se emiten cuando se selecciona una fecha o se cierra el modal
- El diseño sigue los patrones de diseño del proyecto GGP 