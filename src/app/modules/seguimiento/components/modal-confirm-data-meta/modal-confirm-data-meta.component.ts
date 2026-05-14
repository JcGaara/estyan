import { Component, inject, signal } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { NgxTranslateModule } from 'src/app/modules/translate/translate.module';
import { GoalResponse, GoalSaveRequest } from 'src/app/shared/models/define-goal-response';
import { ProjectionService } from 'src/app/shared/services/api';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { DetalleService } from 'src/app/shared/services/detalle.service';
import { ToastUiService } from 'src/app/shared/services/iu';
import { ButtonRoundComponent } from 'src/app/shared/standalone/button-round/button-round.component';

@Component({
  selector: 'app-modal-confirm-data-meta',
  imports: [NgxTranslateModule, ButtonRoundComponent],
  templateUrl: './modal-confirm-data-meta.component.html',
  styleUrl: './modal-confirm-data-meta.component.scss',
})
export class ModalConfirmDataMetaComponent {
  public activeModal = inject(NgbActiveModal);
  private readonly projectionService = inject(ProjectionService);
  private readonly detalleService = inject(DetalleService);
  private readonly toastUiService = inject(ToastUiService);
  private readonly dataLayerService = inject(DataLayerService);
  private readonly authService = inject(AuthService);

  dataGoalRequest: GoalSaveRequest = {} as GoalSaveRequest;
  dataGoalResponse: GoalResponse = {} as GoalResponse;
  dataCampaingKey: string = "";
  loadingSave = signal(false);

  btnSave() {
    this.dataLayerService.logEventModal(
      'event_click_metas_guardar', '/mi-campanha-actual/proyeccion-de-campanha-edit', this.detalleService.detail.code, this.authService.getCountryCode(), this.detalleService.detail.directorTitle,
    );
    this.loadingSave.set(true);
    this.projectionService.saveGoalService(this.dataGoalRequest, this.detalleService.detail.code, this.dataCampaingKey).subscribe({
      next: (resp) => {
        this.loadingSave.set(false);
        this.toastUiService.success('¡Meta guardada con éxito!');
        this.activeModal.close({ ...this.dataGoalResponse, id: this.dataGoalResponse.id || resp.data?.toString(), projectionUpdateDate: new Date() });
      },
      complete: () => this.loadingSave.set(false),
      error: () => this.loadingSave.set(false),
    });
  }
}
