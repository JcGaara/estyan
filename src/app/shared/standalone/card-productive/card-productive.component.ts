import { Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { IconComponent } from '../icon/icon.component';
import { BadgeComponent } from '../badge/badge.component';
import { NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { TriggerResponsiveDirective } from '../../directives';
import { forkJoin } from 'rxjs';
import { SkeletonCampaingComponent } from '../skeleton-campaing/skeleton-campaing.component';
import { DtoConsultProductive } from '../../models/api';
import { NgxTranslateModule } from 'src/app/modules/translate/translate.module';
import { ICampaingKey } from '../../models/ui';
import { ConsultProductiveService } from '../../services/api';

@Component({
  selector: 'ynb-card-productive',
  imports: [IconComponent, BadgeComponent, NgbTooltipModule, TriggerResponsiveDirective, SkeletonCampaingComponent, NgxTranslateModule],
  templateUrl: './card-productive.component.html',
  styleUrl: './card-productive.component.scss',
  standalone: true
})
export class CardProductiveComponent implements OnInit {
  private readonly consultProductiveService = inject(ConsultProductiveService);

  inCode = input<string>("");
  inCampaings = input<ICampaingKey[]>([]);
  inSelectedCamp = input<ICampaingKey>({} as ICampaingKey);
  loadingData = signal(false);
  listData = signal<DtoConsultProductive[]>([]);

  ngOnInit(): void {
    this.getDataServ();
  }

  completeGoal = computed(() => this.dataShow().qtyActivePrevious && this.dataShow().qtyActiveCurrent >= this.dataShow().qtyActivePrevious);
  showMessage = computed(() => this.inSelectedCamp().flagCampaign === 'current' && !this.completeGoal());
  dataShow = computed(() => this.listData().find(x => x.auxCodeCamp === this.inSelectedCamp()?.key) || {} as DtoConsultProductive);

  getDataServ() {
    this.loadingData.set(true);
    const auxRequests = this.inCampaings().map((x) => this.consultProductiveService.getDataProductivesCacheServ(this.inCode(), x?.key));
    forkJoin(auxRequests).subscribe({
      next: resp => {
        this.listData.set(resp);
        this.loadingData.set(false);
      },
      error: () => {
        this.loadingData.set(false);
      }
    });
  }
}
