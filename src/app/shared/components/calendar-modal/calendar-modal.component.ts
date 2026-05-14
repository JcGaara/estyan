import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { TranslateService } from '@ngx-translate/core';

export interface CalendarDate {
  date: Date;
  day: number;
  month: number;
  year: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  isStartDate: boolean;
  isEndDate: boolean;
  isDebtDue?: boolean;
  isCampaignEnd?: boolean;
  isInRange?: boolean;
}

export interface CalendarModalConfig {
  title?: string;
  startDate?: string; // formato dd/mm/yyyy
  endDate?: string;
}

export interface CalendarItem {
  date: string;
  month: number;
  day: number;
  dayOfWeek: number;
  today: boolean;
  endCampaign: boolean;
  debtDue: boolean;
}

export interface Calendar {
  calendar: CalendarItem[];
}

@Component({
    selector: 'app-calendar-modal',
    templateUrl: './calendar-modal.component.html',
    styleUrls: ['./calendar-modal.component.scss'],
    standalone: false
})
export class CalendarModalComponent implements OnInit {
  @Input() config: CalendarModalConfig = {};

  // <-- usa setter para reaccionar a cada asignación programática
  private _data: Calendar = { calendar: [] };
  @Input() set data(value: Calendar) {
    this._data = value ?? { calendar: [] };
    // si el componente ya está inicializado, reconstruye todo
    if (this._initialized) {
      this.rebuildFromData();
    }
  }
  get data(): Calendar {
    return this._data;
  }

  dataMensajes: CalendarItem[] = [];
  selectedDate: Date | null = null;
  calendarDates: CalendarDate[][] = [];
  weekDays: string[] = [];
  months: string[] = [];
  monthAbbreviations: string[] = [];
  startDate: Date | null = null;
  endDate: Date | null = null;
  campaignEndDate: Date | null = null;

  _initialized = false;

  constructor(
    private translate: TranslateService,
    public activeModal: NgbActiveModal,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadTranslations();
    this.rebuildFromData();  // primera construcción
    document.addEventListener('click', (event) => {
      const target = event.target as HTMLElement;
      if (target.classList.contains('modal-backdrop') ||
        target.classList.contains('modal')) {
        this._initialized = false;
      }
    });
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this._initialized = true;
    }, 400);
  }

  ngClosedModal() {
    this._initialized = false;
    this.activeModal.dismiss('closed');
  }
  ngOnDestroy(): void {
    this._initialized = false;
  }

  ngShowText(date: string): string {
    // Convertir la fecha string a Date object
    const fechaDeuda = new Date(date);
    const fechaActual = new Date();

    // Normalizar las fechas para comparar solo día, mes y año (sin horas)
    fechaDeuda.setHours(0, 0, 0, 0);
    fechaActual.setHours(0, 0, 0, 0);

    // Comparar fechas
    if (fechaActual < fechaDeuda) {
      return `Tu deuda vence el `;
    } else {
      return `Tu deuda venció el `;
    }
  }

  /** Reconstruye todo a partir de this.data */
  private rebuildFromData(): void {
    // defensivas
    const items = this.data?.calendar ?? [];
    this.calendarDates = [];        // reset
    this.dataMensajes = [];         // reset
    this.startDate = null;          // reset
    this.endDate = null;            // reset

    if (items.length === 0) {
      this.cdr.detectChanges();
      return;
    }

    this.setDateFromData();
    this.parseDates();
    this.generateCalendar();
    this.generateMessages();

    // si usas OnPush o para forzar repaint inmediato
    this.cdr.detectChanges();
  }

  generateMessages() {
    const items = this.data?.calendar ?? [];
    this.dataMensajes = items.filter(item => item.endCampaign || item.debtDue);
  }

  loadTranslations(): void {
    // Cargar días de la semana
    this.translate.get('weekday').subscribe((weekdayTranslations: any) => {
      this.weekDays = [];
      const dayName = weekdayTranslations[7] || '';
      this.weekDays.push(dayName.substring(0, 3));
      for (let i = 1; i <= 6; i++) {
        const name = weekdayTranslations[i] || '';
        this.weekDays.push(name.substring(0, 3));
      }
    });

    // Cargar meses
    this.translate.get('month').subscribe((monthTranslations: any) => {
      this.months = [];
      this.monthAbbreviations = [];
      for (let i = 1; i <= 12; i++) {
        const monthName = monthTranslations[i] || '';
        this.months.push(monthName);
        this.monthAbbreviations.push(monthName.substring(0, 3));
      }
    });
  }

  setDateFromData() {
    const items = this.data?.calendar ?? [];
    if (items.length === 0) return;

    const first = items[0];
    const last = items[items.length - 1];

    const dStart = this._formatearFecha(first.date);
    const dEnd = this._formatearFecha(last.date);

    this.config.startDate = this.formatDate(dStart);
    this.config.endDate = this.formatDate(dEnd);
  }

  parseDates(): void {
    if (this.config.startDate) {
      this.startDate = this.parseDateString(this.config.startDate);
    }
    if (this.config.endDate) {
      this.endDate = this.parseDateString(this.config.endDate);
    }
  }

  parseDateString(dateString: string): Date {
    const [day, month, year] = dateString.split('/').map(Number);
    return new Date(year, month - 1, day);
  }

  formatDate(date: Date): string {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  }

  generateCalendar(): void {
    const items = this.data?.calendar ?? [];
    if (items.length === 0) return;

    let currentWeek: CalendarDate[] = [];

    const first = items[0];
    const blanks = (first.dayOfWeek && first.dayOfWeek !== 7) ? first.dayOfWeek : 0;

    for (let i = 1; i <= blanks; i++) {
      currentWeek.push({
        date: new Date(),
        day: 0,
        month: 0,
        year: 0,
        isCurrentMonth: false,
        isToday: false,
        isStartDate: false,
        isEndDate: false,
        isDebtDue: false,
        isCampaignEnd: false,
        isInRange: false
      });
    }

    for (const it of items) {
      const d = this._formatearFecha(it.date);
      const monthFromData = (it as any).month; // si viene en 1..12
      const monthZeroBased = monthFromData ? (monthFromData - 1) : d.getMonth();

      const calendarDate: CalendarDate = {
        date: d,
        day: it.day,
        month: monthZeroBased,
        year: d.getFullYear(),
        isCurrentMonth: true,
        isToday: this.isToday(d),
        isStartDate: false,
        isEndDate: false,
        isDebtDue: !!it.debtDue,
        isCampaignEnd: !!it.endCampaign,
        isInRange: true
      };

      currentWeek.push(calendarDate);
      if (currentWeek.length === 7) {
        this.calendarDates.push(currentWeek);
        currentWeek = [];
      }
    }
    if (currentWeek.length > 0) {
      this.calendarDates.push(currentWeek);
    }
  }

  isToday(date: Date): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d.getTime() === today.getTime();
  }

  isSameDate(date1: Date, date2: Date): boolean {
    return date1.getDate() === date2.getDate() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getFullYear() === date2.getFullYear();
  }

  getCurrentMonthYear(): string {
    const month = this.months[this.startDate?.getMonth() || 0];
    const year = this.startDate?.getFullYear() || 0;
    return `${month} ${year}`;
  }

  getMonthAbbreviation(month: number): string {
    const monthName = this.months[month] || '';
    return monthName.substring(0, 3);
  }

  _formatearFecha(fechaStr: string): Date {
    // Si ya viene en ISO o 'YYYY-MM-DD', new Date(...) funciona;
    // si necesitas exactitud de zona horaria puedes parsear manualmente.
    const date = new Date(fechaStr);
    return new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  }
}