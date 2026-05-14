import { HttpClient } from "@angular/common/http";
import { Injectable } from '@angular/core';
import { firstValueFrom, of, tap } from 'rxjs';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { HttpUrls } from 'src/app/shared/utils/ConstantesHttp';
import { countries } from 'src/app/shared/utils/countries-data';
import { AppConfig } from '../../app.config';
import { AuthService } from '../auth/auth.service';
import { ToastService } from './components/toast/toast.service';
import { CommonUtils } from 'src/app/shared/utils/common-utils';

interface iMenuItem {
  codigo: string
  isSatelite: boolean
  target: string
  orden: number
  level: number
  isCollapsed: boolean,
  parent: string
  sso: boolean
  children: Array<iMenuItem>
}

@Injectable({
  providedIn: 'root'
})

export class ProfileService {

  public get getCountCancel(){
    var currentCount=sessionStorage.getItem("count");
    return currentCount;
  } 
  public setCountCancel(){
    var currentCount=sessionStorage.getItem("count") || "0";
    currentCount=(parseInt(currentCount)+1).toString();
    sessionStorage.setItem("count",currentCount.toString());
  } 
  public setIsNotAccept(value: number){
    sessionStorage.setItem("isnot",value.toString());    
  }

  public getIsNotAccept(){
    return sessionStorage.getItem("isnot");
  }


  public userData: any = {
    Name: "",
    FullName: "",
    KnownAs: "",
    GivenName: "",
    MiddleName: "",
    FamilyName: "",
    SecondFamilyName: "",
    Role: "",
    TitleCode: "",
    Rank: 0,
    StatusRank: 0,
    StatusTitleCode: "",
    Gender: "",
    LinkProfile: "",
    MenuHeader: {
      showEditProfile: false,
      showPlaceOrder: false
    },
    preMenu: [],
    bottomMenu: [],
    Menu: [] as Array<iMenuItem>,
    MenuBottomList: [] as Array<iMenuItem>,
    hasDaughters: false,
    isEmployee: false,
    Periods: [],
    Color:""
  }


  constructor(private http: HttpClient,
    public appConfig: AppConfig,
    private toastService: ToastService,
    private authService: AuthService) {
  }


  get userDataStorage():any{
    const getValue = LocalStorageService.GetLocalStorage(StorageKeys.HOME_ME);
    if (getValue) {
      return JSON.parse(getValue);
    }else{
      return null;
    }
  }

  get periodsCampaigns(): string[] {    
    let PERIODS= LocalStorageService.GetLocalStorage(StorageKeys.GP_CURRENT_LIST_CAMPAIGNS);
    return PERIODS ? PERIODS.split(',') : [];
  }
  set periodsCampaigns(value:string[]) {    
    LocalStorageService.SetLocalStorage(StorageKeys.GP_CURRENT_LIST_CAMPAIGNS, value.join(","));
  }
  getProfileBackendPostalCode(zipCode: string, codeNivel1: string, codeNivel2: string) {
    let jsonData = LocalStorageService.GetLocalStorage(`${StorageKeys.NIVEL_UBIGEO}-${zipCode??""}-${codeNivel1??""}-${codeNivel2??""}`);

    if (jsonData) {
      var data = JSON.parse(jsonData);
      return of(data);
    }

    const URL_PARAMS = `?CodigoPostal=${zipCode}&Codigonivel1=${codeNivel1}&codigonivel2=${codeNivel2}`;
    return this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.UBIGEO_ADDRESS + URL_PARAMS).pipe(
      tap(data =>{
        LocalStorageService.SetLocalStorage(`${StorageKeys.NIVEL_UBIGEO}-${zipCode??""}-${codeNivel1??""}-${codeNivel2??""}`,JSON.stringify(data));
      })
    );
  }

  getProfileBackend() {
    return this.http.post(this.appConfig.getConfig().api.ggpGw + HttpUrls.PERFIL_ME, null, {
      observe: "response"
    })
  }

  
 getRequestShoppingCartBackend() {
  return this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.REQUEST_SHOPPING_CART, {
    observe: "response"
  })
}
 getRequestCreditBackend(consultantCode?: string | null) {

    let myuuid = CommonUtils.generateUuid();

  let url = this.appConfig.getConfig().api.ggpGw + HttpUrls.REQUEST_CREDIT+"?uuid="+myuuid;
  if(consultantCode){
    url += `&consultantCode=${encodeURIComponent(consultantCode)}`;
  }
    return this.http.get(url, {
      observe: "response"
    })
  }

  getProfileShowRequestCredit() {
    return this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.PERFIL_SHOW_REQUEST_CREDIT)
  }
  getProfileSectionDataBackend() {
    return this.http.post(this.appConfig.getConfig().api.ggpGw + HttpUrls.PROFILE_ME, null, {
      observe: "response"
    })
  }

  setUpdateAddress(model: any) {
    return this.http.post(this.appConfig.getConfig().api.ggpGw + HttpUrls.UPDATE_ADDRESS_PROFILE_ME,
      model, {
      observe: "response"
    })
  }
  setUpdateCellPhone(model: any) {
    return this.http.post(this.appConfig.getConfig().api.ggpGw + HttpUrls.UPDATE_CELLPHONE_PROFILE_ME,
      model, {
      observe: "response"
    })
  }
  setUpdateConsultant(updateConsultantRequest: any) {
    return this.http.post(this.appConfig.getConfig().api.ggpGw + HttpUrls.PROFILE_UPDATE_CONSULTANT, 
      updateConsultantRequest, {
      observe: "response"
    })
  }

  setUpdateOrderPass(value: boolean) {
    return this.http.post(this.appConfig.getConfig().api.ggpGw + HttpUrls.PROFILE_UPDATE_ORDER_PASS, {
      onBehalf: value
    }, {
      observe: "response"
    })
  }

  setDataProfileLocalStorage(data: any) {
    LocalStorageService.SetLocalStorage(StorageKeys.HOME_ME, JSON.stringify(data));
  }

  async getDataProfileBackend() {
    try {
      
      const response: any = await firstValueFrom(this.getProfileBackend());
      let { data } = response.body;
      this.asigUserData(data)
      this.setDataProfileLocalStorage(data);
      this.formatMenuData()
    } catch (e) {
      console.error(e);
      this.toastService.show("Ocurrió un error al obtener el perfil.", {
        classname: 'toast-item-error',
        delay: 5000
      });
    }
  }
  
  async getDataShoppingCartBackend(): Promise<string> {
    try {  
      const sizeShoppingCart = localStorage.getItem(StorageKeys.SIZE_SHOPPING_CART);
      if(sizeShoppingCart){
        return sizeShoppingCart || "0";
      }else{
        const response: any = await firstValueFrom(this.getRequestShoppingCartBackend());
        let { data } = response.body;       
        localStorage.setItem(StorageKeys.SIZE_SHOPPING_CART, data?.shoppingCartCount || "0");
        return data?.shoppingCartCount|| "0";
      }
    } catch (e) {
      console.error(e);
      this.toastService.show("Ocurrió un error al obtener el perfil.", {
        classname: 'toast-item-error',
        delay: 5000
      });
      return "0";
    }
  }


  async getDataProfileFromLocalStorageOrBackend() {

    let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.HOME_ME) || "{}";
    if (jsonData === "{}") {
      await this.getDataProfileBackend();
    } else {

      //this.userData = JSON.parse(jsonData);
      this.asigUserData(JSON.parse(jsonData))
      //this.announceProfile(JSON.parse(jsonData));
    }
    this.formatMenuData()
  }

  public asigUserData(data: any) {
    this.userData.Name = data.knownAs;
    this.userData.FullName = data.fullName;
    this.userData.KnownAs = data.knownAs;
    this.userData.GivenName = data.givenName;
    this.userData.MiddleName = data.middleName;
    this.userData.FamilyName = data.familyName;
    this.userData.SecondFamilyName = data.secondFamilyName;
    this.userData.Role = (data.rank >= 70 ? 'DIR ' : '') + data.titleCode;
    this.userData.TitleCode = data.titleCode.toLowerCase();
    this.userData.Rank =  data.rank;
    this.userData.StatusRank = data.statusRank;
    this.userData.StatusTitleCode = data.statusTitleCode.toLowerCase();
    this.userData.Gender = data.gender.toLowerCase();
    this.userData.hasDaughters = data.hasDaughters;
    this.userData.isEmployee = data.isEmployee;
    this.userData.Periods = data.periods ?? [];
    this.userData.Color = data.color;
    //this.userData.Periods=["C06_2025_4","C05_2025_4","C04_2025_4"];
    if(this.userData.Periods.length == 0){
      let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.GP_CURRENT_CAMPAIGN) || "{}";
      if (jsonData != '{}') {
        const currentcampaign = JSON.parse(jsonData);
        this.userData.Periods.push(`${currentcampaign?.code}_${currentcampaign?.weekCampaignNumber}`);
      }
    }
    
    if (data.menuHeader) {
      this.userData.MenuHeader = data.menuHeader;
    }

    if (data.menu) {
      this.userData.preMenu = data.menu.filter((x: any) => x.align == 'top');
      this.userData.bottomMenu = data.menu.filter((x: any) => x.align == 'bottom');
    }


    console.log("this.userData", this.userData);

    this.getLinkProfile();
    LocalStorageService.SetLocalStorage(StorageKeys.USER_TITLE_CODE, this.userData.TitleCode);
    LocalStorageService.SetLocalStorage(StorageKeys.GP_CURRENT_LIST_CAMPAIGNS, this.userData.Periods.join(','));
    
  }

  async actualizarKnownAsLocalStorage(NewKnownAs: string) {

    let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.HOME_ME) || "{}";
    if (jsonData != "{}") {

      let jsonDataTmp = JSON.parse(jsonData);

      jsonDataTmp.knownAs = NewKnownAs;

      this.asigUserData(jsonDataTmp);
      this.setDataProfileLocalStorage(jsonDataTmp);
    }
  }

  private getLinkProfile() {

    if (this.userData.TitleCode != '') {
      const varLinkProfile = "../../../../../assets/v2/images/avatars/avatar-{{userTitleCode}}-{{userGender}}.svg?v=2.0".replace('{{userTitleCode}}', this.userData.TitleCode.trim()).replace('{{userGender}}', this.userData.Gender.trim());

      this.http.get(varLinkProfile, { responseType: 'text' }).subscribe({
        next: (response: any) => {

          this.userData.LinkProfile = varLinkProfile;
        },
        error: (e: any) => {

          this.getLinkProfileDefault();

        },
      })
    } else {
      this.getLinkProfileDefault();
    }
  }

  private getLinkProfileDefault() {
    if (this.userData.Gender == "female") {
      this.userData.LinkProfile = "../../../../../assets/v2/images/avatars/avatar-sen-female.svg?v=2.0";
    } else {
      this.userData.LinkProfile = "../../../../../assets/v2/images/avatars/avatar-sen-male.svg?v=2.0";
    }
  }

  private formatMenuData() {

    let auxMenu: any[] = [];
    let auxMenuBottomList: any[] = [];
    this.userData.bottomMenu.forEach((parentelement: any) => {
      let menuItem: iMenuItem = {
        codigo: parentelement.codigo,
        isSatelite: parentelement.isSatelite,
        target: parentelement.target,
        orden: parentelement.orden,
        level: parentelement.level,
        isCollapsed: parentelement.isCollapsed,
        parent: parentelement.parent,
        sso: parentelement.sso,
        children: []
      }
         auxMenuBottomList.push(menuItem);
      
    });
    this.userData.MenuBottomList=auxMenuBottomList

    let ParentsMenuItem = this.userData.preMenu.filter((element: any) => {
      return element.parent == ""
    })

    let ChildsMenuItem = this.userData.preMenu.filter((element: any) => {
      return element.parent != ""
    })

    ParentsMenuItem.forEach((parentelement: any, index: any) => {

      let menuItem: iMenuItem = {
        codigo: parentelement.codigo,
        isSatelite: parentelement.isSatelite,
        target: parentelement.target,
        orden: parentelement.orden,
        level: parentelement.level,
        isCollapsed: parentelement.isCollapsed,
        parent: parentelement.parent,
        sso: parentelement.sso,
        children: []
      }

      let menuItemChilds: iMenuItem

      ChildsMenuItem.forEach((childElement: any, index: any) => {
        if (childElement.parent == parentelement.codigo) {
          menuItemChilds = {
            codigo: childElement.codigo,
            isSatelite: childElement.isSatelite,
            target: childElement.target,
            orden: childElement.orden,
            level: childElement.level,
            isCollapsed: childElement.isCollapsed,
            parent: childElement.parent,
            sso: childElement.sso,
            children: []
          }
          menuItem.children.push(menuItemChilds)
        }
      })
      auxMenu.push(menuItem)

      //this.userData.Menu.push(menuItem)
    })

    this.userData.Menu = auxMenu;


  }

  public async generateTokenSateliteByCode(codigo: string, urlParam?: string | null, consultantCode?: string | null) {
    let menu: any[] = this.appConfig.getConfig().menu;
    /*check if codigo exists in menu */
    let url: any;
    if (menu.find(x => x.code == codigo) != null) {
      url = urlParam == null ? menu.find(x => x.code == codigo).url : urlParam;
    }

    let response: any = await this.authService.generateTokenSatelite(codigo, consultantCode)
    if (url !== undefined && url.length > 0) {
      url = url.replace('{token}', response.data.token)
        .replace('{countryCode}', this.authService.getCountryCode().toUpperCase())
        .replace('{pais}', this.getCountryNameByCode(this.authService.getCountryCode().toLowerCase()))
      return url;
    } else {
      if (response.data.url != null) {
        return response.data.url;
      }
    }
  }

  getCountryNameByCode(countrycode: string) {
    return countries.find(z => z.code == countrycode)?.name;
  }
  
  ValidateChangeSponsor(sponsor: string) {
    const params= (sponsor && sponsor.trim() !== "") ? "?newSponsor=" + sponsor : "";

    return this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.VALIDATE_CHANGE_SPONSOR + params);
  }
  
  SaveChangeSponsor(sponsor: string) {
    const params = {
      newSponsor: sponsor
    }
    return this.http.post(this.appConfig.getConfig().api.ggpGw + HttpUrls.CHANGE_SPONSOR, params);
  }
}
