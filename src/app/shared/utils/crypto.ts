import * as CryptoJS from 'crypto-js';
import { environments } from 'src/environments/environment';

export class CryptoUtiles {
    private static claveEncriptacion = environments.encript_localStorage_key; // Clave secreta para el cifrado

    public static encriptarAES(texto: string){
        return CryptoJS.AES.encrypt(texto, this.claveEncriptacion).toString();
    }

    public static desencriptarAES(texto:string)
    {
        var bytes = CryptoJS.AES.decrypt(texto, this.claveEncriptacion);
        return bytes.toString(CryptoJS.enc.Utf8);
    }


}