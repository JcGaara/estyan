import { Component, computed, inject, input, OnInit, output } from '@angular/core';
import { NgxTranslateModule } from 'src/app/modules/translate/translate.module';
import { AvatarComponent } from 'src/app/shared/standalone/avatar/avatar.component';
import { ButtonRoundComponent } from 'src/app/shared/standalone/button-round/button-round.component';
import { DownloadLinkComponent } from 'src/app/shared/standalone/download-link/download-link.component';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { ModalDownloadStructureComponent } from '../modal-download-structure/modal-download-structure.component';
import { HomeService } from 'src/app/modules/home/home.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { TranslateService } from '@ngx-translate/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { PersonalDataComponent } from "src/app/shared/standalone/personal-data/personal-data.component";
import { CommonModule } from '@angular/common';
import { DetalleService } from 'src/app/shared/services/detalle.service';

@Component({
  selector: 'app-card-personal-data',
  imports: [NgxTranslateModule, AvatarComponent, ButtonRoundComponent, DownloadLinkComponent, PersonalDataComponent, CommonModule],
  templateUrl: './card-personal-data.component.html',
  styleUrl: './card-personal-data.component.scss',
})
export class CardPersonalDataComponent implements OnInit {
  private readonly dataLayerService = inject(DataLayerService);
  private readonly translate = inject(TranslateService);
  private readonly modalService = inject(NgbModal);
  private readonly authService = inject(AuthService);
  public readonly homeService = inject(HomeService);
  public readonly detalleService = inject(DetalleService);

  inDataDetail = input.required<any>();
  inDataDetailShort = input<any>();
  inIsIncorporable = input<boolean>(false);
  inCardName = input<string>("");
  inLastUpdate = input<string>("");
  inShowLastUpdate = input<boolean>(true);
  inContentPage = input<string>("");
  inContentPageName = input<string>("");
  onBack = output<void>();

  ngOnInit(): void {
    this.homeService.getHomeCampaign();
  }

  getCodeValue = computed(() => this.inDataDetailShort()?.code || "");
  getNameValue = computed(() => this.inDataDetailShort()?.name ? (this.inDataDetailShort().name as string).toLowerCase() : "");

  //#region BOTONES
  btnSendWhatsApp() {
    if (this.authService.isStaff()) return;

    this.dataLayerService.logEventCardWhts("event_click_whatsapp", "Contactar_Whatsapp", this.inDataDetailShort().mobile, this.inDataDetailShort().name, this.inContentPage(), this.getCodeValue());
    this.translate.get(StorageKeys.GP_RECOMENDANTE_WHATSAPP_TEXT_I18N_KEY, { name: this.inDataDetailShort().name }).subscribe((res: string) => {
      let url = StorageKeys.getWhatAppLink(this.inDataDetailShort().mobile, res);
      this.fnCreateLink(url);
    });
  }

  btnSendCall() {
    if (this.authService.isStaff()) return;

    this.dataLayerService.logEventCardWhts("event_click_call", "Contactar_Call", this.inDataDetailShort().mobile, this.inDataDetailShort().name, this.inContentPage(), this.getCodeValue());
    let url = "tel:" + this.inDataDetailShort().mobile;
    this.fnCreateLink(url);
  }

  btnModalDownload() {
    let modalDownload = this.modalService.open(ModalDownloadStructureComponent, { centered: true, windowClass: 'modalnew-400' });
    modalDownload.componentInstance.code = this.inDataDetailShort().codeIdentifier;
    modalDownload.componentInstance.codeValue = this.getCodeValue();
    modalDownload.componentInstance.name = this.getNameValue();
    modalDownload.componentInstance.dataLayerPage = this.inContentPageName();
    modalDownload.componentInstance.dataDetail = this.inDataDetailShort();
  }
  //#endregion

  //#region FUNCIONES
  fnCreateLink(url: string) {
    if (url) {
      let link = document.createElement('a');
      CommonUtils.handleClickRedirect(link, url);
      window.URL.revokeObjectURL(url);
      link.remove();
    }
  }
  //#region
}
