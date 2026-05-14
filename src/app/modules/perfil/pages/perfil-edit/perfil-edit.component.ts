import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import dayjs from 'dayjs';
import { combineLatest, startWith, Subscription } from 'rxjs';
import { AppConfig } from 'src/app/app.config';
import { ProfileBusStorage } from 'src/app/modules/layout/profile-bus-storage.service';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { dialogConfigmModel } from 'src/app/shared/components/dialog/model/dialog.model';
import { NavigationGuard } from 'src/app/shared/guards/NavigationGuard.guard';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { LoadingService } from 'src/app/shared/services/loading.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { ShowModalChangeRoute } from 'src/app/shared/services/show-modal';
import { StorageKeys } from 'src/app/shared/utils/Constantes';

@Component({
    selector: 'app-perfil-edit',
    templateUrl: './perfil-edit.component.html',
    styleUrls: ['./perfil-edit.component.scss'],
    standalone: false
})

export class PerfilEditComponent implements OnInit {
  namePreferredBefore = "";
  emailBefore = "";
  openModal = false;
  isChangeData_NamePreferred = false;
  isChangeData_Email = false;
  isLoader = false;
  detail: any;
  detailShort: any;
  profileData: any;
  dialogConfirmModel: dialogConfigmModel = {
    title: "¿Deseas guardar los cambios?",
    gender: "",
    messages: "No has guardado los cambios que has realizado en tu perfil"
  };
  isDuplicateEmail:boolean = false;
  duplicateEmail:string = "";

  public formData: FormGroup;
  private routerSubscription: Subscription | undefined;

  //private destroy$ = new Subject<void>();
  
  constructor(formBuilder: FormBuilder,
    public http: HttpClient,
    public appConfig: AppConfig,
    private profileService: ProfileService,
    private profileBusStorageService: ProfileBusStorage,
    public router: Router,
    private translate: TranslateService,
    private navigationGuard: NavigationGuard,
    private showModalChangeRoute: ShowModalChangeRoute,
     private dataLayerService: DataLayerService,
     private parametersService: ParametersService,
     private loading:LoadingService
  ) {
    this.loading.setLoading(false,'empty'); 
   // document.getElementById("layout_class")?.classList.add("header-perfil");

    this.formData = formBuilder.group({
      namePreferred: ['', [this._validateLetterNamePreferred]],
      name: [{ value: "", disabled: true }],
      lastName: [{ value: "", disabled: true }],
      dateBirth: [{ value: "", disabled: true }],
      gender: [{ value: "", disabled: true }],
      typeDocument: [{ value: "", disabled: true }],
      numberDocument: [{ value: "", disabled: true }],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(60),
              Validators.pattern(/^[a-zA-Z\d+]+[\w.-]*[\w-]+@([a-zA-Z\d]+[\w-]*[a-zA-Z\d]+){1}(\.[a-zA-Z\d]+[\w-]*[a-zA-Z\d]+){1,}$/)]],
    });
  }

  get namePreferred() { return this.formData.get("namePreferred") }
  get name() { return this.formData.get("name") }
  get lastName() { return this.formData.get("lastName") }
  get dateBirth() { return this.formData.get("dateBirth") }
  get gender() { return this.formData.get("gender") }
  get typeDocument() { return this.formData.get("typeDocument") }
  get numberDocument() { return this.formData.get("numberDocument") }
  get email() { return this.formData.get("email") }

  async ngOnInit(): Promise<void> {

    if(!this.routerSubscription){
      this.routerSubscription = this.router.events.subscribe((event: any) => {
        this.dataLayerService.logEventPage("content_view", this.router.url, "Perfil | Editar");
      });
      }

    await this._loadDataInitialize();

    combineLatest([
      this.namePreferred?.valueChanges.pipe(startWith(this.namePreferredBefore)) ?? [],
      this.email?.valueChanges.pipe(startWith(this.emailBefore)) ?? []
    ]).subscribe(([namePreferredValue, emailValue]) => {
      this.isChangeData_NamePreferred = namePreferredValue !== this.namePreferredBefore && namePreferredValue != "";
      this.isChangeData_Email = emailValue !== this.emailBefore && emailValue != "";

      this.navigationGuard.setFormValid((this.namePreferred?.valid ?? false) && (this.email?.valid ?? false));
      this.navigationGuard.setIsDataChanged(this.isChangeData_NamePreferred || this.isChangeData_Email);
    });

    this.showModalChangeRoute.sharedVariable$.subscribe(({ HOME_APPLICATION_SECTION, IS_SHOW }) => {
      if (IS_SHOW) {
        if (this.isChangeData_NamePreferred || this.isChangeData_Email) {
          this.openModal = true;
        }
      }
    })

  }
  onSubmit(): void {
    if (this.formData.valid) {

    }
  }

  ngConfirmModal() {
    this.isLoader=true;
    this.openModal = false;
    let emailModificado = "";
    let nickNameModificado = "";

    if (this.isChangeData_Email){
      this.isDuplicateEmail = false;
      this.duplicateEmail = "";
      emailModificado = this.email?.value;
    }

    if (this.isChangeData_NamePreferred){
      nickNameModificado = this.namePreferred?.value;
    }
    
    this.profileService.setUpdateConsultant({ nickName: nickNameModificado, email: emailModificado }).subscribe(
      (response: any) => {
        this.isLoader=false;
        if (response.body.data) {
          this.navigationGuard.setFormValid(false);
          this.navigationGuard.setIsDataChanged(false);      
          this.profileService.actualizarKnownAsLocalStorage(nickNameModificado);  
          this.router.navigate(['/perfil']);
        }
      },
      (error) => { 
        this.isLoader=false;
        if (error.status === 400) {
          console.log("Error 400 - Bad Request:", error.error);
          let mensaje = error.error.Errors[0].message;
          const regex = /^(.*?)\s*\(.*?'(.*?)'.*?\)$/;
          const match = mensaje.match(regex);
          if (match) {
            //const textoError = match[1];
            const parametro = match[2];
            if(parametro == "email"){
              this.duplicateEmail = this.email?.value;
              this.isDuplicateEmail = true;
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
        this.isLoader=false;   
      }
    );
  }



  ngClosedModal({ isBackdoor }: any) {
    this.openModal = false;
    if (!isBackdoor) {
      
      this.navigationGuard.setFormValid(false);
      this.navigationGuard.setIsDataChanged(false);
      this.router.navigate(['/perfil']);
    }
  }
  ngBackProfile() {
    if ((this.isChangeData_NamePreferred || this.isChangeData_Email) && !this.isLoader) {
      this.openModal = true;
    } else {
      this.navigationGuard.setFormValid(false);
      this.navigationGuard.setIsDataChanged(false);
      
      this.router.navigate(['/perfil']);
    }
  }

  onInputChangeEmail(){
    this.isDuplicateEmail = false;
    if(this.email?.value == this.duplicateEmail && this.email?.value != "")
      this.isDuplicateEmail = true;
  }

  async _loadDataInitialize() {
    this.profileBusStorageService.obtenerDatosDesdeFrontendOrAPI();
    this._getProfileBackend().subscribe(async ({ body }: any) => {
      this.profileData = body.data;
      let LAST_NAME = this.profileData?.firstSurname;
      if (this.profileData?.secondSurname) {
        LAST_NAME = `${LAST_NAME} ${this.profileData?.secondSurname}`;
      }
      this.translate.get(`profile.gender.${this.profileData?.gender}`).subscribe((translation: string) => {
        let gender = translation;

        this.dialogConfirmModel.gender = this.profileData?.gender.toLocaleLowerCase();
        this._setDataPerfil({
          knownAs: this.profileData?.knowAs,
          firstName: `${this.profileData?.firstName} ${this.profileData?.secondName}`,
          lastName: `${LAST_NAME}`,
          birthday: this.profileData?.birthdate,
          gender,
          documentType: this.profileData?.idTypeDescription,
          documentNumber: this.profileData?.idNumber,
          email: this.profileData?.email
        });
      });


    })
  }

  _setDataPerfil({ knownAs, firstName, lastName, birthday, gender, documentType, documentNumber, email }: any) {
    this.namePreferredBefore = knownAs;
    this.namePreferred?.setValue(knownAs);
    this.name?.setValue(firstName);
    this.lastName?.setValue(lastName);
    this.dateBirth?.setValue(this._getDMY(birthday))
    this.gender?.setValue(gender);
    this.typeDocument?.setValue(documentType);
    this.numberDocument?.setValue(documentNumber);
    this.emailBefore = email;
    this.email?.setValue(email);
  }


  _getProfileBackend() {
    return this.profileBusStorageService.datos$;
  }
  _getDMY(birthday: string) {
    dayjs.locale('es'); // Set locale to Spanish
    let dateBirthday = dayjs(birthday, 'YYYY-MM-DD');
    let monthName = dateBirthday.format('MMMM'); // Full month name
    let day = dateBirthday.format('D');
    let year = dateBirthday.format('YYYY');
    return birthday ? `${day} de ${monthName} ${year}` : "";
  }

  private _validateLetterNamePreferred(control: AbstractControl) {
    const value = control.value?.trim();
    const regex = /^([a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{0,16})$/;
    const IS_NOT_EMPTY = value != "" && value != null;
    if ((IS_NOT_EMPTY && !regex.test(value))) {
      return { lettersInvalidate: true };
    }
    return null;
  }

  get phoneNumber() {
  
    if (this.parametersService.parameters && this.parametersService.parameters.length && this.parametersService.parameters.filter((x: any) => x.group == StorageKeys.PROFILE_ADDRESS && x.key == StorageKeys.PROFILE_ADDRESS_PHONE_INFO).length > 0) {
      let parameter = this.parametersService.parameters.filter((x: any) => x.group == StorageKeys.PROFILE_ADDRESS && x.key == StorageKeys.PROFILE_ADDRESS_PHONE_INFO)
      return parameter[0].valueString
    }
    return ""
  }

  ngOnDestroy(): void {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }
}
