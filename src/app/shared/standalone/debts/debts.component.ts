import { CommonModule } from '@angular/common';
import { Component, inject, input, output, HostListener, signal } from '@angular/core';
import { NotificationComponent } from '../notification/notification.component';
import { IconComponent } from '../icon/icon.component';
import { CommonUtils } from '../../utils/common-utils';
import { GoReportComponent } from '@components/go-report/go-report.component';
import { NgxTranslateModule } from 'src/app/modules/translate/translate.module';
import { ParametersKeys } from '../../utils/Constantes';

@Component({
  selector: 'ynb-debts',
  imports: [CommonModule, NotificationComponent, IconComponent, GoReportComponent, NgxTranslateModule],
  standalone: true,
  templateUrl: './debts.component.html',
  styleUrl: './debts.component.scss',
})
export class DebtsComponent {
  screenWidth: number;
  list = input<any[]>([]);
  code = input<string>('');
  dataDebts = input<any>([]);
  hideborder = input<boolean>(false);
  showReport = input<boolean>(false);
  utils = inject(CommonUtils);
  action = output<void>();

  originComponentDeuda = signal(ParametersKeys.CONF_COMPONENT_REPORT_APP_DEUDA_ACTUAL);

  constructor() {
    this.screenWidth = window.innerWidth;
  }
  transformSalesOrderCampaign(campaignValue: string): string {
    if (!campaignValue || campaignValue.length < 8) return '';
    const monthRaw = campaignValue.slice(4, 6); // '11'
    const weekRaw = campaignValue.slice(6, 8); // '04'
    const week = parseInt(weekRaw, 10).toString(); // '4'
    const month = parseInt(monthRaw, 10).toString(); // '4'
    return `C${month}-S${week}`; // 'C11S4'
  }

  setBgHead(debt: number) {
    switch (true) {
      case debt > 0 && debt <= 10:
        return '#FFE9C6';
      case debt <= 0:
        return '#FCE5E4';
      default:
        return '#ECF0ED';
    }
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }
}
