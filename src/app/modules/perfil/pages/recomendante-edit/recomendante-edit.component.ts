import { Component, TemplateRef } from '@angular/core';
import { LoadingService } from 'src/app/shared/services/loading.service';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NavigationGuard } from 'src/app/shared/guards/NavigationGuard.guard';
import { Router } from '@angular/router';
//import { ProfileService } from 'src/app/modules/layout/profile.service';
import { ProfileBusStorage } from 'src/app/modules/layout/profile-bus-storage.service';
import { ToastService } from 'src/app/modules/layout/components/toast/toast.service';
import { ProfileService } from 'src/app/modules/layout/profile.service';
@Component({
    selector: 'app-recomendante-edit',
    templateUrl: './recomendante-edit.component.html',
    styleUrls: ['./recomendante-edit.component.scss'],
    standalone: false
})
export class RecomendanteEditComponent {

  formData: FormGroup;
  IS_LOADER = false;
  IS_CHANGE_DATA = false;
  maxLength: number = 10;
  minLength: number = 8;
  COUNTRY_DATA = { value: "", text: "", iconText: "" }
  newCode_CURRENT = "";
  isDuplicateNumber:boolean = false;
  duplicateNumber:string = "";

  OPEN_MODAL = false;
  parameters = [];
  sponsorName:string = "";
  sponsorCode:string = "";
  model:any;
  isValidCode = false;
  isInvalidCode = false;
  isInvalidSponsor = false;
  isValidatingSponsor = false;
  newSponsorName: string = "";
  newSponsorCode: string = "";

  constructor(
     formBuilder: FormBuilder,
     private loading:LoadingService,
     private authService: AuthService,
     //private profileService: ProfileService,
     private navigationGuard: NavigationGuard,
     private router: Router,
     private profileBusStorageService: ProfileBusStorage,
     private toastService: ToastService,
     private profileService: ProfileService
  ) {
    this.loading.setLoading(false,'empty'); 

    this.formData = formBuilder.group({
      code:[{ value: "", disabled: true }],
      name: [{ value: "", disabled: true }],
      newCode: ['', [Validators.required]],
      newName: [{ value: "", disabled: true }],
    });

    this.formData.get('newCode')?.valueChanges.subscribe(value => {
      if (this.isValidCode || this.isInvalidCode || this.isInvalidSponsor) {
        this.clear(false);
      }
    });

    this._setInitialize();
  }

  get IS_STAFF() { return this.authService.isStaff(); }

  get newCode() {
    return this.formData.get("newCode");
  }
  
  ngClosedModal({ isBackdoor }: any) {
    this.OPEN_MODAL = false;
    if (!isBackdoor) {
      this.navigationGuard.setFormValid(false);
      this.navigationGuard.setIsDataChanged(false);
      this.router.navigate(['/perfil']);
    }
  }

  ngValidateChange(messageSaveCorrect: TemplateRef<any>, messageSaveIncorrect: TemplateRef<any>) {
    this.IS_LOADER = true;
    const newCode: string = this.formData.get("newCode")?.value;
    if((newCode ?? "").trim() == "") {
      this.isValidCode = false;
      this.isInvalidCode = true;      
      this.isInvalidSponsor = false;
      return;
    }

    if (!this.isValidCode) {
      this.newSponsorName = "";
      this.isValidatingSponsor = true;
      this.profileService.ValidateChangeSponsor(newCode).subscribe({
        next: (response: any) => {
          this.IS_LOADER = false;
          this.isValidatingSponsor = false;
          const data = response.data;
          if (data.isValid) {
            this.newSponsorName = data.sponsorName;
            this.newSponsorCode = newCode;
            this.isValidCode = true;
            this.isInvalidCode = false;
            this.isInvalidSponsor = false;
            this.formData.get('newName')?.setValue(this.newSponsorName);
          }
          else {
            this.isValidCode = false;
            this.isInvalidCode = true;
            if (data.messages.length > 0) {
              this.isInvalidCode = false;
              this.isInvalidSponsor = true;
              this.formData.get('newName')?.setValue(data.sponsorName);
              /*
              No descomentar, debido a requerimiento de Negocio para no mostrar modal y sólo mostrar mensaje genérico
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
                  '<li>'+ translations["profile.sponsor.validate.requirements.Consultant fail due to Inactive campaigns"] + '</li>'+
                  '<li>'+ translations["profile.sponsor.validate.requirements.Consultant have ethics sanction"] + '</li>'+
                  '<li>'+ translations["profile.sponsor.validate.requirements.Consultant fail due to Personal debt"] + '</li>'+
                  '<li>'+ translations["profile.sponsor.validate.requirements.Consultant fail due to Title"] + '</li>'+
                  '<li>'+ translations["profile.sponsor.validate.requirements.Sponsor have ethics sanction"] + '</li>'+
                  '<li>'+ translations["profile.sponsor.validate.requirements.Sponsor fail due to Personal debt"] + '</li>'+
                  '</ul>';

                  modalRef.componentInstance.titulo = titulo;
                  modalRef.componentInstance.descripcion = descripcion;
                  modalRef.componentInstance.detalle = detalle;             
                });
              }*/
            }
          }
        },
        error: (err) => {
          this.IS_LOADER = false;
           this.isValidatingSponsor = false;
          this.toastService.show(messageSaveIncorrect, {
            classname: 'toast-item-custom',
            delay: 15000
          });
        }
      });
    }
    else {
      this.profileService.SaveChangeSponsor(newCode).subscribe({
        next: (response: any) => {
          this.IS_LOADER = false;
          if(response.data){
            this.formData.get('code')?.setValue(this.newSponsorCode);
            this.formData.get('name')?.setValue(this.newSponsorName);   
            this.clear(); 
            this.toastService.show(messageSaveCorrect, {
              classname: 'toast-item-custom',
              delay: 5000
            });
          }
          else{
            this.toastService.show(messageSaveIncorrect, {
              classname: 'toast-item-custom',
              delay: 15000
            });
          }
        },
        error: (err) => {
          this.IS_LOADER = false;
          this.toastService.show(messageSaveIncorrect, {
            classname: 'toast-item-custom',
            delay: 15000
          });
        }
      });
    }
  }

  ngClear($event:Event){
    $event.preventDefault();
    this.clear();
  }

  clear(clearNewCode:boolean = true){
    this.isValidCode = false;
    this.isInvalidCode = false;
    this.isInvalidSponsor = false;
    this.newSponsorName = "";
    this.newSponsorCode = "";
    if(clearNewCode){
        this.formData.get('newCode')?.setValue("");
        this.formData.get('newName')?.setValue("");
    }
  }

  ngCloseMessage(){
      this.toastService.clear();
  }

  ngBackProfile() {
    if (this.formData.valid && this.IS_CHANGE_DATA && !this.IS_LOADER) {
      this.OPEN_MODAL = true;
    } else {
      this.navigationGuard.setFormValid(false);
      this.navigationGuard.setIsDataChanged(true);
      this.router.navigate(['/perfil']);
    }
  }  
  
  _setInitialize(){
    this.model=null;
    this.profileBusStorageService.obtenerDatosDesdeFrontendOrAPI();
    this.profileBusStorageService.datos$.subscribe((data: any) => {
      if (data && data.body) {
        const { body } = data;
        this.model = body.data;
        
        this.sponsorName = this.model.sponsor.firstName + " " + this.model.sponsor.secondName + " " +
                          this.model.sponsor.firstSurname + " " + this.model.sponsor.secondSurname;
        this.sponsorCode = this.model.sponsor.consultantCode;
        
        this.formData.get('code')?.setValue(this.sponsorCode);
        this.formData.get('name')?.setValue(this.sponsorName);
      }
    });
  }

}
