import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { TranslateService } from '@ngx-translate/core';
import dayjs from 'dayjs';
import { AppConfig } from 'src/app/app.config';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { NgxTranslateModule } from 'src/app/modules/translate/translate.module';
import { IColorAvatar } from 'src/app/shared/models/ui';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { AvatarComponent } from 'src/app/shared/standalone/avatar/avatar.component';
import { ButtonRoundComponent } from 'src/app/shared/standalone/button-round/button-round.component';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { HttpUrls } from 'src/app/shared/utils/ConstantesHttp';

@Component({
  selector: 'app-modal-download-structure',
  imports: [NgxTranslateModule, AvatarComponent, ButtonRoundComponent],
  templateUrl: './modal-download-structure.component.html',
  styleUrl: './modal-download-structure.component.scss',
})
export class ModalDownloadStructureComponent implements OnInit{
  @Input() dataDetail = {} as any;
  @Input() code = "";
  @Input() codeValue = "";
  @Input() name = "";
  @Input() dataLayerPage = "";

  public activeModal = inject(NgbActiveModal);
  readonly dataLayerService = inject(DataLayerService);
  readonly appConfig = inject(AppConfig);
  readonly translate = inject(TranslateService);
  readonly personalGroupService = inject(GrupoPersonalService);

  donwnloading = signal(false);
  colorsAvatar: IColorAvatar = {} as IColorAvatar;

  ngOnInit(): void {
    this.colorsAvatar = CommonUtils.getColorsAvatar(this.dataDetail?.color);
  }

  downloadPDF() {
    let nameTmp = this.dataDetail.name;

    this.donwnloading.set(true);
    this.dataLayerService.logEventElementCardsDetalle("event_click_descargar_pdf", this.dataLayerPage, "Descargar estructura CNS", nameTmp, this.dataDetail.titleCode, this.code, this.dataDetail.pv, this.dataDetail.totalDebt);

    let url = this.appConfig.getConfig().api.ggpGw + HttpUrls.PERSONAL_GROUP_DGE;
    let params = {
      TextUpdateAt: "",
      TextActive: "",
      TextInactive: "",
      TextNewConsultant: "",
      TextDebtor: "",
      TextWithoutFirstOrder: "",
      TextMoreDescription: ""
    }
    this.translate.get('grupoPersonal.modalReadStructure').subscribe((res: any) => {
      let lastUpdateSTored = "";
      if (LocalStorageService.GetLocalStorage(StorageKeys.LAST_UPDATE_DATE) != '') {
        lastUpdateSTored = LocalStorageService.GetLocalStorage(StorageKeys.LAST_UPDATE_DATE) || "";
      }

      let momentLasUdapte = dayjs(lastUpdateSTored);

      this.translate.get('updateAt', { "lastUpdate": momentLasUdapte.format("DD/MM/YYYY"), "lastUpdateHours": momentLasUdapte.format("hh:mm A") }).subscribe((lastUpdate: string) => {

        params.TextUpdateAt = lastUpdate;
        params.TextActive = res.active;
        params.TextInactive = res.inactive;
        params.TextNewConsultant = res.newConsultant;
        params.TextDebtor = res.debtor;
        params.TextWithoutFirstOrder = res.withoutFirstOrder;
        params.TextMoreDescription = res.moreDescription;
        url += "?consultantCode=" + encodeURIComponent(this.code) + encodeURI("&TextUpdateAt=" + params.TextUpdateAt + "&TextActive=" + params.TextActive + "&TextInactive=" + params.TextInactive + "&TextNewConsultant=" + params.TextNewConsultant + "&TextDebtor=" + params.TextDebtor + "&TextWithoutFirstOrder=" + params.TextWithoutFirstOrder + "&TextMoreDescription=" + params.TextMoreDescription);
        // url += "?" + encodeURI("consultantCode=" + this.code + "&TextUpdateAt=" + params.TextUpdateAt + "&TextActive=" + params.TextActive + "&TextInactive=" + params.TextInactive + "&TextNewConsultant=" + params.TextNewConsultant + "&TextDebtor=" + params.TextDebtor + "&TextWithoutFirstOrder=" + params.TextWithoutFirstOrder + "&TextMoreDescription=" + params.TextMoreDescription);

        this.personalGroupService.donwloadPDF(url).subscribe({
          next: (response) => {

            let file: any = response.body;
            let fileAtr: any = response.headers.get("Content-Disposition");

            let arrFileAtr = fileAtr.split(";")
            let fileData = arrFileAtr[1];
            let fileName = fileData.split("=")[1];

            let blob = new Blob([file], { type: 'application/pdf' });
            let url = window.URL.createObjectURL(blob);

            var link = document.createElement('a');
            link.href = url;
            link.download = fileName;
            link.click();
            window.URL.revokeObjectURL(url);
            link.remove();
            this.donwnloading.set(false);
            this.activeModal.close();
          },
          error: (e) => {
            console.log(e);
          },
          complete: () => {
          }
        }
        );
      });
    });
  }
}
