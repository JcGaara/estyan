import { environments } from "src/environments/environment";

export enum HOME_APPLICATION_SCROLL {
    DEFAULT = "",
    BANNER = "BANNER",
    AWARDS = "AWARDS",
    CAMPAIGN = "CAMPAIGN",
    REMINDERS = "REMINDERS"
}

export enum BANNER_TYPES {
    DEFAULT = "",
    BANNER = "BANNER",
    WINNINGSTART = "WINNINGSTART"
}

export enum CardTypes {
    DEBTORSTOIMPROVEIM = "e0b92e5e-0b7e-47f8-aaa2-5b7e88f35a6a",
    DEBTORS = "c2f73c0f-d63d-43f9-9d4e-bb7d0b456def",
    PHOENIX = "00d73a43-6e3b-4042-8a3c-7f3f87eabe4c",
    REACTIVE = "a6c80c2a-39f6-4691-ae4f-cc67f5d2f3d0",
    WINNINGSTART = "f1a65b4c-bb2a-4a0c-b9d8-89d2f6d372d3",
    FIRSTORDER = "d3c90a26-7e8a-4f9d-9f8f-3a3f41c2e573",
    ACTIVE = "e4d42c2c-7a75-45b5-a1fa-2b45e7d12b84",
    RETAIN = "f5e67c3b-8b2e-4c2f-8a53-2a2d4b8b1b90",
    REMINDERS = "d9f12e8e-8c4d-4a9c-8e4c-e372c9c3d7b9",
    DEBTORS_DUE = "11f89f9a-62a0-4a7b-a345-e12b3e9d7c1d",
    DEBTORS_EXPIRED = "22f80c1c-742f-4e82-9d68-7a3f1c8c57c9",
}
export enum ApplicationCodes {
    Inicio = "HOME",
    Seguimiento = "SEGU",
    GrupoPersonal = "GPER",
    MiCatalogoDigital = "CATD",
    Pedidos = "PEDI",
    PedidosUser = "PEDIUSER",
    ReporetePedidos = "MPED",
    CrediYanbal = "CREDY",
    Herramientas = "HERR",
    NuevoDam = "NDAM",
    DashboardDirectoras = "DDIR",
    MisCursos = "CURS",
    AppCuadrante = "ACRD",
    AppParPlus = "APPL",
    Contactanos = "CONT",
    AppActualizarDatos = "AACT",
    IncorporaConYanbal = "INCY",
    NuevoIncorporaConYanbal = "NNIC",
    PortaldeNegocio = "PNEG",
    PortaldeNegocioEditProfile = "PNEGEDIT",
    MiTiendaVirtual = "APWS",
    IncorporaYGana = "INYG",
    MiNegocio = "NEGO_N1",
    MisPedidos = "PEDI_N1",
    Aprendizaje = "APYA_N1",
    PortaldeNegocioDetallePedidos = "PNEGDET",
    EligeCrecer = "ELCR",
    PagoSeguro = "PSE",
    SolcitarCredito = "SOLCRED",
    RptDeudas = "RPT_DEUDAS",
    PagoEfectivoPDF = "CONF_CAMPAIGN_CURRENT_PAY_URL",
    MaterialesGanaMas = "MAT_GANA",
    MaterialesVerTodo = "MAT_TODO",
    Constancia = "CONS",
    ContadorPedidos = "CONTPEDI",
    ReporteContacto = "REPCON",
    ReporetePedidoIndividual = "MPEDI",
    CertificadoRetenciones = "CERET"
}

export enum CodesDescriptions {

    HOME = "Inicio",
    SEGU = "Mi Campaña",
    NEGO_N1 = "Mi Negocio",
    GPER = "Mi Grupo Personal",
    CATD = "Mi Catálogo Digital",
    PEDI_N1 = "Mis Pedidos",
    PEDI = "Realizar Pedidos",
    MPED = "Mis Pedidos",
    CREDY = "CrediYanbal",
    HERR = "Mis Herramientas",
    DDIR = "Reportes",
    CURS = "Mis Cursos",
    ACRD = "Cuadrante A",
    APPL = "PAR+",
    CONT = "Contáctanos",
    AACT = "Actualizar Datos",
    INCY = "Incorporación",
    INYG = "Incorpora y Gana",
    PNEG = "Portal de Negocio",
    APYA_N1 = "Aprendizaje",
    APWS = "Mi Tienda Virtual"


}




export enum BannerTypes {
    BANNER_KEY_INCORPORA_Y_GANA = 'INCORPORA_Y_GANA',
    BANNER_KEY_INICIO_GANANDOR = 'INICIO_GANANDOR',
    BANNER_KEY_CRECE_CON_YANBAL = 'CRECE_CON_YANBAL',
    BANNER_KEY_ELIGE_CRECER = 'ELIGE_CRECER',
}

export enum LoginErrorTypes {
    CODE_OK = '001',
    CODE_UNAUTHORIZED_WHITELIST = '003',
    CODE_OK_WHITELIST = '004',
    CODE_UNAUTHORIZED_BLOQUED = "005",
    CODE_UNAUTHORIZED_UNACTIVE = "006",
    CODE_UNAUTHORIZED_ISNOTDIRECTOR = "007",
    CODE_UNAUTHORIZED_ISNOTSTAFF = "008",
    CODE_UNAUTHORIZED_DIRECTORNOTACCEPT_TC = "009",
    CODE_UNAUTHORIZED_CHANGE_PASSWORD = "010",
    CODE_UNAUTHORIZED_PENALIZED = "011",
    CODE_UNAUTHORIZED_UNASSIGNED_COUNTRY = '014',
    CODE_NOTFOUND = "998",
    CODE_ERROR = "999",
    CODE_OK_TOKEN_SEGURIDAD = "0000",
    CODE_LOGIN_DISABLED = "012",
    CODE_RESTRICTED_BY_SANCTION = "013",
    CODE_URL_MAINTENANCE = "016",
    CODE_TOKEN_APP_FAILED = "017",
    CODE_COUNTRY_ERROR_ISNOTEC = "018"
}

export enum COMPONENTS_MAYA_MICAMPANIA {
    APP_META = "APP-META",
    APP_PREMIOS_DEL_GANAMAS = "APP-PG",
    APP_GANANCIA = "APP-G",
    APP_VENTA_GRUPO_PERSONAL = "APP-VGP",
    APP_ACTIVAS_GRUPO_PERSONAL = "APP-AGP",
    APP_INDICE_MOROSIDAD = "APP-IM",
    APP_DEUDA_ACTUAL = "APP-DA",
    APP_CREDITO = "APP-CC",
    APP_QUADRANT = "APP-Q",
    APP_SEGUIMIENTO_GENERAL = "APP-SG",
    APP_CAMPANIA_INACTIVAS = "APP-CI",
    APP_PRODUCTIVAS = "APP-PRO",
}

export class StorageKeys {
    public static readonly USER_NAME = "USER-NAME";
    public static readonly LOGOUT_STATUS = "isLoggedOut";
    public static readonly USER_NAME_STAFF = "USER-NAME-STAFF";
    public static readonly USER_TYPE_NORMAL = 3;
    public static readonly USER_TYPE_STAFF = 1;
    public static readonly USER_TYPE = "USER-TYPE";
    public static readonly SESSION_STATUS = "SESSION_STATUS";
    public static readonly SESSION_STATUS_OK = "SESSION_STATUS_OK";
    public static readonly SESSION_STATUS_PENDING = "SESSION_STATUS_PENDING";
    public static readonly TOKEN = "token";
    public static readonly B2CTOKEN_CODE = "TCC-B81E-V30BN-C0D3";
    public static readonly B2CTOKEN = "TCC-B81E-V30BN";
    public static readonly ADTOKEN = "AZURE-AD-TOKEN";
    public static readonly ROLE_NAVIGATION_CONFIG = "ROLE_NAVIGATION_CONFIG";

    public static readonly TIME_EXPIRE = "timeExpire";
    public static readonly TOKEN_STAFF = "token-staff";
    public static readonly TIME_EXPIRE_STAFF = "timeExpireStaff";
    public static readonly COUNTRY_CODE = "countryCode";
    public static readonly COUNTRY_CODE_STAFF = "countryCodeStaff";
    public static readonly COUNTRY_CODE_ASSIST = "countryCodeAssistant";
    public static readonly LOGIN_TYPE = "LOGIN_TYPE";
    public static readonly LOGIN_TYPE_GGP = "LOGIN_TYPE_GGP";
    public static readonly LOGIN_TYPE_B2C = "LOGIN_TYPE_B2C";
    public static readonly LOGIN_TYPE_STAFF_ENTRA_ID = "LOGIN_TYPE_STAFF_ENTRA_ID";

    public static readonly HOME_ME = "E7E1CC53-48B5-4F9B-9555-BE2231EE91FA";
    public static readonly HOME_DATA = "AE673BCF-A91E-430B-8724-CAB30ADA3E36";
    public static readonly ONBOARDING_DATA = "AE673BCF-A91E-430B-8724-CAB30ADA3E37";
    public static readonly PREMIO_GANAMAS_DATA = "CC673BCF-A81E-430B-8724-AAB3KADA3E36";
    public static readonly CAMPAIGN_MATERIALS_DATA = "CD673BCC-B81E-V30B-9724-AAB3KADA3E36";
    public static readonly PROFILE_ME_KEY = "d1b6a4e1-2b8e-42b5-94eb-8b74b5c65756";
    public static readonly GP_LIST = "gp-list";
    public static readonly REPORTE_PEDIDOS = "AE67FBFF-A91F-430B-8724-FAB31ADA3E36";
    public static readonly SEGUIMIENTO_DATA = "EE673BCF-A91E-430B-8724-CAB305DA3E35";
    public static readonly GP_INCORPORA_Y_GANA_PARTICIPANTS_LIST = "EE673BCF-A91E-430B-8724-CAB305DA3E36";
    public static readonly IP = "4A7FADB9-5534-4A8D-B298-B3A810F50C26";
    public static readonly USER_CODE = "userCode";
    public static readonly USER_CODE_STAFF = "USER-CODE-STAFF";
    public static readonly USER_ADDRESS_STAFF = "USER-ADDRESS-STAFF";

    public static readonly USER_TITLE_CODE = "userTitleCode";
    public static readonly LAST_UPDATE_DATE = "gpLastUpdate";
    public static readonly LAST_UPDATE_DATE_INIT = "gpLastUpdateInit";
    public static readonly GP_PARAMETERS = "gp-parameters";
    public static readonly GP_CURRENT_LIST_CAMPAIGNS = "gp-current-list-campaigns";
    public static readonly GP_CURRENT_LIST_CAMPAIGNS_SHORT = "gp-current-list-campaigns-short";
    public static readonly GP_CURRENT_CAMPAIGN = "gp-current-campaign";
    public static readonly GP_NEXT_CAMPAIGN = "gp-next-campaign";
    public static readonly GP_MODAL_INTRODUCCION = "2BB77FE9-7833-4B57-A13D-11BDB867DAC4";
    public static readonly GP_MODAL_CREDIT_STATUS = "2BB77FE9-9999-4B57-A13D-11BDB867DAC4";

    public static readonly ONBOARDING = "4AF77FE9-7833-4G57-M13D-22BDB997DAD2";
    public static readonly USER_CODE_ASSIS_READONLY = "56A6E9A2-BF90-4D6C-8CE3-4D5842B935A5";

    public static readonly INIT_HOME = "INIT_HOME";
    public static readonly REFRESH_COOLDOWN = "REFRESH_COOLDOWN";
    public static readonly PAGE_LAYOUT = "PAGE_LAYOUT";
    public static readonly PAGE_HOME = "PAGE_HOME";
    public static readonly PAGE_SEGUIMIENTO = "PAGE_SEGUIMIENTO";
    public static readonly PAGE_GRUPO_PERSONAL = "PAGE_GRUPO_PERSONAL";
    public static readonly PAGE_INCORPORA_Y_GANA = "PAGE_INCORPORA_Y_GANA";
    public static readonly PAGE_CONSULTANT_DETAIL = "PAGE_CONSULTANT_DETAIL"
    public static readonly PAGE_CONSULTANT_DETAIL_SHORT = "PAGE_CONSULTANT_DETAIL_SHORT"
    public static readonly PAGE_CONSULTANT_DETAIL_FENIX = "PAGE_CONSULTANT_DETAIL_FENIX"
    public static readonly PAGE_REPORTE_DE_PEDIDOS = "PAGE_REPORTE_DE_PEDIDOS"
    public static readonly REACTIVE_WHATSAPP_TEXT_I18N_KEY = "home.cards.inactives.whatsAppText";
    // public static readonly DEBTORS_HELLOREWARD_WHATSAPP_TEXT_I18N_KEY = "home.cards.debtors.whatsAppText.helloReward";
    public static readonly DEBTORS_HELLOREWARD_WHATSAPP_TEXT_I18N_KEY_0 = "home.cards.debtors.whatsAppText.reward.whatsAppText.0";
    public static readonly DEBTORS_HELLOREWARD_WHATSAPP_TEXT_I18N_KEY_1 = "home.cards.debtors.whatsAppText.reward.whatsAppText.1";
    public static readonly DEBTORS_HELLOREWARD_WHATSAPP_TEXT_I18N_KEY_2 = "home.cards.debtors.whatsAppText.reward.whatsAppText.2";
    public static readonly DEBTORS_REWARD_PRODUCT_WHATSAPP_TEXT_AWARD_I18N_KEY_0 = 'home.cards.debtors.whatsAppText.reward.whatsAppTextAward.0';
    public static readonly DEBTORS_REWARD_PRODUCT_WHATSAPP_TEXT_AWARD_I18N_KEY_1 = 'home.cards.debtors.whatsAppText.reward.whatsAppTextAward.1';

    public static readonly DEBTORS_HELLO_WHATSAPP_TEXT_I18N_KEY = "home.cards.debtors.whatsAppText.hello";
    public static readonly DEBTORS_REWARD_WHATSAPP_TEXT_I18N_KEY = "home.cards.debtors.whatsAppText.reward";
    public static readonly DEBTORS_DEBT_WHATSAPP_TEXT_I18N_KEY = "home.cards.debtors.whatsAppText.debt";
    public static readonly DEBTORS_FIRSTORDER_WHATSAPP_TEXT_I18N_KEY = "home.cards.debtors.whatsAppText.firstOrder";
    public static readonly DEBTORS_CURRENT_DEBT_WHATSAPP_TEXT_I18N_KEY = "home.cards.debtors.whatsAppText.currentDebt";
    public static readonly DEBTORS_TOTAL_WHATSAPP_TEXT_I18N_KEY = "home.cards.debtors.whatsAppText.total";
    public static readonly FIRSTORDER_WHATSAPP_TEXT_I18N_KEY_0 = 'home.cards.firstorder.whatsAppText.0';
    public static readonly FIRSTORDER_WHATSAPP_TEXT_I18N_KEY_1 = 'home.cards.firstorder.whatsAppText.1';
    public static readonly REPEATING_WHATSAPP_TEXT_I18N_KEY_0 = 'home.cards.repeating.whatsAppText.0';
    public static readonly REPEATING_WHATSAPP_TEXT_I18N_KEY_1 = 'home.cards.repeating.whatsAppText.1';
    public static readonly REPEATING_WHATSAPP_TEXT_I18N_KEY_2 = 'home.cards.repeating.whatsAppText.2';
    public static readonly REPEATING_WHATSAPP_TEXT_I18N_KEY_3 = 'home.cards.repeating.whatsAppText.3';
    public static readonly RETAIN_WHATSAPP_TEXT_I18N_KEY_0 = 'home.cards.retain.whatsAppText.0';
    public static readonly RETAIN_WHATSAPP_TEXT_I18N_KEY_1 = 'home.cards.retain.whatsAppText.1';
    public static readonly RETAIN_WHATSAPP_TEXT_I18N_KEY_2 = 'home.cards.retain.whatsAppText.2';
    public static readonly RETAIN_WHATSAPP_TEXT_I18N_KEY_3 = 'home.cards.retain.whatsAppText.3';
    public static readonly RETAIN_WHATSAPP_TEXT_I18N_KEY_4 = 'home.cards.retain.whatsAppText.4';
    public static readonly RETAIN_WHATSAPP_TEXT_AWARD_I18N_KEY_0 = 'home.cards.retain.whatsAppTextAward.0';
    public static readonly RETAIN_WHATSAPP_TEXT_AWARD_I18N_KEY_1 = 'home.cards.retain.whatsAppTextAward.1';
    public static readonly REMINDER_BIRDDAY_WHATSAPP_TEXT_I18N_KEY = 'home.cards.reminders.whatsAppText.1';
    public static readonly REMINDER_PROMOTION_WHATSAPP_TEXT_I18N_KEY = 'home.cards.reminders.whatsAppText.2';
    public static readonly WINNINGSTART_WHATSAPP_TEXT_I18N_KEY_0 = 'home.cards.winningstart.whatsAppText.0';
    public static readonly WINNINGSTART_WHATSAPP_TEXT_I18N_GANAMAS_LEVEL_1 = 'home.cards.winningstart.whatsAppText.ganamasLevel_1';
    public static readonly WINNINGSTART_WHATSAPP_TEXT_I18N_GANAMAS_LEVEL_2 = 'home.cards.winningstart.whatsAppText.ganamasLevel_2';

    public static readonly WINNINGSTART_BANNER = '36116943-E60F-4389-B5FF-A0B0C21207FD';
    public static readonly CAROUSEL_BANNER = '36444943-E60F-4389-B5FF-A0BCCC21207FD';


    public static readonly FENIX_WHATSAPP_TEXT_I18N_KEY = 'home.cards.fenix.whatsAppText';
    public static readonly GP_RECOMENDANTE_WHATSAPP_TEXT_I18N_KEY = 'grupoPersonal.recomendante.whatsAppText';
    public static readonly RETAIN_TIENE_REGISTROS_TEXT_I18N_KEY = 'home.cards.retener.detalle.tieneRegistros.description.text';
    public static readonly REDIRECT_TERMS_AND_COND = "REDIRECT_TERMS_AND_COND";
    public static readonly REDIRECT_ORDERS_MODAL = "REDIRECT_ORDERS_MODAL";
    public static readonly REDIRECT_STAFF = "REDIRECT_STAFF";
    public static readonly REDIRECT_NORMAL = "REDIRECT_NORMAL";
    public static readonly IS_CORPORATIVE: string = "IS_CORPORATIVE";
    public static readonly IS_ASSISTANT: string = "IS_ASSISTANT";
    public static readonly CONSULTANT_PROJECTION: string = "CONSULTANT_PROJECTION";
    public static readonly CONSULTANT_PRODUCTIVE: string = "CONSULTANT_PRODUCTIVE";
    public static readonly CONSULTANT_CARDS: string = "CONSULTANT_CARDS";
    public static readonly CONSULTANT_DETAIL: string = "CONSULTANT_DETAIL";
    public static readonly CONSULTANT_AWARDS: string = "CONSULTANT_AWARDS";
    public static readonly CONSULTANT_DETAIL_SHORT: string = "CONSULTANT_DETAIL_SHORT";
    public static readonly CONSULTANT_DETAIL_FENIX: string = "CONSULTANT_DETAIL_FENIX";
    public static readonly CONSULTANT_DEBTS: string = "CONSULTANT_DEBTS";
    public static readonly CONSULTANT_DEBTS_PAYMENTS: string = "CONSULTANT_DEBTS_PAYMENTS";
    public static readonly CONSULTANT_GP_DEBTS: string = "CONSULTANT_GP_DEBTS";
    public static readonly CONSULTANT_DEBTS_DETAIL: string = "CONSULTANT_DEBTS_DETAIL";
    public static readonly SIZE_SHOPPING_CART: string = "SIZE_SHOPPING_CART";

    public static readonly PARAMETER_GROUP_CONF_BANNER = 'CONF_BANNER';
    public static readonly PARAMETER_GROUP_CONF_ONBOARDING = 'CONF_ONBOARDING';
    public static readonly PARAMETER_GROUP_CONF_BANNER_CAROUSEL = 'CONF_BANNER_CAROUSEL'
    public static readonly PARAMETER_GROUP_CONF_BANNER_ELC = 'CONF_BANNER_ELC';
    public static readonly PARAMETER_GROUP_CONF_FEATURE = 'CONF_FEATURE';
    public static readonly PARAMETER_GROUP_GANANCIA = 'GANANCIA';
    public static readonly PARAMETER_CONF_BANNER_CY = 'CRECE_CON_YANBAL_URL';
    public static readonly PARAMETER_CARD_INCORPORATE = 'CONF_MATERIAL_CARD_INCORPORAR';
    public static readonly FP_GROUP = 'FORGOT_PASSWORD';
    public static readonly PROFILE_ADDRESS = 'PROFILE_ADDRESS';
    public static readonly PROFILE_MOBILE_PHONE = 'PROFILE_MOBILE_PHONE';
    public static readonly PROFILE_ADDRESS_PHONE_INFO = 'PROFILE_ADDRESS_PHONE_INFO';
    public static readonly PROFILE_ADDRESS_URL = 'PROFILE_ADDRESS_URL';
    public static readonly PROFILE_MOBILE_PHONE_COUNTRY = 'COUNTRY_CODE';
    public static readonly SHOW_GANANCIA = 'SHOW_GANANCIA';
    public static readonly PARAMETER_PORCENTAJE_GANANCIA = 'PORCENTAJE_GANANCIA';

    public static readonly PARAMETER_VENTA_INICIO_GANADOR_INFORMATIVO = 'home.cards.winningstart.descripcionVentaInicioGanadorInformativo';
    public static readonly PARAMETER_VENTA_INICIO_GANADOR_INFORMATIVO_REGALO1 = 'home.cards.winningstart.descripcionInicioGanadorInformativoRegalo1';
    public static readonly PARAMETER_VENTA_INICIO_GANADOR_INFORMATIVO_REGALO2 = 'home.cards.winningstart.descripcionInicioGanadorInformativoRegalo2';
    public static readonly PARAMETER_VENTA_INICIO_GANADOR_INFORMATIVO_REGALO3 = 'home.cards.winningstart.descripcionInicioGanadorInformativoRegalo3';
    public static readonly PARAMETER_VALORIZADO_INICIO_GANADOR_INFORMATIVO = 'home.cards.winningstart.valorizadoInicioGanadorInformativo';
    public static readonly INICIO_GANADOR_DATA = "CC673BCF-A81E-430B-8724-AAB3KADA3E99";

    public static readonly PARAMETER_CONF_INTEGRACIONES = 'CONF_INTEGRACIONES';
    public static readonly PARAMETER_CONF_QUICKLINKS = 'CONF_QUICKLINKS';
    public static readonly PARAMETER_WHATSAPP_TEXT = "WHATSAPP";
    public static readonly PARAMETER_WHATSAPP_TEXT_REACTIVAR = "REACTIVAR";

    public static readonly PARAMETER_CONF_CONTACTANOS = 'CONF_CONTACTANOS';

    public static readonly GEOLOCATION_COUNTRY_CODE = "GEOLOCATION_COUNTRY_CODE";

    public static readonly SESSION_START_TIME = "a877d08f-9678-4ddd-b038-fe8cffc4d827";
    public static readonly REDIRECT_URL = "REDIRECT_URL";

    public static readonly LOGOUT_B2C_URL_STATE = "eyjpzci6ijaxotuxntdhltjkntetnzawmi05y2uzlwi2otzkndmwotm4mcisim1ldgeionsiaw50zxjhy3rpb25uexblijoicmvkaxjly4qifx0=";

    public static readonly TRANSACTION_ID = "d3e48b37-f711-42e2-98ca-80ac3df59fdc";
    public static readonly CONF_CAMPAIGN_CURRENT_PAY = 'CONF_CAMPAIGN_CURRENT_PAY';

    public static readonly CONF_COMPONENT_REPORT = 'CONF_COMPONENT_REPORT';
    public static readonly PARAMETER_GROUP_CONF_ALERTA_FIN_CAMPANA = 'CONF_ALERTA_FIN_CAMPANA';
    public static readonly PARAMETER_CONF_ALERTA_FIN_CAMPANA_DIAS = 'DIAS';
    public static readonly PARAMETER_CONF_ALERTA_FIN_CAMPANA_HORAS = 'HORAS';


    public static readonly CELEBRATIONS_BIRTHDAY_WHATSAPP_TEXT_I18N_KEY = 'home.cards.celebrations.whatsAppText.1';
    public static readonly CELEBRATIONS_PROMOTION_WHATSAPP_TEXT_I18N_KEY = 'home.cards.celebrations.whatsAppText.2';

    public static readonly STATUS_RANKS_CEM = 30;
    public static readonly STATUS_RANKS_CEMS = 40;

    public static readonly RANK_CNS = 10;
    public static readonly RANK_CEM = 30;
    public static readonly RANK_CEMS = 40;
    public static readonly RANK_ASP = 60;
    public static readonly RANK_DIR_JNR = 70;
    public static readonly RANK_DIR_SEN = 80;

    public static readonly FAQ_TEXT_I18N_KEY ='preguntasFrecuentes.data';

    public static readonly MATERIAL_CAMPANNA = '36444943-E60F-4389-B5FF-A0BCCC21207XY';

    public static readonly PREMIOS_GANAMAS = 'PREMIOS_GANAMAS';
    public static readonly VER_TODO = 'VER_TODO';
    public static readonly CATALOGO = 'CATALOGO';
    public static readonly ENTRENOS = 'ENTRENOS';
    public static readonly PARA_INCORPORAR = 'PARA_INCORPORAR';
    public static readonly CARRERA_LIDERAZGO = 'CARRERA_LIDERAZGO';
    public static readonly REPORTE_CAMPANAL = "REPORTE_CAMPANAL";

    public static readonly CONF_DOC_COMERCIAL = "CONF_DOC_COMERCIAL";
    public static readonly CONF_DOC_LEGAL = "CONF_DOC_LEGAL";


    /************** REPORTES GRUPO PERSONAL ******************/
    public static readonly CONF_RP_GRUPOPERSONAL = 'RP_GRPPERSONAL';
    public static readonly CONF_RP_GRUPOFAMILIAR = 'RP_GRPFAMILIAR';

    /************** FRECUENCIA DE ACTUALIZACION ******************/
    public static readonly CONF_FREC_ACTUALIZACION = 'CONF_FREC_ACTUALIZACION';
    public static readonly CONF_TLASTUPD = 'TLASTUPD';
    public static readonly CONF_MBTUPD = 'MBTUPD';
    public static readonly CONF_TMBTUPD = 'TMBTUPD';

    /***************** MENSAJES WHASTAPP *********************/
    public static readonly REACTIVAR_WHATSAPP = "REACTIVAR";
    public static readonly REACTIVAR_WHATSAPP_TEXT = "WSP_REACTIVAR";

    public static readonly DEUDAS_WHATSAPP = "DEUDAS";
    public static readonly DEUDAS_REWARD_WHATSAPP_TEXT_KEY_0 = "WSP_REWARD_0";
    public static readonly DEUDAS_REWARD_WHATSAPP_TEXT_KEY_1 = "WSP_REWARD_1";
    public static readonly DEUDAS_REWARD_WHATSAPP_TEXT_KEY_2 = "WSP_REWARD_2";

    public static readonly DEUDAS_AWARD_WHATSAPP_TEXT_KEY_0 = "WSP_AWARD_0";
    public static readonly DEUDAS_AWARD_WHATSAPP_TEXT_KEY_1 = "WSP_AWARD_1";

    public static readonly DEUDAS_HELLO_WHATSAPP_TEXT = "WSP_HELLO";
    public static readonly DEUDAS_FORDER_WHATSAPP_TEXT = "WSP_FORDER";
    public static readonly DEUDAS_CDEBT_WHATSAPP_TEXT = "WSP_CDEBT";
    public static readonly DEUDAS_DEBT_WHATSAPP_TEXT = "WSP_DEBT";
    public static readonly DEUDAS_TOTAL_WHATSAPP_TEXT = "WSP_TOTAL";


    public static readonly RETENER_WHATSAPP = "RETENER";
    public static readonly RETENER_WHATSAPP_TEXT_KEY_0 = "WSP_0";
    public static readonly RETENER_WHATSAPP_TEXT_KEY_1 = "WSP_1";
    public static readonly RETENER_WHATSAPP_TEXT_KEY_2 = "WSP_2";

    public static readonly RETENER_AWARD_WHATSAPP_TEXT_KEY_0 = "WSP_AWARD_0";
    public static readonly RETENER_AWARD_WHATSAPP_TEXT_KEY_1 = "WSP_AWARD_1";

    public static readonly INICIOGANADOR_WHATSAPP = "IGANADOR";
    public static readonly INICIOGANADOR_WHATSAPP_TEXT_KEY_0 = "WSP_0";
    public static readonly INICIOGANADOR_LEVEL1_WHATSAPP_TEXT = "WSP_LEVEL1";
    public static readonly INICIOGANADOR_LEVEL2_WHATSAPP_TEXT = "WSP_LEVEL2";

    public static readonly PRIMERPEDIDO_WHATSAPP = "PPEDIDO";
    public static readonly PRIMERPEDIDO_WHATSAPP_TEXT_KEY_0 = "WSP_0";
    public static readonly PRIMERPEDIDO_WHATSAPP_TEXT_KEY_1 = "WSP_1";

    public static readonly REPITENTES_WHATSAPP = "REPITENTES";
    public static readonly REPITENTES_WHATSAPP_TEXT_KEY_0 = "WSP_0";
    public static readonly REPITENTES_WHATSAPP_TEXT_KEY_1 = "WSP_1";
    public static readonly REPITENTES_WHATSAPP_TEXT_KEY_2 = "WSP_2";
    public static readonly REPITENTES_WHATSAPP_TEXT_KEY_3 = "WSP_3";

    public static readonly FENIX_WHATSAPP = 'FENIX';
    public static readonly FENIX_WHATSAPP_TEXT_KEY_0 = "WSP_0";

    public static readonly CELEBRACIONES_WHATSAPP = 'CELEBRACIONES';
    public static readonly CELEBRACIONES_CUMPLEANOS_WHATSAPP_TEXT = "WSP_CUMPLE";
    public static readonly CELEBRACIONES_PROMOCION_WHATSAPP_TEXT = "WSP_PROMOCION";


    /*********************************************************/

    public static readonly MENSAJES_CAMPANNA = 'MENSAJES_CAMPANNA_WSP';

    public static readonly SHOW_ONLY_PERU_FLAG = true;
    public static readonly SHOW_REQUEST_CREDIT_FOR_ANDINOS_ONBEHALF = false;

    public static readonly NIVEL_UBIGEO = "F1D5EWR1-4S5F-4SF5-E8RG5-V4DS5FSRE4H55";

    static getWhatAppLink(phone: string, text: string) {

        if (environments.showMobilePhoneTest != '') {
            phone = environments.showMobilePhoneTest;
        }
        if (this.detectMob()) {
            return "https://wa.me/" + phone + "?text=" + encodeURIComponent(text);
        } else {
            return `https://web.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(text)}`
        }
    }

    static detectMob() {
        const toMatch = [
            /Android/i,
            /webOS/i,
            /iPhone/i,
            /iPad/i,
            /iPod/i,
            /BlackBerry/i,
            /Windows Phone/i
        ];

        return toMatch.some((toMatchItem) => {
            return navigator.userAgent.match(toMatchItem);
        });
    }
}

export class ParametersKeys {
    public static readonly CONF_COMPONENT_REPORT_APP_GANANCIA = 'APP-GANANCIA';
    public static readonly CONF_COMPONENT_REPORT_APP_IM = 'APP-INDICE-MOROSIDAD';
    public static readonly CONF_COMPONENT_REPORT_APP_DEUDA_ACTUAL = 'APP-DEUDA-ACTUAL';
    public static readonly CONF_COMPONENT_REPORT_APP_DEUDA_ACTUAL_02 = 'APP-DEUDA-ACTUAL-02';
    public static readonly CONF_FEATURE_EDITAR_RECOMENDANTE = 'EDITAR_RECOMENDANTE';

}

export const DeudaEstado2 = [
    {
        Descripcion: "Retener",
        Clase: "retener"
    },
    {
        Descripcion: "Inicio Ganador",
        Clase: "inicio-ganador",
    }
]

export const kpiConfigList = [
    { "code": "im", "url": "#APP-IM", "icon": "morosidad", "isCurrency": false },
    { "code": "profit", "url": "#APP-G", "icon": "money", "isCurrency": true },
    { "code": "sales", "url": "#APP-META", "icon": "venta-total", "isCurrency": true },
    { "code": "actives", "url": "#APP-AGP", "icon": "activas", "isCurrency": false },
    { "code": "first_order", "url": "#APP-AGP", "icon": "primer-pedido", "isCurrency": false },
    { "code": "yanbal_credit", "url": "#APP-CC", "icon": "credito-yambal", "isCurrency": true },
    { "code": "total_debt", "url": "#APP-IM", "icon": "deuda-total", "isCurrency": true },
    { "code": "quadrant", "url": "#APP-Q", "icon": "cuadrante", "isCurrency": false },
    { "code": "flag_alert_status", "url": "", "icon": "", "isCurrency": false }
];

export const statusTracker = {
    ANDINOS: [
        "En Preparación", "En proceso de despacho", "En ruta de reparto", "Entregado"
    ],
    TEC: [
        "Pedido facturado", "En Preparación", "Listo para despacho", "En camino", "Entregado"
    ]
}

export enum COMPONENT_REPORT {
    REPORTE_ESTATUS_PEDIDO = "RPESPED",
    REPORTE_PROGRESO_GP = "RPPGPER",
    REPORTE_NUEVAS_CONSULT = "RPNCONS",
    REPORTE_ESTADO_CASOS = "RPECASOS",
    REPORTE_CEM_INDEPENDIENTES = "RPCINDEP",
    REPORTE_DIRECTORIO = "RPDIREC",
    REPORTE_LISTA_CUMPLE = "RPCUMPL",
    REPORTE_INCENTIVOS_GANAMAS = "RPIGANA",
    REPORTE_GANANCIA_ASPIRANTE = "RPGAACE",
    REPORTE_BONO_GANANCIA = "RPBGRET",
    REPORTE_DESEMPEÑO = "RPDESEM",
    REPORTE_ESTADISTICO_VARIABLE = "RPEVARNE",
    REPORTE_DIR_EPAR = "RPDIEPAR",
    REPORTE_GESTIONGP_LIDERAZGO = "RPEGGPL",
    REPORTE_IM_PAR = "RPIMPAR",
    COMPONENTE_DEUDA_ACTUAL = "APPDA",
    COMPONENTE_IM = "APPIM",
    COMPONENTE_GANANCIA = "APPG"
}
