import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { ProfileBusStorage } from 'src/app/modules/layout/profile-bus-storage.service';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { dialogConfigmModel } from 'src/app/shared/components/dialog/model/dialog.model';
import { NavigationGuard } from 'src/app/shared/guards/NavigationGuard.guard';
import { LoadingService } from 'src/app/shared/services/loading.service';
import { ShowModalChangeRoute } from 'src/app/shared/services/show-modal';
import { StorageKeys } from 'src/app/shared/utils/Constantes';

import { ParametersService } from 'src/app/shared/services/parameters.service';
@Component({
    selector: 'perfil-edit-cellphone',
    templateUrl: './perfil-edit-cellphone.component.html',
    styleUrls: ['./perfil-edit-cellphone.component.scss'],
    standalone: false
})

export class PerfilEditCellphoneComponent implements OnInit {

  formData: FormGroup;
  IS_LOADER = false;
  IS_CHANGE_DATA = false;
  maxLength: number = 10;
  minLength: number = 8;
  COUNTRY_DATA = { value: "", text: "", iconText: "" }
  MOVIL_CURRENT = "";
  isDuplicateNumber:boolean = false;
  duplicateNumber:string = "";

  OPEN_MODAL = false;
  parameters = [];
  dialogConfirmModel: dialogConfigmModel = {
    title: "¿Deseas guardar los cambios?",
    gender: "",
    messages: "No has guardado los cambios que has realizado en tu perfil"
  };


  get movil() {
    return this.formData.get("movil");
  }

  private destroy$ = new Subject<void>();
    
  constructor(formBuilder: FormBuilder,
    private authService: AuthService,
    private profileBusStorageService: ProfileBusStorage,
    private navigationGuard: NavigationGuard,
    public router: Router,
    private showModalChangeRoute: ShowModalChangeRoute,
    private profileService: ProfileService,
    private parametersService: ParametersService,
    private loading:LoadingService
  ) {
    this.loading.setLoading(false,'empty');

    this.formData = formBuilder.group({
      movil: ['', [Validators.required, this._validateNumbers, this._getLengthValidators()]],
    });


    this.showModalChangeRoute.sharedVariable$.pipe(takeUntil(this.destroy$)).subscribe(({ HOME_APPLICATION_SECTION, IS_SHOW }) => {
      if (IS_SHOW) {
        if (this.formData.valid && this.IS_CHANGE_DATA) {
          this.OPEN_MODAL = true;
        }
      }
    })
  }

  async ngOnInit(): Promise<void> {

    await this._parametersAsync();
    this._dataInitialize();

    this.formData.valueChanges.subscribe(({ movil }) => {
      this.IS_CHANGE_DATA = this.formData.valid && movil != this.MOVIL_CURRENT;
      this.navigationGuard.setFormValid(this.formData.valid);
      this.navigationGuard.setIsDataChanged(this.IS_CHANGE_DATA);
    })

    const countryCode = this.authService.getCountryCode().toUpperCase();

    if(countryCode =="PE")
    {
      this.maxLength = 9;
    }else{
      this.maxLength = 10;
    }

  }

  ngItemOpen(event: any) {

  }

  ngChangeEventCountry(event: any) {

  }

  ngClosedModal({ isBackdoor }: any) {
    this.OPEN_MODAL = false;
    if (!isBackdoor) {
      this.navigationGuard.setFormValid(false);
      this.navigationGuard.setIsDataChanged(false);
      this.router.navigate(['/perfil']);
    }
  }

  ngConfirmModal() {
    if (this.formData.valid) {
      const MODEL = {
        mobilePhone: `${this.COUNTRY_DATA.text}${this.movil?.value}`
      }
      this.isDuplicateNumber = false;
      this.duplicateNumber = "";
      this.IS_LOADER=true;
      this.profileService.setUpdateCellPhone(MODEL).subscribe((response: any) => {
        this.IS_LOADER=false;
      
        if(response.body.data.ok){
          this.navigationGuard.setFormValid(false);
          this.navigationGuard.setIsDataChanged(false);
          this.router.navigate(['/perfil']);
        }
      },
      (error) => {
        this.IS_LOADER=false;
        if (error.status === 400) {
          console.log("Error 400 - Bad Request:", error.error);
          let mensaje = error.error.Errors[0].message;
          const regex = /^(.*?)\s*\(.*?'(.*?)'.*?\)$/;
          const match = mensaje.match(regex);
          if (match) {
            //const textoError = match[1];
            const parametro = match[2];
            if(parametro == "mobilePhone"){
              this.duplicateNumber = this.movil?.value;
              this.isDuplicateNumber = true;
            }
          } 
          else {
            console.log("No se encontró el formato esperado.", mensaje);
          }
        }
        else{          
          console.error(error.error);
        }
      },
      ()=>{
        this.IS_LOADER=false;      
      })
    }
  }

  ngBackProfile() {
    if (this.formData.valid && this.IS_CHANGE_DATA && !this.IS_LOADER) {
      this.OPEN_MODAL = true;
    } else {
      this.navigationGuard.setFormValid(false);
      this.navigationGuard.setIsDataChanged(false);
      this.router.navigate(['/perfil']);
    }
  }

  private _parametersAsync() {
    return new Promise((resolve, reject) => {
      if (this.parametersService.parameters.length > 0) {
        const FIND_MOBILE_PHONE = this.parametersService.parameters.find((x: any) => x.group == StorageKeys.PROFILE_MOBILE_PHONE && x.key == StorageKeys.PROFILE_MOBILE_PHONE_COUNTRY) as any;
        const COUNTRY_CODE_PHONE = FIND_MOBILE_PHONE.valueString.replace('+', '')
        const COUNTRY_CODE = this.authService.getCountryCode();
        this.COUNTRY_DATA = { value: COUNTRY_CODE_PHONE, text: COUNTRY_CODE_PHONE, iconText: COUNTRY_CODE };
        this.maxLength = this.COUNTRY_DATA.text === '502' ? 8 : 10;
        this.minLength = this.COUNTRY_DATA.text === '502' ? 8 : 10;
        resolve(true);
      }
    })
  }
  private _dataInitialize() {
    this.profileBusStorageService.obtenerDatosDesdeFrontendOrAPI();
    this.profileBusStorageService.datos$.pipe(takeUntil(this.destroy$)).subscribe((response) => {
      const body = response?.body;
      const { data } = body;

      this.dialogConfirmModel.gender = body?.data?.gender?.toLocaleLowerCase()
      this.movil?.setValue(data.mobilePhone.toString().replace(this.COUNTRY_DATA.text, ''))
      this.MOVIL_CURRENT = this.movil?.value;
    })
  }

  private _getLengthValidators() {
    return (control: AbstractControl) => {
      const value = (control.value || "").toString().trim();
      const countryCode = this.authService.getCountryCode().toUpperCase();

      if (this.COUNTRY_DATA.text === '502') {
        if (value.length < 8 || value.length > 9) {
          return { invalidLength: true };
        }
      } else {

        if(countryCode =="PE"){
          if (value.length !== 9) {
            return { invalidLengthPE: true };
          }
        }else{
          if (value.length !== 10) {
            return { invalidLength: true };
          }
        }

      }

      return null;
    };
  }

  private _validateNumbers(control: AbstractControl) {
    const value = (control.value || "").toString().trim();
    const regex = /^\d+$/;
    const isNotEmpty = value.length > 0;

    if (value == '' || isNotEmpty && !regex.test(value)) {
      return { validateNumbers: true };
    }
    return null;
  }

  validateKeyPress(event: KeyboardEvent): boolean {
    const charCode = event.charCode;
    return charCode >= 48 && charCode <= 57;
  }

  validatePaste(event: ClipboardEvent): boolean {
    const clipboardData = event.clipboardData;
    const pastedText = clipboardData?.getData('text') || '';
    if (/^\d+$/.test(pastedText)) {
        return true;
    }
    event.preventDefault();
    return false;
  }

  validateDrop(event: DragEvent): boolean {
    const data = event.dataTransfer?.getData('text') || '';
    if (/^\d+$/.test(data)) {
        return true;
    }
    event.preventDefault();
    return false;
  }

  onInputChange(){
    this.isDuplicateNumber = false;
    if(this.movil?.value == this.duplicateNumber && this.movil?.value != "")
      this.isDuplicateNumber = true;
  }
}
