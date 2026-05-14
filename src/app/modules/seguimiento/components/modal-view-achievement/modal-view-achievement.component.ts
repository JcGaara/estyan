import { AfterViewInit, Component, computed, ElementRef, inject, Input, OnInit, signal, ViewChild } from '@angular/core';
import { NgbActiveModal, NgbPopoverModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxTranslateModule } from 'src/app/modules/translate/translate.module';
import { ButtonRoundComponent } from 'src/app/shared/standalone/button-round/button-round.component';
import { DeviceService, HtmlExportService, ToastUiService } from 'src/app/shared/services/iu';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { HomeService } from 'src/app/modules/home/home.service';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { IconComponent } from 'src/app/shared/standalone/icon/icon.component';
import { GoalReachedSaveRequest } from 'src/app/shared/models/define-goal-response';
import { DetalleService } from 'src/app/shared/services/detalle.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { ProjectionService } from 'src/app/shared/services/api';

@Component({
  selector: 'app-modal-view-achievement',
  imports: [NgxTranslateModule, ButtonRoundComponent, NgbPopoverModule, IconComponent],
  templateUrl: './modal-view-achievement.component.html',
  styleUrl: './modal-view-achievement.component.scss',
})
export class ModalViewAchievementComponent implements OnInit, AfterViewInit {
  private readonly deviceService = inject(DeviceService);
  private readonly profileService = inject(ProfileService);
  private readonly homeService = inject(HomeService);
  private readonly authService = inject(AuthService);
  private readonly htmlExportService = inject(HtmlExportService);
  private readonly toastUiService = inject(ToastUiService);
  private readonly detalleService = inject(DetalleService);
  private readonly projectionService = inject(ProjectionService);
  private readonly dataLayerService = inject(DataLayerService);

  public activeModal = inject(NgbActiveModal);

  @Input() isRegisterFirstView = false;
  @Input() inIdProjection = "";
  @Input() inUuidProjection = "";
  @Input() inNameFileGoal = "";
  @Input() dataCampaingKey = "";

  @ViewChild('printmodallogro', { static: false }) exportArea!: ElementRef<HTMLElement>;
  gender = '';
  name = '';
  camp = 0;
  year = 0;
  isStaff = false;
  isLoadDown = false;
  isLoadShare = false;
  isGenderWoman = false;
  disabledBtns = signal(false);
  linkShared = signal("");
  nameFileLocal = signal("");
  isRegisterView = signal(false);

  ngOnInit(): void {
    this.name = this.getName();
    this.gender = this.profileService.userDataStorage.gender;
    this.camp = this.homeService.currentcampaign?.campaign!;
    this.year = this.homeService.currentcampaign?.year!;
    this.isStaff = this.authService.isStaff();
    this.isGenderWoman = this.gender === 'Female';
    this.setLinkShared(this.inUuidProjection);
    this.nameFileLocal.set(`Logro20_${this.year}_C${this.camp}.jpg`);
  }

  canUseNativeShare = computed(() => this.deviceService.canUseNativeShare());

  ngAfterViewInit(): void {
    if (!this.isStaff && this.isRegisterFirstView && this.inIdProjection) {
      this.saveGoalReachedServ(this.inIdProjection);
    }
  }

  getName() {
    
    const storageData = this.profileService.userDataStorage || {};
    const name = this.profileService.userData.Name || storageData.knownAs;
    const givenName = this.profileService.userData.GivenName || storageData.givenName;
    
    return name ? name : (givenName ? givenName : "");
  }

  //#region SERVICIOS
  async saveGoalReachedServ(id: string) {
    this.disabledBtns.set(true);

    setTimeout(async () => {
      const auxFile = await this.htmlExportService.getJpgBlob(this.exportArea);
      const auxDataOut: GoalReachedSaveRequest = {
        id: id,
        countryCode: this.authService.getCountryCode().toUpperCase(),
        consultantCode: this.detalleService.detail.code,
        yearNumber: this.year,
        campaignNumber: this.camp ? this.camp.toString() : '',
        goalReached: true,
        imgGoalReached: auxFile,
      }
      this.projectionService.savegGoalReachedService(auxDataOut, this.nameFileLocal(), this.dataCampaingKey).subscribe({
        next: resp => {
          this.isRegisterView.set(true);
          this.disabledBtns.set(false);
          this.inNameFileGoal = resp.data.fileName;
          this.inUuidProjection = resp.data.goalReachedUUID;
          this.setLinkShared(this.inUuidProjection);
        }, error: () => {
          // this.disabledBtns.set(false);
        }
      });
    }, 1000);
  }

  get getStateRegisterViewUUID(): string {
    // ESTA FUNCION SE CONSUME EN EL COMPONENTE CONSULTORA_DETALLE, PARA ACTUALIZAR EL UUID EN LOCAL, EN EL CASO SE HAYA REALIZADO EL REGISTRO DE VIZUALIZACION (saveGoalReachedServ)
    return this.isRegisterView() ? this.inUuidProjection : "";
  }

  setLinkShared(id: string) {
    this.linkShared.set(this.projectionService.getUrlImageGoalReachedService(id, this.authService.getCountryCode().toUpperCase()));
  }

  donwloadGoalServ() {
    this.isLoadDown = true;
    this.projectionService.downloadGoalReachedService(this.inUuidProjection, this.authService.getCountryCode().toUpperCase()).subscribe({
      next: resp => {
        this.isLoadDown = false;
        this.htmlExportService.donwloadFile(resp, this.inNameFileGoal || this.nameFileLocal());
        this.showToastLogro();
      }, error: () => {
        this.downloadLocal();
      }
    })
  }

  async downloadLocal() {
    try {
      await this.htmlExportService.getJpgAndExport(this.exportArea, this.inNameFileGoal || this.nameFileLocal());
      this.showToastLogro();
    } finally {
      this.isLoadDown = false;
    }
  }
  //#endregion

  //#region BOTONES
  btnDownload() {
    this.dataLayerService.logEventModal(
      'event_click_metas_logro_descargar',
      '/mi-campanha-actual/proyeccion-de-campanha',
      this.detalleService.detail.code,
      this.authService.getCountryCode(),
      this.detalleService.detail.directorTitle,
    );
    if (this.isLoadDown) return;
    this.donwloadGoalServ();
  }

  async btnShared() {
    this.dataLayerService.logEventModal(
      'event_click_metas_logro_compartir',
      '/mi-campanha-actual/proyeccion-de-campanha',
      this.detalleService.detail.code,
      this.authService.getCountryCode(),
      this.detalleService.detail.directorTitle,
    );
    if (this.isLoadShare) return;
    try {
      this.isLoadShare = true;
      await this.htmlExportService.getJpgAndShared(this.exportArea, this.nameFileLocal());
      this.activeModal.dismiss();
    } finally {
      this.isLoadShare = false;
    }
  }

  btnCopyLink() {
    navigator.clipboard.writeText(this.linkShared()).then(() => {
      this.toastUiService.success("Enlace copiado");
    });
  }

  btnSharedDesktop(type: number) {
    const linkEncode = encodeURIComponent(this.linkShared());
    switch (type) {
      case 1:
        const urlWa = `https://web.whatsapp.com/send?text=${linkEncode}`;
        // const urlWeb = `https://wa.me/?text=${linkEncode}`;
        window.open(urlWa, '_blank');
        break;
      case 2:
        const urlMe = `https://www.facebook.com/dialog/send?link=${linkEncode}&app_id=TU_APP_ID&redirect_uri=${linkEncode}`;
        // const shared2 = `https://www.facebook.com/sharer/sharer.php?u=${linkEncode}`;
        window.open(urlMe, '_blank');
        break;
      case 3:
        const urlFa = `https://www.facebook.com/sharer/sharer.php?u=${linkEncode}`;
        window.open(urlFa, '_blank');
        break;
      default:
        break;
    }
  }
  //#endregion

  //#region FUNCIONES
  showToastLogro() {
    this.toastUiService.success("Se descargó con éxito");
    this.activeModal.dismiss();
  }
  //#endregion
}
