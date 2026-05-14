import { Component, computed, inject, Input } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxTranslateModule } from 'src/app/modules/translate/translate.module';
import { IAwardsDataExtra } from 'src/app/shared/models/api';
import { AwardsCampaingComponent } from '../awards-campaing/awards-campaing.component';
import { ScreenService } from 'src/app/shared/services/iu';

@Component({
  selector: 'app-modal-awards',
  imports: [NgxTranslateModule, AwardsCampaingComponent],
  templateUrl: './modal-awards.component.html',
  styleUrl: './modal-awards.component.scss',
})
export class ModalAwardsComponent {
  public readonly activeModal = inject(NgbActiveModal);
  public readonly screenService = inject(ScreenService);
  
  @Input() inAwardsSort: IAwardsDataExtra[] = [];
  @Input() inNameCampSelect: string = "";

  isPlural = computed(() => this.inAwardsSort.length > 1);
  isShowTotal = computed(() => this.screenService.isMobile() || this.isPlural());
  isShowDosPoints = computed(() => !this.screenService.isMobile() && this.isPlural());
  isShowTextTotal = computed(() => this.screenService.isMobile() || (!this.screenService.isMobile() && !this.isPlural()));
}
