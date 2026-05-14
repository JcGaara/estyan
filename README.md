# Introduction 
GGP Web, es un proyecto web orientado a moviles, para Gestión de Grupo Personal. 

# Getting Started
1.	Installation process

    Abrir un Terminal y ejecutar lo siguiente:
    `npm install`

    Iniciar en modo developer
    `npm run start`

2.	Software dependencies

    Requiere Node.js V18.16

3.	Latest releases
4.	API references

# Build and Test

    `npm run build`

# Ofuzar config.json 
Para ofuzar el config.json debe ejecutar lo siguiente:

    `npm run encrypt-config` o `node src/app/shared/utils/encrypt-config.js`

Puedes ver configuración de este script en el archivo package.json

## Cambiar la clave secreta de ofuzcación:
Abrir el archivo `src/app/shared/utils/encrypt-config.js` y buscar la variable `secretKey`
Tambien se debe abrir el archivo `src\environments\environment.ts` y buscar la variable `encript_localStorage_key` (Esto ultimo permitira que el proyecto angular pueda desofuzcar el archivo.)

## Activar proyecto para trabajar con archivo ofuzcado:
Abrir el archivo `src\environments\environment.ts` y buscar la variable `obfuscate` y establecer en `true` o `false` para trabajar con el archivo original

## Modificar Pipeline para eliminar archivos originales. Es decir solo dejar los ofuzacods:
Abrir el archivo `azure-pipelines-dev.yml` y agregar:

    `- task: DeleteFiles@1
        inputs:
            SourceFolder: '$(Build.SourcesDirectory)/dist/ggp-web/assets/env'
            Contents: |
            config.json
            config.prd.json
            config.uat.json
            RemoveSourceFolder: true`

# Versionamiento para eliminar datos de navegacion
En el archivo `src\index.html` asignar el valor adecuado a la variable newVersion

# Contribute
TODO: Explain how other users and developers can contribute to make your code better. 

If you want to learn more about creating good readme files then refer the following [guidelines](https://docs.microsoft.com/en-us/azure/devops/repos/git/create-a-readme?view=azure-devops). You can also seek inspiration from the below readme files:
- [ASP.NET Core](https://github.com/aspnet/Home)
- [Visual Studio Code](https://github.com/Microsoft/vscode)
- [Chakra Core](https://github.com/Microsoft/ChakraCore)