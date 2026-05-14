export const environments = {
  name:"uat",
  production: false,
  obfuscate: false, //Indica si el archivo config trabaja con la version ofuscada
  nameConfigFile:"uat",
  host: "https://uat-grupopersonal-gw-api.yanbal.com",
  api: {
    login: "https://dev-grupopersonal-gw-api.yanbal.com/v1/Autenticacion/login",
    terms: "https://dev-grupopersonal-gw-api.yanbal.com/v1/Autenticacion/terms-conditions"
  },
  encript_localStorage_key: "3722047D-5B8D-4802-8373-DF5BAA8C42E9",
  showMobilePhoneTest: "",
   applicationInsightsKey: "ef689287-fbfe-4827-b546-624e3213c09e"
}