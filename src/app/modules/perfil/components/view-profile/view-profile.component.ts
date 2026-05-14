import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import dayjs from 'dayjs';
import { firstValueFrom } from 'rxjs/internal/firstValueFrom';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { ParametersKeys, StorageKeys } from 'src/app/shared/utils/Constantes';
import { ModalRecomendanteComponent } from '../modal-recomendante/modal-recomendante.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ParametersService } from 'src/app/shared/services/parameters.service';

@Component({
    selector: 'app-view-profile',
    templateUrl: './view-profile.component.html',
    styleUrls: ['./view-profile.component.scss'],
    standalone: false
})
export class ViewProfileComponent implements OnInit  {

  GENDER_FORMAT="";
  sponsorName:string = "";
  sponsorCode:string = "";
  sponsorMobile:string = "";
  changeSponsor:boolean = true;
  enableValidateConsultant:boolean = true;

  @Input() model:any;
  constructor(private authService:AuthService,private router:Router,
    private translate: TranslateService,
    private profileService: ProfileService,
    private modalService: NgbModal,
    private parametersService: ParametersService){
      
  }

  get IS_STAFF(){return this.authService.isStaff();}
  
  ngOnInit(): void {  
    if(this.model){
      this.translate.get(`profile.gender.${this.model?.gender}`).subscribe((translation: string) => {
      this.GENDER_FORMAT=translation;
      this.sponsorName = this.model.sponsor.firstName + " " + this.model.sponsor.secondName + " " +
                         this.model.sponsor.firstSurname + " " + this.model.sponsor.secondSurname;
      this.sponsorCode = this.model.sponsor.consultantCode;
      this.sponsorMobile = this.model.sponsor.mobilePhone;
     })
    }
    const parameters: any = this.parametersService.parameters || [];
    const paramEditarRecomendante = parameters.find((param: any) => param.group == StorageKeys.PARAMETER_GROUP_CONF_FEATURE && 
                                                                    param.key === ParametersKeys.CONF_FEATURE_EDITAR_RECOMENDANTE) || '';
    this.changeSponsor = paramEditarRecomendante?.valueBoolean ?? true;
  }

  get FIRST_NAME(){
    const firstName=   this.model?.firstName; 
    const secondName=this.model?.secondName??'';
    const format=`${firstName} ${secondName}`
    return format.trimEnd();
  }
  get LAST_NAME(){
    let LAST_NAME=this.model?.firstSurname;
    if(this.model?.secondSurname){
      LAST_NAME=`${LAST_NAME} ${this.model?.secondSurname}`;
    }
    return LAST_NAME; 
  }
  _getDMY(birthday: string) {
    let dateBirthday = dayjs(birthday, 'YYYY-MM-DD');
    let monthName = dateBirthday.locale('es').format('MMMM');
    let day = dateBirthday.format('D');
    let year = dateBirthday.format('YYYY');
    return birthday ? `${day} de ${monthName} ${year}` : "";
  }

  ngRedirectEdit(){
    this.router.navigate(['/perfil/editar'])
  }

  ngRedirectEditRecomendante(){
    if(!this.enableValidateConsultant){
      this.router.navigate(['/perfil/editar-recomendante']);
      return;
    }

      this.profileService.ValidateChangeSponsor("").subscribe({
        next: (response: any) => {
          //this.IS_LOADER = false;
          const data = response.data;
          if (data.isValid)   {            
            this.router.navigate(['/perfil/editar-recomendante']);
          }
          else {
            if (data.messages.length > 0) {
              if(data.messages.length == 1){
                this.translate.get(['profile.sponsor.validate.title.2',
                                    'profile.sponsor.validate.text.2',
                                    `profile.sponsor.validate.requirements.${data.messages[0]}`
                                    ]
                ).subscribe(translations => {
                  const modalRef = this.modalService.open(ModalRecomendanteComponent, { 
                    centered: true,
                    windowClass: 'modal-360'
                  });
                  const titulo = translations['profile.sponsor.validate.title.2'];
                  const descripcion = translations['profile.sponsor.validate.text.2'];
                  const detalle = '<br><strong>"' + translations[`profile.sponsor.validate.requirements.${data.messages[0]}`] + '"</strong>';

                  modalRef.componentInstance.titulo = titulo;
                  modalRef.componentInstance.descripcion = descripcion;
                  modalRef.componentInstance.detalle = detalle;
                  
                });
              }
              else{
                this.translate.get(['profile.sponsor.validate.title.1',
                                    'profile.sponsor.validate.text.1',
                                    "profile.sponsor.validate.requirements.Consultant have ethics sanction",
                                    "profile.sponsor.validate.requirements.Consultant fail due to Inactive campaigns",
                                    "profile.sponsor.validate.requirements.Consultant fail due to Personal debt",
                                    "profile.sponsor.validate.requirements.Consultant fail due to Title",
                                    "profile.sponsor.validate.requirements.Sponsor have ethics sanction",
                                    "profile.sponsor.validate.requirements.Sponsor fail due to Personal debt"
                                    ]
                ).subscribe(translations => {
                  const modalRef = this.modalService.open(ModalRecomendanteComponent, { 
                    centered: true,
                    windowClass: 'modal-360'
                  });
                  const titulo = translations['profile.sponsor.validate.title.1'];
                  const descripcion = translations['profile.sponsor.validate.text.1'];
                  const detalle = '<ul>'+
                  '<li class="s-16">'+ translations["profile.sponsor.validate.requirements.Consultant fail due to Inactive campaigns"] + '</li>'+
                  '<li class="s-16">'+ translations["profile.sponsor.validate.requirements.Consultant have ethics sanction"] + '</li>'+
                  '<li class="s-16">'+ translations["profile.sponsor.validate.requirements.Consultant fail due to Personal debt"] + '</li>'+
                  '<li class="s-16">'+ translations["profile.sponsor.validate.requirements.Consultant fail due to Title"] + '</li>'+
                  '<li class="s-16">'+ translations["profile.sponsor.validate.requirements.Sponsor have ethics sanction"] + '</li>'+
                  '<li class="s-16">'+ translations["profile.sponsor.validate.requirements.Sponsor fail due to Personal debt"] + '</li>'+
                  '</ul>';

                  modalRef.componentInstance.titulo = titulo;
                  modalRef.componentInstance.descripcion = descripcion;
                  modalRef.componentInstance.detalle = detalle;             
                });
              }
            }
          }
        },
        error: (err) => {
          //this.IS_LOADER = false;
          /*this.toastService.show(messageSaveIncorrect, {
            classname: 'toast-item-custom',
            delay: 15000
          });*/
        }
      });
  }

  sendEventContactarWhatsApp($event:Event){
    $event.preventDefault();
    if (!this.authService.isStaff()){
      this.getWhatsAppMessage();
    }
  }

  async getWhatsAppMessage() {
    if (this.authService.isStaff()){
      return;
    }

    let whatAppText=""
    let params = {
      name: this.sponsorName
    }
    let requestDataPost = this.translate.get('grupoPersonal.recomendante.whatsAppText', params);
    let post: any = await firstValueFrom(requestDataPost); 

    whatAppText+= post;

    let url = StorageKeys.getWhatAppLink(this.sponsorMobile, whatAppText);

    if(url){
      let link = document.createElement('a');
      CommonUtils.handleClickRedirect(link, url);
      window.URL.revokeObjectURL(url);
      link.remove();
    }
  }
}
