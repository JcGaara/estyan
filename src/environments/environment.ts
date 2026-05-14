// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environments = {
  name: "",
  production: false,
  obfuscate: true, //Indica si el archivo config trabaja con la version ofuscada
  nameConfigFile: "",
  host: "https://uat-grupopersonal-gw-api.yanbal.com",
  api: {
    login: "https://dev-grupopersonal-gw-api.yanbal.com/v1/Autenticacion/login",
    terms: "https://dev-grupopersonal-gw-api.yanbal.com/v1/Autenticacion/terms-conditions"
  },
  encript_localStorage_key: "3722047D-5B8D-4802-8373-DF5BAA8C42E9",//Actualizar tambien en encrypt-config.js
  showMobilePhoneTest: "51964902652",
  applicationInsightsKey: "ef689287-fbfe-4827-b546-624e3213c09e",
  
}
/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
