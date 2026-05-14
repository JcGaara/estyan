import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LayoutSidebarComponent } from './layout-sidebar.component';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { AppConfig } from 'src/app/app.config';

const appConfigMockData = [
  { "value": "pe", "codePrefix": "11", "companyText": "Unique S.A.", "identificador": "RUC N°20100102413", "privacyPolicyUrl": "https://info01.yanbal.com/yanbal/PE/politica_de_privacidad_de_datos_personales_2021.pdf", "termsOfServiceUrl": "https://info01.yanbal.com/yanbal/portal_tyc/terminos_y_condiciones_pe.pdf", "numberPhoneContactUs": "0801 13131", "emailContactUs": "contactanos@yanbal.com", "andino": true, "dam_b2c": false },
  { "value": "ec", "codePrefix": "30", "companyText": "Yanbal Ecuador S.A.", "identificador": "RUC N°0990340234001", "privacyPolicyUrl": "https://info01.yanbal.com/yanbal/EC/politica-tratamiento-datos-personales-EC-2023.pdf", "termsOfServiceUrl": "https://info01.yanbal.com/yanbal/portal_tyc/terminos_y_condiciones_ec.pdf", "numberPhoneContactUs": "0989500041", "emailContactUs": "yanbalrespondeec@yanbal.com", "andino": true, "dam_b2c": false },
  { "value": "bo", "codePrefix": "14", "companyText": "Yanbal de Bolivia S.A.", "identificador": "NIT N°1028663025", "termsOfServiceUrl": "https://info01.yanbal.com/yanbal/portal_tyc/terminos_y_condiciones_bo.pdf", "numberPhoneContactUs": "901105111", "emailContactUs": "yanbalrespondebo@yanbal.com", "andino": true, "dam_b2c": false },
  { "value": "co", "codePrefix": "19", "companyText": "Yanbal de Colombia S.A.S.", "identificador": "NIT 860.512.249-4", "privacyPolicyUrl": "https://info01.yanbal.com/yanbal/CO/politica-tratamiento-datos-personales-colombia.pdf", "termsOfServiceUrl": "https://info01.yanbal.com/yanbal/portal_tyc/terminos_y_condiciones_co.pdf", "numberPhoneContactUs": "8764000", "emailContactUs": "yanbalrespondeco@yanbal.com", "andino": true, "dam_b2c": false },
  { "value": "mx", "codePrefix": "", "companyText": "YANMEX S.A. DE C.V. ", "identificador": "RFC N° YAN-810728-RW7 ", "privacyPolicyUrl": "https://info01.yanbal.com/yanbal/MX/aviso_de_privacidad_mx.pdf", "termsOfServiceUrl": "https://info01.yanbal.com/yanbal/MX/terminos_condiciones_mx.pdf", "numberPhoneContactUs": "+52 55 500 03949", "emailContactUs": "yanbalrespondemx@yanbal.com", "andino": false, "dam_b2c": false },
  { "value": "gt", "codePrefix": "", "companyText": "Yanbal S.A.", "identificador": "NIT N°2559421-4", "termsOfServiceUrl": "https://info01.yanbal.com/yanbal/GT/terminos_condiciones_gt.pdf", "numberPhoneContactUs": "+502 23297800", "emailContactUs": "yanbalrespondegt@yanbal.com", "andino": false, "dam_b2c": false }
];



describe('LayoutSidebarComponent', () => {
  let component: LayoutSidebarComponent;
  let fixture: ComponentFixture<LayoutSidebarComponent>;
  const appConfigMock = jasmine.createSpyObj<AppConfig>('AppConfig', ['getConfig', 'getPrivacyPolicyUrl', 'getCookiesPolicyUrl', 'getTermsOfServiceUrl', 'getHost']);

  beforeEach(async () => {
    appConfigMock.getConfig.and.returnValue({ countriesPolicy: appConfigMockData });

    await TestBed.configureTestingModule({
      imports: [LayoutSidebarComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        { provide: AppConfig, useValue: appConfigMock }
      ]
    })
      .compileComponents();

    fixture = TestBed.createComponent(LayoutSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should redirectTo', () => {
    component.redirectTo();
    expect(component).toBeTruthy();
  });
});