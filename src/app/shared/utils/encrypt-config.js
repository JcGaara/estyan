const fs = require('fs');
const CryptoJS = require('crypto-js');

// Ruta del archivo config.json
const configFile = './src/assets/env/config.json';
// Leer el contenido del archivo config.json
const jsonData = fs.readFileSync(configFile, 'utf8');

const configPrivate = './src/assets/env/config-private.json';
const jsonDataPrivate = fs.readFileSync(configPrivate, 'utf8');
const secretKey = JSON.parse(jsonDataPrivate).encript_localStorage_key;

// Función para encriptar los datos
const encryptedData = encryptObjectValues(JSON.parse(jsonData), secretKey);

console.log(encryptedData);
// Escribir los datos encriptados en un archivo de salida
fs.writeFileSync('./src/assets/env/config-ofuscated.json', JSON.stringify(encryptedData), 'utf8');

console.log('Archivo encriptado correctamente.');

function encryptObjectValues(obj, secretKey) {
    // Recorrer cada clave-valor del objeto
    for (let key in obj) {
        console.log('key' + key);
        if (typeof obj[key] === 'object') {
            // Si el valor es un objeto o un array, recursivamente encriptar sus valores
            if (Array.isArray(obj[key])) {
                // Si es un array, encriptar cada elemento del array
                obj[key] = obj[key].map(element => {
                    if (typeof element === 'string') {
                        return CryptoJS.AES.encrypt(element, secretKey).toString();
                    } else if (typeof element === 'object') {
                        return encryptObjectValues(element, secretKey);
                    } else {
                        return element;
                    }
                });
            } else {
                // Si es un objeto, llamar recursivamente a la función
                obj[key] = encryptObjectValues(obj[key], secretKey);
            }
        } else if (typeof obj[key] === 'string') {
            // Si el valor es una cadena, encriptarlo
            obj[key] = CryptoJS.AES.encrypt(obj[key], secretKey).toString();
        }
    }
    return obj;
}

