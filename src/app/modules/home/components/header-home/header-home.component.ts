import { DatePipe } from '@angular/common';
import { Component, OnInit, OnDestroy, Input, SimpleChanges } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { HomeService } from '../../home.service';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { DetalleService } from 'src/app/shared/services/detalle.service';
import { TranslateService } from '@ngx-translate/core';
import { CalendarModalComponent } from 'src/app/shared/components/calendar-modal/calendar-modal.component';
import { Subject, takeUntil } from 'rxjs';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';

// Interfaces

interface CountdownInfo {
  hours?: number;
  minutes?: number;
  seconds?: number;
  days?: number;
  isLastHours: boolean;
}

@Component({
    selector: 'app-header-home',
    templateUrl: './header-home.component.html',
    styleUrls: ['./header-home.component.scss'],
    providers: [DatePipe],
    standalone: false
})

export class HeaderHomeComponent implements OnInit, OnDestroy {
  @Input() userName: string = "";
  @Input() campaign: string = "";
  @Input() week: string = "";
  @Input() lastUpdate: string = "";
  @Input() endCampaign: string | undefined;
  @Input() alertaFinCampanaDias: number = 0;
  @Input() alertaFinCampanaHoras: number = 0;
  @Input() isStickyActive: boolean = false;
  @Input() completeIsHeader: boolean = false;

  // Weekend mode state
  isWeekend: boolean = false;

  // Countdown state
  lasthours: boolean = true;

  hasDebtPending: boolean = false;
  // Countdown data
  countdownInfo: CountdownInfo = {
    hours: 71,
    minutes: 10,
    seconds: 5,
    days: 4,
    isLastHours: true
  };

  // Timer interval
  private countdownInterval?: any;
  modalCalendar!: NgbModalRef;
  
  private unsubscribe$ = new Subject<void>();
  constructor(
    private datePipe: DatePipe,
    private homeService: HomeService,
    private authService: AuthService,
    private detalleService: DetalleService,
    private translate: TranslateService,
    private modalService: NgbModal,
    private dataLayerService: DataLayerService,
    public lastUpdateService: LastUpdateService,    
  ) { }

  ngOnInit(): void {
    this.homeService.dataHome$.pipe(takeUntil(this.unsubscribe$)).subscribe((data) => {
      this.hasDebtPending = data?.cards?.hasDebtPending ?? false;
    });

    this.homeService.currentCampaign$
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe(currentCampaign => {
        if (currentCampaign) {
          this.endCampaign = currentCampaign.endDateCampaign;
          this.calcularParametros();
          this.setupCountdownTimer();
        }
      });
  }

  ngOnDestroy(): void {
    this.clearCountdownTimer();
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  /**
   * Initialize component data and start loading
   */
  private initializeComponent(): void {
    if(this.endCampaign){
      this.calcularParametros();
      this.setupCountdownTimer();
    }
  }

  calcularParametros() {
    const fechaActual = new Date();
    //fechaActual.setDate(fechaActual.getDate() +4);// Test
    const fechaFinCampana = new Date(this.endCampaign ?? fechaActual);
    fechaFinCampana.setHours(23, 59, 59, 999);

    const diferenciaMs = fechaFinCampana.getTime() - fechaActual.getTime();
    const totalSegundos = Math.floor(diferenciaMs / 1000);
    const totalHoras = totalSegundos / (60 * 60);
    const dias = totalSegundos / (60 * 60 * 24);
    //const horas = Math.floor((totalSegundos % (60 * 60 * 24)) / (60 * 60));
    const minutos = Math.floor((totalSegundos % (60 * 60)) / 60);
    const segundos = totalSegundos % 60;

    if (this.alertaFinCampanaHoras > 0 && totalHoras <= this.alertaFinCampanaHoras && diferenciaMs > 0) {
      this.isWeekend = true;
      this.lasthours = true;
      this.countdownInfo.isLastHours = true;
      this.countdownInfo.hours = Math.floor(totalHoras);
      this.countdownInfo.minutes = minutos;
      this.countdownInfo.seconds = segundos;
    }
    else if (this.alertaFinCampanaDias > 0 && dias <= this.alertaFinCampanaDias && diferenciaMs > 0) {
      this.isWeekend = true;
      this.lasthours = false;
      this.countdownInfo.isLastHours = false;
      this.countdownInfo.days = Math.ceil(dias);
    }
    else {
      this.isWeekend = false;
      this.lasthours = false;
      this.countdownInfo.isLastHours = false;
    }
  }

  /**
   * Setup countdown timer for weekend mode
   */
  private setupCountdownTimer(): void {
    if (this.isWeekend && !this.countdownInterval) {
      this.countdownInterval = setInterval(() => {
        this.updateCountdown();
      }, 1000);
    }
  }

  /**
   * Update countdown values
   */
  private updateCountdown(): void {
    if (this.countdownInfo.isLastHours) {
      // Update hours countdown
      if (this.countdownInfo.seconds && this.countdownInfo.seconds > 0) {
        this.countdownInfo.seconds--;
      } else if (this.countdownInfo.minutes && this.countdownInfo.minutes > 0) {
        this.countdownInfo.minutes--;
        this.countdownInfo.seconds = 59;
      } else if (this.countdownInfo.hours && this.countdownInfo.hours > 0) {
        this.countdownInfo.hours--;
        this.countdownInfo.minutes = 59;
        this.countdownInfo.seconds = 59;
      } else {
        // Countdown finished
        this.clearCountdownTimer();
        this.isWeekend = false;
      }
    }
  }

  /**
   * Clear countdown timer
   */
  private clearCountdownTimer(): void {
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
      this.countdownInterval = undefined;
    }
  }

  /**
   * Check if countdown is in last hours mode
   */
  isLastHoursMode(): boolean {
    return this.lasthours && this.countdownInfo.isLastHours;
  }

  /**
   * Get countdown numbers for display
   */
  getCountdownNumbers(): { hours: number; minutes: number; seconds: number } | { days: number } {
    if (this.isLastHoursMode()) {
      return {
        hours: this.countdownInfo.hours || 0,
        minutes: this.countdownInfo.minutes || 0,
        seconds: this.countdownInfo.seconds || 0
      };
    } else {
      return {
        days: this.countdownInfo.days || 0
      };
    }
  }

  /**
   * Get formatted countdown number with leading zero
   */
  getFormattedCountdownNumber(value: number): string {
    return value.toString().padStart(2, '0');
  }

  async openCalendar() {

    this.dataLayerService.logEvent("event_click_calendario", "Calendario", "/inicio");

    this.translate.get(`header.titleCampaign`).subscribe(async (translation: string) => {
      const code = this.authService.getUserCode();

      this.modalCalendar = this.modalService.open(CalendarModalComponent, {
        centered: true,
        windowClass: 'modal-custom-360'
      });
      this.modalCalendar.componentInstance.config = {
        title: translation.replace('{{campaign}}', this.homeService?.currentcampaign?.campaign?.toString() ?? ""),
        startDate: this.datePipe.transform(this.homeService?.currentcampaign?.startDateCampaign, 'dd/MM/yyyy'), // formato dd/mm/yyyy
        endDate: this.datePipe.transform(this.homeService?.currentcampaign?.endDateCampaign, 'dd/MM/yyyy')
      };

      this.modalCalendar.componentInstance.data = {
        calendar: this.homeService?.currentcampaign?.calendar
      };

      await this.detalleService.getDebtsFromLocalStorageOrBackend(code);

      await this.homeService.updateDebtDueCalendar(this.detalleService.consultantDebts);

      this.modalCalendar.componentInstance.data = {
        calendar: [...(this.homeService?.currentcampaign?.calendar ?? [])]
      };
    });
  }

  stringToNumber(value: string): number {
    return parseInt(value);
  }

  formatCampaign(code: string): string {
    return code.replace(/([A-Za-z])0(?=\d)/, '$1');
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['completeIsHeader']?.currentValue) {
      this.initializeComponent();      
    }
  }
}