import { CommonModule } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ModalDreamParComponent } from 'src/app/modules/seguimiento/components/modal-dream-par/modal-dream-par.component';
import { SeguimientoService } from 'src/app/modules/seguimiento/services/seguimiento.service';
import { NgxTranslateModule } from 'src/app/modules/translate/translate.module';
import { DataLayerService } from '../../services/data-layer.service';
import { DetalleService } from '../../services/detalle.service';
import { AuthService } from 'src/app/modules/auth/auth.service';

@Component({
  selector: 'dreampar-mobile',
  imports: [CommonModule, NgxTranslateModule],
  templateUrl: './dreampar-mobile.component.html',
  styleUrl: './dreampar-mobile.component.scss',
  standalone: true
})
export class DreamparMobileComponent {
  private modalService = inject(NgbModal);
  datosPar = input<any>({});
  camp = input<string>('');
  sale = input<any>({});
  week = input<boolean>();
  loading = input<boolean>();

  datos = signal<any>({});

  seguimientoService = inject(SeguimientoService);
  dataLayerService = inject(DataLayerService);
  detalleService = inject(DetalleService);
  authService = inject(AuthService);

  calcSale = computed(() => {
    let goal = this.sale()?.growthGoal - this.sale()?.gv < 0;
    // let week = this.week() == META.SEMANA_3 || this.week() == META.SEMANA_4;

    return goal && this.week();
  });

  openModalDream() {
    this.dataLayerService.logEventModal(
      'event_click_suenho_par',
      '/mi-campanha-actual/',
      this.detalleService.detail.code,
      this.authService.getCountryCode(),
      this.detalleService.detail.directorTitle,
    ); 
    this.datos.set({
      ...{ datosPar: this.datosPar() },
      ...{ camp: this.camp() },
      ...{ ventagp: this.sale() },
      ...{ week: this.week() },
    });

    const modalRef = this.modalService.open(ModalDreamParComponent, {
      windowClass: 'modalnew-par',
      centered: true,
      backdrop: true,
    });
    modalRef.componentInstance.data = this.datos;
  }
}
