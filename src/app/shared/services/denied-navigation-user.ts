import { Injectable } from '@angular/core';
import { RoleNavigationConfig } from '../models/role-navigation-config';
import { BehaviorSubject } from 'rxjs';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { StorageKeys } from '../utils/Constantes';
import { LocalStorageService } from './local-storage.service';
import { CONSTANT_NAVIGATION, CONSTANT_PATHS_APP_INTERNA } from '../utils/constant-navigation';
import { AuthService } from 'src/app/modules/auth/auth.service';

//Servicio para manejar las rutas denegadas por rol
@Injectable({
  providedIn: 'root'
})
export class DeniedNavigationUserService {

  // Configuración de rutas denegadas por rol
  private roleNavigationConfig = new BehaviorSubject<RoleNavigationConfig>({
    "cns": {
      paths: [],
      isDaughter: false,
      description: "Consultora - Acceso limitado"
    },
    "director": {
      paths: [],
      isDaughter: false,
      description: "Director - Acceso restringido"
    }
  });

  // Observable para suscribirse a los cambios de la configuración de rutas denegadas
  roleNavigationConfig$ = this.roleNavigationConfig.asObservable();

  // Todas las rutas disponibles en la aplicación
  private readonly ALL_APPLICATION_ROUTES = {
    // Rutas del layout (autenticadas)
    "inicio": [
      CONSTANT_NAVIGATION.INICIO.HOME,
      CONSTANT_NAVIGATION.INICIO.REACTIVAR,
      CONSTANT_NAVIGATION.INICIO.DEUDAS,
      CONSTANT_NAVIGATION.INICIO.RETENER,
      CONSTANT_NAVIGATION.INICIO.ACTIVAS,
      CONSTANT_NAVIGATION.INICIO.DEUDA_VENCIDA,
      CONSTANT_NAVIGATION.INICIO.SIN_PRIMER_PEDIDO,
      CONSTANT_NAVIGATION.INICIO.FENIX,
      CONSTANT_NAVIGATION.INICIO.INCORPORABLE,
      CONSTANT_NAVIGATION.INICIO.INICIO_GANADOR,
      CONSTANT_NAVIGATION.INICIO.MEJORA_TU_IM,
      CONSTANT_NAVIGATION.INICIO.FENIX_DETALLE,
      CONSTANT_NAVIGATION.INICIO.INCORPORABLE_DETALLE,
      CONSTANT_NAVIGATION.INICIO.CARDNAME_DETALLE,
      CONSTANT_NAVIGATION.INICIO.GANADOR_INFORMATIVO
    ],
    "mi-campanha-actual": [
      CONSTANT_NAVIGATION.CAMPANHA.HOME,
      CONSTANT_NAVIGATION.CAMPANHA.INCORPORA_Y_GANA,
      CONSTANT_NAVIGATION.CAMPANHA.BOLETIN,
      CONSTANT_NAVIGATION.CAMPANHA.MEDIOS_PAGO
    ],
    "grupo-personal": [
      CONSTANT_NAVIGATION.GRUPO.HOME,
      CONSTANT_NAVIGATION.GRUPO.DETALLE,
      CONSTANT_NAVIGATION.GRUPO.LEYENDA
    ],
    "perfil": [
      CONSTANT_NAVIGATION.PERFIL.HOME,
      CONSTANT_NAVIGATION.PERFIL.EDITAR,
      CONSTANT_NAVIGATION.PERFIL.EDITAR_DIRECCION,
      CONSTANT_NAVIGATION.PERFIL.EDITAR_CELULAR,
    
    ],
    "consultoras": [
      CONSTANT_NAVIGATION.CONSULTORAS.HOME,
      CONSTANT_NAVIGATION.CONSULTORAS.DETALLE,
      CONSTANT_NAVIGATION.CONSULTORAS.DETALLE_FROM,
      CONSTANT_NAVIGATION.CONSULTORAS.DETALLE_CARDNAME,
      CONSTANT_NAVIGATION.CONSULTORAS.CALCULO_IM
    ],
    "mis-pedidos": [
      CONSTANT_NAVIGATION.PEDIDOS.HOME,
      CONSTANT_NAVIGATION.PEDIDOS.REPORTE
    ]
  };


  // Constructor
  constructor(
    private profileService: ProfileService,
    private authService: AuthService
  ) {
    if (LocalStorageService.GetLocalStorage(StorageKeys.ROLE_NAVIGATION_CONFIG)) {
      this.roleNavigationConfig.next(JSON.parse(LocalStorageService.GetLocalStorage(StorageKeys.ROLE_NAVIGATION_CONFIG)));
    }

  }

  // Obtener el rol del usuario
  get role() {
    return this.profileService.userDataStorage.rank > 70 ? "director" : "cns";
  }

  get rank() {
    return this.profileService?.userDataStorage?.rank;
  }

  isInitialized() {
    return LocalStorageService.GetLocalStorage(StorageKeys.ROLE_NAVIGATION_CONFIG) !== null;
  }

  skipValidatePath(path: string) {
    const paths = Object.keys(this.ALL_APPLICATION_ROUTES); 
    const existsPath = paths.some(p => {
      const entityPaths = this.ALL_APPLICATION_ROUTES[p as keyof typeof this.ALL_APPLICATION_ROUTES];
      return  entityPaths.some(ep => {
        const targetPath = `${p}${ep?`/${ep}`:''}`;
        return this.matchDynamicRoute(`${targetPath}`, path).matched

      });
    } );
    return !existsPath;
  }

  // Establecer la configuración de rutas denegadas
  loadRoleNavigationConfig() {
    const role = this.rank;
    const paths: any[] = [];

    //Menu : recibir menu de opciones del backend
    const MENU_OPTIONS = this.profileService?.userDataStorage?.menu;

    //Menu compare: comparar menu con el menu de la constante
    MENU_OPTIONS?.forEach((option: any) => {
      const path = CONSTANT_PATHS_APP_INTERNA[option.codigo as keyof typeof CONSTANT_PATHS_APP_INTERNA];
      if(path){
        this.assignPathsToRole(path, '',paths);
      }

      if(option.codigo == "INYG"){
        this.assignPathsToRole(`${CONSTANT_PATHS_APP_INTERNA.SEGU}/${CONSTANT_NAVIGATION.CAMPANHA.INCORPORA_Y_GANA}`, '',paths);
        this.assignPathsToRole(`${CONSTANT_PATHS_APP_INTERNA.SEGU}/${CONSTANT_NAVIGATION.CAMPANHA.BOLETIN}`, '',paths);
        this.assignPathsToRole(`${CONSTANT_PATHS_APP_INTERNA.SEGU}/${CONSTANT_NAVIGATION.CAMPANHA.MEDIOS_PAGO}`, '',paths);         
      }

      if(option.codigo == "GPER"){
        this.assignPathsToRole(`${CONSTANT_PATHS_APP_INTERNA.GPER}/${CONSTANT_NAVIGATION.GRUPO.HOME}`, '',paths);
        //this.assignPathsToRole(`${CONSTANT_PATHS_APP_INTERNA.GPER}/${CONSTANT_NAVIGATION.GRUPO.DETALLE}`, '',paths);
        this.assignPathsToRole(`${CONSTANT_PATHS_APP_INTERNA.GPER}/${CONSTANT_NAVIGATION.GRUPO.LEYENDA}`, '',paths);         
      }

      if(option.codigo == "MPED"){
        if(this.authService.isAndinoCountry()){
          this.assignPathsToRole(`${CONSTANT_PATHS_APP_INTERNA.MPED}/${CONSTANT_NAVIGATION.PEDIDOS.REPORTE}`, '',paths);
        }
      }
    });
    
    const config: RoleNavigationConfig = {
      [role]: {
        paths,
        isDaughter: false,
        description: ""
      }
    }

    if(this.rank >= 40){
      this.assignPathsToRole(`${CONSTANT_PATHS_APP_INTERNA.HOME}/${CONSTANT_NAVIGATION.INICIO.HOME}`, '',paths);
      this.assignPathsToRole(`${CONSTANT_PATHS_APP_INTERNA.HOME}/${CONSTANT_NAVIGATION.INICIO.DEUDAS}`, '',paths);
      this.assignPathsToRole(`${CONSTANT_PATHS_APP_INTERNA.HOME}/${CONSTANT_NAVIGATION.INICIO.REACTIVAR}`, '',paths);
      this.assignPathsToRole(`${CONSTANT_PATHS_APP_INTERNA.HOME}/${CONSTANT_NAVIGATION.INICIO.RETENER}`, '',paths);
      this.assignPathsToRole(`${CONSTANT_PATHS_APP_INTERNA.HOME}/${CONSTANT_NAVIGATION.INICIO.ACTIVAS}`, '',paths);
      this.assignPathsToRole(`${CONSTANT_PATHS_APP_INTERNA.HOME}/${CONSTANT_NAVIGATION.INICIO.DEUDA_VENCIDA}`, '',paths);
      this.assignPathsToRole(`${CONSTANT_PATHS_APP_INTERNA.HOME}/${CONSTANT_NAVIGATION.INICIO.SIN_PRIMER_PEDIDO}`, '',paths);      
      this.assignPathsToRole(`${CONSTANT_PATHS_APP_INTERNA.HOME}/${CONSTANT_NAVIGATION.INICIO.INICIO_GANADOR}`, '',paths);
    }
    
    if(this.rank >= 70){
      if(this.authService.getCountryCode().toUpperCase() == "EC"){
        this.assignPathsToRole(`${CONSTANT_PATHS_APP_INTERNA.HOME}/${CONSTANT_NAVIGATION.INICIO.FENIX}`, '',paths);
        this.assignPathsToRole(`${CONSTANT_PATHS_APP_INTERNA.HOME}/${CONSTANT_NAVIGATION.INICIO.FENIX_DETALLE}`, '',paths);
      }
      else{
        this.assignPathsToRole(`${CONSTANT_PATHS_APP_INTERNA.HOME}/${CONSTANT_NAVIGATION.INICIO.INCORPORABLE}`, '',paths);
        this.assignPathsToRole(`${CONSTANT_PATHS_APP_INTERNA.HOME}/${CONSTANT_NAVIGATION.INICIO.INCORPORABLE_DETALLE}`, '',paths);        
      }
    }

    if(!this.authService.isAndinoCountry()){
      this.assignPathsToRole(`perfil`, CONSTANT_NAVIGATION.PERFIL.HOME,paths);
      this.assignPathsToRole(`perfil`, CONSTANT_NAVIGATION.PERFIL.EDITAR,paths);
      this.assignPathsToRole(`perfil`, CONSTANT_NAVIGATION.PERFIL.EDITAR_DIRECCION,paths);
      this.assignPathsToRole(`perfil`, CONSTANT_NAVIGATION.PERFIL.EDITAR_CELULAR,paths);
      this.assignPathsToRole(`perfil`, CONSTANT_NAVIGATION.PERFIL.EDITAR_RECOMENDANTE,paths);
    }


    this.assignPathsToRole(`${CONSTANT_PATHS_APP_INTERNA.HOME}/${CONSTANT_NAVIGATION.INICIO.FENIX}`, '',paths);
    this.assignPathsToRole(`${CONSTANT_PATHS_APP_INTERNA.HOME}/${CONSTANT_NAVIGATION.INICIO.GANADOR_INFORMATIVO}`, '',paths);
  
    console.log(':::::::::::::::::::::::::::::::::::::::::::::');
    console.log(config);
    LocalStorageService.SetLocalStorage(StorageKeys.ROLE_NAVIGATION_CONFIG, JSON.stringify(config));
    this.roleNavigationConfig.next(config);

  }

  updateRoleNavigationConfig(pathParent: string, path: string) {
    const config = this.roleNavigationConfig.value;
    const role = this.rank;
    const paths = config[role].paths;    
    this.assignPathsToRole(pathParent, path, paths);
    LocalStorageService.SetLocalStorage(StorageKeys.ROLE_NAVIGATION_CONFIG, JSON.stringify(config));
    this.roleNavigationConfig.next(config);
  }

  // Verificar si una ruta puede ser accedida por el usuario
  isAllowedNavigation(path: string) {
    // Obtener la configuración de rutas denegadas
    const config = this.roleNavigationConfig.value;
    const role = this.rank;
    const paths = config[role]?.paths;

    if (!paths) {
      window.location.href = '/#/selector-paises';
      return false;
    }

    // Verificar si la ruta existe puede acceder al usuario
    return paths.some(p => {
      return this.matchDynamicRoute(p, path).matched
    });
  }

  // Verificar si una ruta dinámica coincide con una ruta estática
  private matchDynamicRoute(
    pattern: string,
    url: string
  ): { matched: true, params: Record<string, string> } | { matched: false } {
    const paramNames: string[] = [];

    pattern = `/${pattern}`;
    const regexPattern = '^' + pattern
      .split('/')
      .map(segment => {
        if (segment.startsWith(':')) {
          paramNames.push(segment.slice(1));
          return '([^\\/]+)';
        }
        return segment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // escape regex chars
      })
      .join('\\/') + '$';

    const regex = new RegExp(regexPattern);
    const match = url.match(regex);

    if (!match) return { matched: false };

    const params: Record<string, string> = {};
    paramNames.forEach((name, i) => {
      params[name] = match[i + 1]; // first group is at index 1
    });

    return { matched: true, params };
  }


  //asignar array paths a un rol
  assignPathsToRole(parentPath: string, path: string, paths: string[]) {
    const pathTarget = path?`/${path}`:''        
    paths.push(`${parentPath}${pathTarget}`);
  }
}
