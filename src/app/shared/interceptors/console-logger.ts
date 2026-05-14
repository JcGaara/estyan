import { environments } from "src/environments/environment";

if (environments.production) {
  // Si estamos en modo de producción, redefine la función console.log para que no haga nada
  console.log = function () {};
}
