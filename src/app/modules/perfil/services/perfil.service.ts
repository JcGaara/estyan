import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PerfilService {

  
    data= {
        consultantCode: "22214290",
        consultantType: "CNS",
        firstName: "Marisela",
        secondName: "",
        firstSurname: "Yeo Luna",
        secondSurname: "",
        email: "MARISELAYEO@HOTMAIL.COM",
        mobilePhone: "5560553734",
        idType: "1",
        idTypeDescription: "CURP",
        idNumber: "YELM661017KG1",
        birthdate: "1966-10-17T00:00:00",
        gender: "Female",
        enrollmentDate: "1998-09-07T06:00:00Z",
        address: {
            idZone: "52090041241",
            postalCode: "4310",
            regionCode: "",
            region: "",
            level1: "CIUDAD DE MEXICO",
            level2: "COYOACAN",
            level3: "",
            line1: "CA ANDADOR EPIFANIO VIEYRA NR 406-4 CO ROMERO DE TERREROS",
            line2: "",
            reference: "",
            complete: "",
            latitude: "",
            longitude: ""
        },
        titleCode: "ASP",
        title: "Aspirante a Director",
        titleDate: "",
        ranking: 6,
        directorCode: "2228",
        director: {
            consultantCode: "2228",
            consultantType: "CNS",
            firstName: "Claudia",
            secondName: "Aidee Esperanza",
            firstSurname: "Gonzalez Orive",
            secondSurname: "",
            email: "YANBAL0028@test.com",
            mobilePhone: "5527318320",
            idType: "1",
            idTypeDescription: "CURP",
            idNumber: "GOOC500129699",
            birthdate: "",
            gender: "F",
            idZone: "52090141621",
            titleCode: "SEN"
        },
        directorOnBehalf: true,
        sponsorCode: "2228",
        sponsor: {
            consultantCode: "2228",
            consultantType: "CNS",
            firstName: "Claudia",
            secondName: "Aidee Esperanza",
            firstSurname: "Gonzalez Orive",
            secondSurname: "",
            email: "YANBAL0028@test.com",
            mobilePhone: "5527318320",
            idType: "1",
            idTypeDescription: "CURP",
            idNumber: "GOOC500129699",
            birthdate: "",
            gender: "F",
            idZone: "52090141621",
            titleCode: "SEN"
        },
        sponsorCodeOriginal: "2228",
        salesCoordinatorCode: ""
    }


  constructor() { }


  get directorOnBehalfName(){
    let firstName = this.data.director.firstName?.split(' ')[0];
    let lastName = this.data.director.firstSurname?.split(' ')[0];
    return `${ firstName?.toLowerCase()} ${lastName ? lastName?.toLowerCase() : ''}`;

  }



}
