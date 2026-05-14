import { HttpClient } from '@angular/common/http';
import { AfterViewInit, Component, OnInit, QueryList, ViewChildren } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { AppConfig } from 'src/app/app.config';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { ProfileBusStorage } from 'src/app/modules/layout/profile-bus-storage.service';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { dialogConfigmModel } from 'src/app/shared/components/dialog/model/dialog.model';
import { SelectPlacev2Component } from 'src/app/shared/components/select-place-v2/select-place-v2.component';
import { NavigationGuard } from 'src/app/shared/guards/NavigationGuard.guard';
import { UbigeoMockDTO } from 'src/app/shared/models/ubigeo-mock-dto';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { LoadingService } from 'src/app/shared/services/loading.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { ShowModalChangeRoute } from 'src/app/shared/services/show-modal';
import { StorageKeys } from 'src/app/shared/utils/Constantes';


@Component({
    selector: 'perfil-edit-address',
    templateUrl: './perfil-edit-address.component.html',
    styleUrls: ['./perfil-edit-address.component.scss'],
    standalone: false
})

export class PerfilEditAddressComponent implements OnInit, AfterViewInit {

  @ViewChildren(SelectPlacev2Component) children!: QueryList<SelectPlacev2Component>;

  ITEM_OPEN_SELECT = "";

  //todo: datos obtenidos filtrados por el codigo postal 
  RESPONSE_DATA_ADDRESS_BEFORE = [] as UbigeoMockDTO[];
  RESPONSE_DATA_ADDRESS_USER = { zipCode: "", statusDirection: "", municipality: "", cologne: "", address: "", reference: "" };

  // Opciones que aparecerán en el dropdown
  STATUS_LIST: any;
  STATUS_LIST_MUNICIPALITY: any;
  STATUS_LIST_COLOGNE: any;

  IS_NOT_FOUND_ZIP_CODE = false;
  IS_CHANGE_DATA = false;

  OPEN_MODAL = false;
  IS_LOADER = false;

  dialogConfirmModel: dialogConfigmModel = {
    title: "¿Deseas guardar los cambios?",
    gender: "",
    messages: "No has guardado los cambios que has realizado en tu perfil"
  };


  COUNTRY_CODE = "";
  _DATA_BEFORE_JSON='';

  public formData: FormGroup;
  
private routerSubscription: Subscription | undefined;


  constructor(formBuilder: FormBuilder,
    public http: HttpClient,
    public appConfig: AppConfig,
    public router: Router,
    private authService: AuthService,
    private profileBusStorageService: ProfileBusStorage,
    private profileService: ProfileService,
    private navigationGuard: NavigationGuard,
    private showModalChangeRoute: ShowModalChangeRoute,
    private parametersService: ParametersService,
    private loading:LoadingService,
    private dataLayerService: DataLayerService
  ) {
    this.loading.setLoading(false,'empty');

    this.COUNTRY_CODE = this.authService.getCountryCode();
    //document.getElementById("layout_class")?.classList.add("header-perfil");
    this.formData = formBuilder.group({
      zidCode: [''],
      statusDirection: ['', Validators.required],
      municipality: ['', Validators.required],
      cologne: ["", Validators.required],
      address: ["", [Validators.required, Validators.minLength(10), Validators.maxLength(150)]],
      reference: ["", [Validators.required, Validators.minLength(10), Validators.maxLength(150)]]
    });
    
    if(this.COUNTRY_CODE == "MX"){
      this.formData.get("zidCode")?.addValidators([Validators.required, this._validateNumbers]);
      this.formData.get("zidCode")?.updateValueAndValidity();
    }

    this.showModalChangeRoute.sharedVariable$.subscribe(({ HOME_APPLICATION_SECTION, IS_SHOW }) => {      
      if (IS_SHOW) {
        if (this.formData.valid && this.IS_CHANGE_DATA) {
          this.OPEN_MODAL = true;
        }
      }
    })
  }

  get zidCode() { return this.formData.get("zidCode") }
  get statusDirection() { return this.formData.get("statusDirection") as FormControl }
  get municipality() { return this.formData.get("municipality") as FormControl }
  get cologne() { return this.formData.get("cologne") as FormControl }
  get address() { return this.formData.get("address") }
  get reference() { return this.formData.get("reference") }

  get phoneNumber() {

    if (this.parametersService.parameters && this.parametersService.parameters.length && this.parametersService.parameters.filter((x: any) => x.group == StorageKeys.PROFILE_ADDRESS && x.key == StorageKeys.PROFILE_ADDRESS_PHONE_INFO).length > 0) {
      let parameter = this.parametersService.parameters.filter((x: any) => x.group == StorageKeys.PROFILE_ADDRESS && x.key == StorageKeys.PROFILE_ADDRESS_PHONE_INFO)
      return parameter[0].valueString
    }
    return ""
  }
  async ngOnInit(): Promise<void> {

    if(!this.routerSubscription){
      this.routerSubscription = this.router.events.subscribe((event: any) => {
        this.dataLayerService.logEventPage("content_view", this.router.url, "Perfil | Editar Dirección");
      });
      }




  }
  ngAfterViewInit() {

    this._dataInitialize();
    this.formData.valueChanges.subscribe((paramData) => {
      const { address, cologne, municipality, reference, statusDirection, zidCode }=paramData;
      if(JSON.stringify(paramData)!=this._DATA_BEFORE_JSON){
        this.IS_CHANGE_DATA = address != this.RESPONSE_DATA_ADDRESS_USER.address
        || cologne != this.RESPONSE_DATA_ADDRESS_USER.zipCode
        || municipality != this.RESPONSE_DATA_ADDRESS_USER.cologne
        || reference != this.RESPONSE_DATA_ADDRESS_USER.municipality
        || statusDirection != this.RESPONSE_DATA_ADDRESS_USER.reference
        || zidCode != this.RESPONSE_DATA_ADDRESS_USER.statusDirection
      this.navigationGuard.setFormValid(this.formData.valid);
      this.navigationGuard.setIsDataChanged(this.IS_CHANGE_DATA);
      }      
    })
  }
  onSubmit(): void {
    if (this.formData.valid) {

    }
  }
  ngItemOpen($event: string) {

    this.children.forEach((child) => {
      child.isDropDownOpen = $event == child.id && child.isDropDownOpen;

    })

  }

  async ngChangeEventStatus(item: any): Promise<void> {
    this.municipality.setValue("");
    this.cologne.setValue("");
    this.municipality.markAsTouched();
    this.cologne.markAsTouched();

    this._getDocumentSelected('municipality').value = "";
    this._getDocumentSelected('cologne').value = "";


    this.STATUS_LIST_MUNICIPALITY = [];
    this.STATUS_LIST_COLOGNE = [];
    if (this.COUNTRY_CODE == "mx") {
      this._GET_FILL_MUCICIPALITY();
    } else {
      this.STATUS_LIST_MUNICIPALITY = await this._FILL_comboboxAsync(this.statusDirection.value, "");
    }

    if (this.STATUS_LIST_MUNICIPALITY.length == 1) {
      this.municipality.setValue(this.STATUS_LIST_MUNICIPALITY[0].value);
      this._getDocumentSelected('municipality').value = this.STATUS_LIST_MUNICIPALITY[0].text;
      this.ngChangeEventMunicipality(null);
    }

  }


  async ngChangeEventMunicipality(item: any): Promise<void> {
    this.cologne.setValue("");
    this.cologne.markAsTouched();
    this._getDocumentSelected('cologne').value = "";

    this.STATUS_LIST_COLOGNE = [];
    if (this.COUNTRY_CODE == "mx") {
      this._GET_FILL_COLOGNE();
    } else {
      this.STATUS_LIST_COLOGNE = await this._FILL_comboboxAsync(this.statusDirection.value, this.municipality.value);
    }
    if (this.STATUS_LIST_COLOGNE.length == 1) {
      this.cologne.setValue(this.STATUS_LIST_COLOGNE[0].value);
      this._getDocumentSelected('cologne').value = this.STATUS_LIST_COLOGNE[0].text;
    }

  }

  ngChangeEventCologne(item: any) {
  }

  ngChangeZipCode() {
    this.statusDirection.setValue("");
    this.municipality.setValue("");
    this.cologne.setValue("");
    this.statusDirection.reset();
    this.municipality.reset();
    this.cologne.reset();

    this.address?.setValue('');
    this.address?.reset();

    this.reference?.setValue('');
    this.reference?.reset();


    this.STATUS_LIST = [];
    this.STATUS_LIST_MUNICIPALITY = [];
    this.STATUS_LIST_COLOGNE = [];

    this.IS_NOT_FOUND_ZIP_CODE = false;
    this._getDocumentSelected('statusDirection').value = "";
    this._getDocumentSelected('municipality').value = "";
    this._getDocumentSelected('cologne').value = "";
    this._loadDataZipCodeMX(this.zidCode?.value, true);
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
        //consultantCode: this.authService.getUserCode(),
        postalCode: this.zidCode?.value,
        codeLevel1: this.statusDirection.value,
        level1: this._getDocumentSelected('statusDirection').value,
        codeLevel2: this.municipality.value,
        level2: this._getDocumentSelected('municipality').value,
        codeLevel3: this.cologne.value,
        level3: this._getDocumentSelected('cologne').value,
        line1: this.address?.value,
        line2: this.reference?.value
      }
      this.IS_LOADER=true;
      this.profileService.setUpdateAddress(MODEL).subscribe((response: any) => {
        this.IS_LOADER=false;
        if (response?.body.data) {          
          this.navigationGuard.setFormValid(false);
          this.navigationGuard.setIsDataChanged(false);
          this.router.navigate(['/perfil']);
        }
      },()=>{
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
  private _dataInitialize() {
    this.profileBusStorageService.obtenerDatosDesdeFrontendOrAPI();
    this.profileBusStorageService.datos$.subscribe((response) => {
      const body = response?.body;
      this.dialogConfirmModel.gender = body?.data.gender.toLocaleLowerCase()
      if (body && body.data?.address) {
        const ADDRESS = body.data?.address as any;
        this.RESPONSE_DATA_ADDRESS_USER = {
          zipCode: ADDRESS?.postalCode,
          statusDirection: ADDRESS.codeLevel1,
          municipality: ADDRESS.codeLevel2,
          cologne: ADDRESS.codeLevel3,
          address: ADDRESS.line1,
          reference: ADDRESS.line2
        }
        /*
        this.RESPONSE_DATA_ADDRESS_USER = {
          zipCode: ADDRESS?.postalCode,
          statusDirection: "07",
          municipality: "050",
          cologne: "9014",
          address: ADDRESS.line1,
          reference: ADDRESS.line2
        }
        */
        this._setData(this.RESPONSE_DATA_ADDRESS_USER);
        this._DATA_BEFORE_JSON=JSON.stringify(this.formData.value);
        if (this.COUNTRY_CODE == "mx") {
          this._loadDataZipCodeMX(ADDRESS.postalCode);
        } else {
          this._loadDataZipOtherCountrys();
        }
      }

    })
  }

  private async _loadDataZipOtherCountrys(): Promise<void> {

    this.address?.markAsTouched();
    this.reference?.markAsTouched();

    this.STATUS_LIST = await this._FILL_comboboxAsync("", "");
    let FIND_ITEM = this.STATUS_LIST.find((f: any) => f.value == this.statusDirection.value);
    if (FIND_ITEM) {
      this.statusDirection.setValue(FIND_ITEM.value);
      this._getDocumentSelected('statusDirection').value = FIND_ITEM.text;
    }
    this.STATUS_LIST_MUNICIPALITY = await this._FILL_comboboxAsync(this.statusDirection.value, "");
    FIND_ITEM = this.STATUS_LIST_MUNICIPALITY.find((f: any) => f.value == this.municipality.value);
    if (FIND_ITEM) {
      this.municipality.setValue(FIND_ITEM.value);
      this._getDocumentSelected('municipality').value = FIND_ITEM.text;
    }

    this.STATUS_LIST_COLOGNE = await this._FILL_comboboxAsync(this.statusDirection.value, this.municipality.value);
    FIND_ITEM = this.STATUS_LIST_COLOGNE.find((f: any) => f.value == this.cologne.value);
    if (FIND_ITEM) {
      this.cologne.setValue(FIND_ITEM.value);
      this._getDocumentSelected('cologne').value = FIND_ITEM.text;
    }

  }
  private _FILL_comboboxAsync(codigoNivel1: string, codigoNivel2: string) {
    var prop = new Promise((resolve) => {
      this.profileService.getProfileBackendPostalCode("", codigoNivel1, codigoNivel2).subscribe((response: any) => {
        const BODY_POSTAL = response?.data as any;
        const DATA_RESULT = BODY_POSTAL?.filter(
          (user: any, index: any, self: any) =>
            index === self.findIndex((u: any) => u.codigoNivel1 === user.codigoNivel1)
        ).map((r: any) => {
          return { value: r.codigoNivel1, text: r.descripcionNivel1 };
        });
        resolve(DATA_RESULT)
      })
    })
    return prop;
  }

  private _loadDataZipCodeMX(postalCode: string, isChangeEvent = false) {
    this.profileService.getProfileBackendPostalCode(postalCode, "", "").subscribe((responsePostal: any) => {
      const BODY_POSTAL = responsePostal?.data;
      this.RESPONSE_DATA_ADDRESS_BEFORE = BODY_POSTAL.map((item: any) => {
        return {
          zipCode: item.codigoPostal,
          codeNivel1: item.codigoNivel1,
          codeNivel2: item.codigoNivel2,
          codeNivel3: item.codigoNivel3,
          nivel1: item.descripcionNivel1,
          nivel2: item.descripcionNivel2,
          nivel3: item.descripcionNivel3
        } as UbigeoMockDTO;
      });
      this.address?.markAsTouched();
      this.reference?.markAsTouched();

      if (this.RESPONSE_DATA_ADDRESS_BEFORE.length > 0) {
        this._GET_FILL_STATUS();
        let FIND_ITEM = null;

        if (!isChangeEvent) {
          FIND_ITEM = this.STATUS_LIST.find((f: any) => f.value == this.statusDirection.value);
        } else {
          if (this.STATUS_LIST.length == 1) {
            FIND_ITEM = this.STATUS_LIST[0]
          }
        }

        if (FIND_ITEM) {
          this.statusDirection.setValue(FIND_ITEM.value);
          this._getDocumentSelected('statusDirection').value = FIND_ITEM.text;
        }

        this._GET_FILL_MUCICIPALITY();

        let FIND_ITEM_MUNI;

        if (!isChangeEvent) {
          FIND_ITEM_MUNI = this.STATUS_LIST_MUNICIPALITY.find((f: any) => f.value == this.municipality.value);
        } else {
          if (this.STATUS_LIST_MUNICIPALITY.length == 1) {
            FIND_ITEM_MUNI = this.STATUS_LIST_MUNICIPALITY[0]
          }
        }

        if (FIND_ITEM_MUNI) {
          this.municipality.setValue(FIND_ITEM_MUNI.value);
          this._getDocumentSelected('municipality').value = FIND_ITEM_MUNI.text;
        }

        this._GET_FILL_COLOGNE();

        let FIND_ITEM_COLOGNE;
         if (!isChangeEvent) {
          FIND_ITEM_COLOGNE  = this.STATUS_LIST_COLOGNE.find((f: any) => f.value == this.cologne.value);
        } else {
          if (this.STATUS_LIST_COLOGNE.length == 1) {
            FIND_ITEM_COLOGNE = this.STATUS_LIST_COLOGNE[0]
          }
        }
         if (FIND_ITEM_COLOGNE) {
          this.cologne.setValue(FIND_ITEM_COLOGNE.value);
          this._getDocumentSelected('cologne').value = FIND_ITEM_COLOGNE.text;
        }


      } else {
        this.IS_NOT_FOUND_ZIP_CODE = isChangeEvent;
      }

    })

  }

  private _validateNumbers(control: AbstractControl) {
    const value = control.value?.trim();
    const regex = /^([0-9]{0,5})$/;
    const IS_NOT_EMPTY = value != "" && value != null;
    if ((IS_NOT_EMPTY && !regex.test(value))) {
      return { validateNumbers: true };
    }
    return null;
  }

  private _setData({ zipCode, statusDirection, municipality, cologne, address, reference }: any) {
    this.zidCode?.setValue(zipCode);
    this.statusDirection?.setValue(statusDirection);
    this.municipality?.setValue(municipality);
    this.cologne?.setValue(cologne);
    this.address?.setValue(address);
    this.reference?.setValue(reference);
  }

  private _GET_FILL_STATUS() {
    this.STATUS_LIST = this.RESPONSE_DATA_ADDRESS_BEFORE?.filter(
      (user, index, self) =>
        index === self.findIndex((u) => u.codeNivel1 === user.codeNivel1)
    ).map(r => {
      return { value: r.codeNivel1, text: r.nivel1 };
    });
  }

  private _GET_FILL_MUCICIPALITY() {
    this.STATUS_LIST_MUNICIPALITY = this.RESPONSE_DATA_ADDRESS_BEFORE?.filter(f => f.codeNivel1 == this.statusDirection.value)?.filter(
      (user, index, self) =>
        index === self.findIndex((u) => u.codeNivel2 === user.codeNivel2)
    ).map(r => {
      return { value: r.codeNivel2, text: r.nivel2 };
    });

  }

  private _GET_FILL_COLOGNE() {
    this.STATUS_LIST_COLOGNE = this.RESPONSE_DATA_ADDRESS_BEFORE?.filter(f => f.codeNivel1 == this.statusDirection.value
      && f.codeNivel2 == this.municipality.value
    ).filter(
      (user, index, self) =>
        index === self.findIndex((u) => u.codeNivel3 === user.codeNivel3)
    ).map(r => {
      return { value: r.codeNivel3, text: r.nivel3 };
    });

  }

  private _getDocumentSelected(id: string) {
    return document.getElementById(`${id}_form`) as any;
  }

  ngOnDestroy(): void {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }
}
