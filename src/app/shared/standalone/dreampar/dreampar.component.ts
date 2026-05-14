import { CommonModule } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap';
import { NotificationComponent } from '../notification/notification.component';
import { ButtonRoundComponent } from '../button-round/button-round.component';
import { ISeguimiento } from '../../models/seguimiento';
import { CommonUtils } from '../../utils/common-utils';
import { NgxTranslateModule } from 'src/app/modules/translate/translate.module';
import { SeguimientoService } from 'src/app/modules/seguimiento/services/seguimiento.service';
import { ProfileService } from 'src/app/modules/layout/profile.service';

@Component({
  selector: 'dreampar',
  imports: [CommonModule, NgbAccordionModule, NotificationComponent, ButtonRoundComponent, NgxTranslateModule,],
  templateUrl: './dreampar.component.html',
  styleUrl: './dreampar.component.scss',
  standalone: true
})
export class DreamparComponent {
  public readonly utils = inject(CommonUtils);
  public readonly seguimientoService = inject(SeguimientoService);
  private readonly profileService = inject(ProfileService);

  data = input<ISeguimiento>({} as ISeguimiento);
  camp = input<string>('');
  sale = input<any>({});
  week = input<boolean>();
  loading = input<boolean>();

  isExpanded = true;

  calcSale = computed(() => {
    let goal = this.sale()?.growthGoal - this.sale()?.gv < 0;
    return goal && this.week();
  });

  toggleAccordion() {
    this.isExpanded = !this.isExpanded;
  }

  async btnAction() {
    let urlResponse = await this.profileService.generateTokenSateliteByCode('APPL', undefined,);
    window.open(urlResponse);
  }

}
