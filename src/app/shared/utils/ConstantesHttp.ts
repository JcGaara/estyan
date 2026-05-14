export enum HttpUrls {
    PERFIL_HOME = '/v1/Perfil/home',
    PERFIL_ONBOARDING = '/v1/Perfil/onboarding',
    PERFIL_WINNING_START_BANNER = '/v1/Perfil/winningstartbanner',
    PERFIL_CARD_DEBTORS = `/v1/Perfil/card/c2f73c0f-d63d-43f9-9d4e-bb7d0b456def`,
    PERFIL_CARD_FIRSTORDER = `/v1/Perfil/card/d3c90a26-7e8a-4f9d-9f8f-3a3f41c2e573`,
    PERFIL_CARD_ACTIVE = `/v1/Perfil/card/e4d42c2c-7a75-45b5-a1fa-2b45e7d12b84`,
    PERFIL_CARD_RETAIN = `/v1/Perfil/card/f5e67c3b-8b2e-4c2f-8a53-2a2d4b8b1b90`,
    PERFIL_CARD_REACTIVE = `/v1/Perfil/card/a6c80c2a-39f6-4691-ae4f-cc67f5d2f3d0`,
    PERFIL_CARD_REMINDERS = `/v1/Perfil/card/d9f12e8e-8c4d-4a9c-8e4c-e372c9c3d7b9`,
    PERFIL_CARD_DEBTORSTOIMPROVEIM = '/v1/Perfil/card/e0b92e5e-0b7e-47f8-aaa2-5b7e88f35a6a',
    PERFIL_CARD_WINNING_START = '/v1/Perfil/card/f1a65b4c-bb2a-4a0c-b9d8-89d2f6d372d3',
    PERFIL_CARD_PHOENIX = '/v1/Perfil/card/00d73a43-6e3b-4042-8a3c-7f3f87eabe4c',
    PERFIL_CURRENT_CAMPAIGN = '/v1/Perfil/currentcampaign',
    PERFIL_NEXT_CAMPAIGN = '/v1/Perfil/nextcampaign',
    PERFIL_SHOW_REQUEST_CREDIT = '/v1/Perfil/showRequestCredit',
    PERFIL_KPI_INDICATORS = '/v1/Perfil/kpi/indicators',
    PERFIL_ME = '/v1/Perfil/me',
    PROFILE_ME = '/v1/Perfil/myprofile',
    REQUEST_CREDIT = '/v1/PersonalGroup/consultant/can-request-credit',
    REQUEST_SHOPPING_CART = '/v1/PersonalGroup/shopping/cart',
    UPDATE_ADDRESS_PROFILE_ME = '/v1/Perfil/savehomeaddress',
    UPDATE_CELLPHONE_PROFILE_ME = '/v1/Perfil/savemobilephone',

    UBIGEO_ADDRESS = '/v1/Perfil/nivelesubigeo',
    PROFILE_UPDATE_CONSULTANT = '/v1/Perfil/update-consultant',
    PROFILE_UPDATE_ORDER_PASS = '/v1/Perfil/update-flags-onbehalf',

    AUTENTICACION_LOGIN = '/v1/Autenticacion/login',
    AUTENTICACION_B2C_LOGIN = '/v1/Autenticacion/login-b2c',
    GLOBAL_LOGOUT = '/api/logoutUser',
    GLOBAL_ACTIVITY = '/api/checkActivity',
    SIGNALR_NEGOTIATE = '/api/negotiate',
    AUTENTICACION_AZURE_ENTRA_ID_LOGIN = '/v1/Autenticacion/login-msei',
    AUTENTICACION_SWITCH_ACCOUNT = '/v1/Autenticacion/switch-account',
    AUTENTICACION_USER_TERMS_CONDITIONS = '/v1/user/terms-conditions',
    AUTENTICACION_GENERA_TOKEN_SATELITE = '/v1/Autenticacion/GeneraTokenSatelite',
    PERSONAL_GROUP_LAST_UPDATE = '/v1/PersonalGroup/last-update',
    PERSONAL_GROUP_DGE = '/v1/PersonalGroup/dge',
    PERSONAL_GROUP_CONSULTANT_DETAIL = '/v1/PersonalGroup/consultant/detail',
    PERSONAL_GROUP_CONSULTANT_DETAIL_SHORT = '/v1/PersonalGroup/consultant/detail-short',
    PERSONAL_GROUP_CONSULTANT_PHOENIX_DETAIL = '/v1/PersonalGroup/consultant/phoenix-detail',
    PERSONAL_GROUP_LIST = '/v1/PersonalGroup/list',
    PERSONAL_GROUP_PARAMETERS_LIST = '/v1/PersonalGroup/parameterslist',
    PERSONAL_GROUP_MY_DREAM = '/v1/PersonalGroup/mydream',
    PERSONAL_GROUP_CONSULTANT_DETAIL_AWARDS_V2 = '/v1/PersonalGroup/consultant/detail/awards-v2',
    PERSONAL_GROUP_CONSULTANT_DEBTS_PAYMENTS = '/v1/PersonalGroup/consultant/debts/payments',
    PERSONAL_GROUP_CONSULTANT_GANAMAS_CONFIG = '/v1/PersonalGroup/consultant/ganamasconfig',
    PERSONAL_GROUP_WINNINT_START_PRODUCT_LIST = '/v1/PersonalGroup/winningstartproductlist',
    MATERIALS_CONFIG = '/v1/Autenticacion/material',
    USER_SET_EVENTO_CONTACTO_CONSULTORA = '/v1/User/set-evento-contacto-consultora',
    USER_SET_SUENNO_CONSULTORA = '/v1/User/set-suenno-consultora',
    INCORPORATE_AND_WIN = '/v1/IncorporateAndWin/get-participants',
    REPORT_ORDER_LIST = '/v1/Report/orderList',
    REPORT_PROFF_DISTRIBUTION = '/v1/Report/proffdistribution',
    REPORT_DOWNLOAD_IMAGE = '/v1/Report/download-image',
    URL_APP_ACQUIA = '/v1/Autenticacion/GenerateUrlAcquia',
    URL_APP_MIS_CURSOS = '/v1/Autenticacion/GenerateUrlMLS',
    CAROUSEL_BANNER = '/v1/Perfil/banner',
    PERSONAL_GROUP_CONSULTANT_DETAIL_DEBTS_PAYMENTS = '/v1/PersonalGroup/consultant/detaildebtspayments',
    PERSONAL_GROUP_CONSULTANT_DEBTS_DETAIL = '/v1/PersonalGroup/consultant/debtsdetail',
    PERSONAL_GROUP_CONSULTANT_DEBTS = '/v1/PersonalGroup/consultant/debts',
    MATERIAL_CAMPANNA = '/v1/Perfil/campaign-material',
    URL_APP_MATERIAL_CAMPANNA = '/v1/Autenticacion/GenerateUrlMaterialesCampanna',
    VALIDATE_CHANGE_SPONSOR = '/v1/Perfil/validate-change-sponsor',
    CHANGE_SPONSOR = '/v1/Perfil/change-sponsor',
    // OVM - SERVICIO NUEVO DE EDITAR META
    CARDS = '/v1/PersonalGroup/cards',
    DEFINE_GOAL = '/v1/PersonalGroup/consultant/projectionCampaign',
    DEFINE_MODAL_VIEW = '/v1/PersonalGroup/consultant/modalViewDate',
    DEFINE_GOAL_REACHED = '/v1/PersonalGroup/consultant/goalReached',
    DEFINE_GOAL_REACHED_EXTERNAL = '/v1/External/consultant/goalReached',
    DEFINE_GOAL_REACHED_SHARED = '/v1/External/goalReached',
    CONSULTANT_PRODUCTIVES = '/v1/PersonalGroup/consultant/productives',
    URL_APP_REPORTE_CONTACTO = '/v1/Report/report_contact',
    MENSAJES_CAMPANNA = '/v1/Perfil/campaign-mensajes',
}

export const HttpUrlsWithProgress: Record<HttpUrls, boolean> = {
    // Define si se muestra o no el loader para cada URL
    [HttpUrls.PERFIL_HOME]: true,
    [HttpUrls.PERFIL_ONBOARDING]: true,
    [HttpUrls.PERFIL_WINNING_START_BANNER]: true,
    [HttpUrls.PERFIL_CARD_ACTIVE]: true,
    [HttpUrls.PERFIL_CARD_DEBTORS]: true,
    [HttpUrls.PERFIL_CARD_FIRSTORDER]: true,
    [HttpUrls.PERFIL_CARD_RETAIN]: true,
    [HttpUrls.PERFIL_CARD_REACTIVE]: true,
    [HttpUrls.PERFIL_CARD_REMINDERS]: true,
    [HttpUrls.PERFIL_CARD_DEBTORSTOIMPROVEIM]: true,
    [HttpUrls.PERFIL_CARD_WINNING_START]: true,
    [HttpUrls.PERFIL_CARD_PHOENIX]: true,
    [HttpUrls.PERFIL_CURRENT_CAMPAIGN]: true,
    [HttpUrls.PERFIL_NEXT_CAMPAIGN]: true,
    [HttpUrls.PERFIL_ME]: true,
    [HttpUrls.PERFIL_SHOW_REQUEST_CREDIT]: false,
    [HttpUrls.PERFIL_KPI_INDICATORS]: false,
    [HttpUrls.PROFILE_ME]: true,   
    [HttpUrls.REQUEST_CREDIT]: true,
    [HttpUrls.REQUEST_SHOPPING_CART]: true,
    [HttpUrls.UBIGEO_ADDRESS]: false,
    [HttpUrls.UPDATE_ADDRESS_PROFILE_ME]: false,
    [HttpUrls.PROFILE_UPDATE_CONSULTANT]: false,
    [HttpUrls.UPDATE_CELLPHONE_PROFILE_ME]: false,
    [HttpUrls.PROFILE_UPDATE_ORDER_PASS]: true,
    [HttpUrls.AUTENTICACION_LOGIN]: true,
    [HttpUrls.AUTENTICACION_B2C_LOGIN]: true,

    [HttpUrls.AUTENTICACION_AZURE_ENTRA_ID_LOGIN]: true,
    [HttpUrls.AUTENTICACION_SWITCH_ACCOUNT]: true,
    [HttpUrls.AUTENTICACION_USER_TERMS_CONDITIONS]: true,
    [HttpUrls.AUTENTICACION_GENERA_TOKEN_SATELITE]: true,
    [HttpUrls.PERSONAL_GROUP_LAST_UPDATE]: true,
    [HttpUrls.PERSONAL_GROUP_DGE]: true,
    [HttpUrls.PERSONAL_GROUP_CONSULTANT_DETAIL]: true,
    [HttpUrls.PERSONAL_GROUP_CONSULTANT_DETAIL_SHORT]: true,
    [HttpUrls.PERSONAL_GROUP_CONSULTANT_PHOENIX_DETAIL]: true,
    [HttpUrls.PERSONAL_GROUP_LIST]: true,
    [HttpUrls.PERSONAL_GROUP_PARAMETERS_LIST]: true,
    [HttpUrls.PERSONAL_GROUP_MY_DREAM]: true,
    [HttpUrls.PERSONAL_GROUP_CONSULTANT_DETAIL_AWARDS_V2]: true,
    [HttpUrls.PERSONAL_GROUP_CONSULTANT_DEBTS_PAYMENTS]: true,
    [HttpUrls.PERSONAL_GROUP_CONSULTANT_GANAMAS_CONFIG]: false,
    [HttpUrls.PERSONAL_GROUP_WINNINT_START_PRODUCT_LIST]: true,
    [HttpUrls.USER_SET_EVENTO_CONTACTO_CONSULTORA]: false,
    [HttpUrls.USER_SET_SUENNO_CONSULTORA]: true,
    [HttpUrls.INCORPORATE_AND_WIN]: true,
    [HttpUrls.REPORT_ORDER_LIST]: true,
    [HttpUrls.REPORT_PROFF_DISTRIBUTION]: true,
    [HttpUrls.REPORT_DOWNLOAD_IMAGE]: false,
    [HttpUrls.URL_APP_ACQUIA]: true,
    [HttpUrls.MATERIALS_CONFIG]: true,
    [HttpUrls.URL_APP_MIS_CURSOS]: true,
    [HttpUrls.CAROUSEL_BANNER]: false,
    [HttpUrls.PERSONAL_GROUP_CONSULTANT_DETAIL_DEBTS_PAYMENTS]: false,
    [HttpUrls.PERSONAL_GROUP_CONSULTANT_DEBTS_DETAIL]: false,
    [HttpUrls.PERSONAL_GROUP_CONSULTANT_DEBTS]: false,
    [HttpUrls.MATERIAL_CAMPANNA]: false,
    [HttpUrls.URL_APP_MATERIAL_CAMPANNA]:false,
    [HttpUrls.VALIDATE_CHANGE_SPONSOR]:false,
    [HttpUrls.CHANGE_SPONSOR]:false,
    // OVM - SERVICIO NUEVO DE EDITAR META
    [HttpUrls.CARDS]: true,
    [HttpUrls.DEFINE_GOAL]: true,
    [HttpUrls.DEFINE_MODAL_VIEW]: true,
    [HttpUrls.DEFINE_GOAL_REACHED]: true,
    [HttpUrls.DEFINE_GOAL_REACHED_EXTERNAL]: true,
    [HttpUrls.DEFINE_GOAL_REACHED_SHARED]: true,
    [HttpUrls.CONSULTANT_PRODUCTIVES]: true,
    [HttpUrls.URL_APP_REPORTE_CONTACTO]: false,
    [HttpUrls.MENSAJES_CAMPANNA]: false,
    [HttpUrls.GLOBAL_LOGOUT]: false,
    [HttpUrls.GLOBAL_ACTIVITY]: false,
    [HttpUrls.SIGNALR_NEGOTIATE]: false
}

export class HttpClientSettings {
    static getHttpUrl(url: HttpUrls): string {
        return url;
    }

    static showProgress(url: HttpUrls): boolean {
        return HttpUrlsWithProgress[url];
    }

    static shouldShowProgressForUrl(absoluteUrl: string): boolean {
        // Verificar si la URL absoluta coincide con alguna de las URL definidas
        const urlKey = Object.values(HttpUrls).find((url) => absoluteUrl.search(url) >= 0) as HttpUrls;

        console.log(urlKey);
        console.log(this.showProgress(urlKey));

        if (urlKey && this.showProgress(urlKey)) {
            return true; // Mostrar progreso para esta URL
        }

        return false; // No mostrar progreso para todas las demás URL o si no se encuentra la URL en la lista
    }
}
