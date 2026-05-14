import { inject, Injectable, SecurityContext } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { IColorAvatar } from '../models/ui';
import { LocalStorageService } from '../services/local-storage.service';
import { StorageKeys } from './Constantes';
import { DetalleService } from '../services/detalle.service';
import { DecimalPipe } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class CommonUtils {
  sanitizer = inject(DomSanitizer);
  detalleService = inject(DetalleService);
  decimalPipe = inject(DecimalPipe);
  sanitizeUrl(url: string): string {
    return this.sanitizer.sanitize(
      SecurityContext.RESOURCE_URL,
      this.sanitizer.bypassSecurityTrustResourceUrl(url)
    ) as string;
  }

  public static handleClickRedirect(
    link: HTMLAnchorElement,
    urlResponse: any
  ): void {
    link.href = urlResponse;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  }

  public static handleClickCopy(text: string): void {
    if (!text) return;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => console.log('Texto copiado al portapapeles:', text),
        (err) => console.error('Error al copiar:', err)
      );
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        console.log('Texto copiado (fallback):', text);
      } catch (err) {
        console.error('No se pudo copiar:', err);
      }
      document.body.removeChild(textarea);
    }
  }

  public static generateUuid(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(
      /[xy]/g,
      function (c) {
        const r = (Math.random() * 16) | 0;
        const v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      }
    );
  }

  public static deleteTagsHtml(html: string): string {
    return html?.replace(/<[^>]*>/g, '');
  }


  public static validateNroPhone(nroPhone:string,countryCode:string): string {

    if(countryCode.toUpperCase()=="PE"){

      let phone =nroPhone.slice(-9)
      
      if(phone.length==9){
        nroPhone = "+51"+phone
      }

    }

    return nroPhone;
  }

  public static validateCurrencySymbol(symbol: string,countryCode:string):string
  {
    if(countryCode.toUpperCase()=="PE"){
      if(symbol.trim() ==="S/."){
        symbol = "S/"
      }
    }

    return symbol;
  }

  public static getColorsAvatar(inColor: string): IColorAvatar {
    switch (inColor.toLowerCase()) {
      case 'amarillo':
        return {
          border: '#FF9420',
          bg: '#FFF7EB',
          color: '#6B4900',
        };
      case 'verde':
        return {
          border: '#2EB0B4',
          bg: '#D2F5F2',
          color: '#1A677E',
        };
      case 'rojo':
        return {
          border: '#E5554F',
          bg: '#FCE5E4',
          color: '#792623',
        };
      case 'azul':
        return {
          border: '#36A5FA',
          bg: '#F0F7FF',
          color: '#0155A3',
        };
      case 'morado':
        return {
          border: '#81586F',
          bg: '#F9F0F5',
          color: '#8F004C',
        };
      default:
        return {
          border: '#000000',
          bg: '#FFFFFF',
          color: '',
        };
    }
  }

  // formatAmount2(
  //   number: any,
  //   decimal: boolean = false,
  //   format: string = '1.2-2'
  // ) {
  //   // return `${this.detalleService?.detail?.currencySymbol} ${
  //   //   this.decimalPipe?.transform(number, '1.2-2', this.getLocaleID()) || ''
  //   // }`;
  //   if (decimal) {
  //     return `${this.detalleService?.detail?.currencySymbol}${
  //       this.decimalPipe?.transform(number, '1.0-2', this.getLocaleID()) || ''
  //     }`;
  //   }
  //   return `${
  //     this.decimalPipe?.transform(number, '1.2-2', this.getLocaleID()) || ''
  //   }`;
  // }
  public formatPublicSale(number: any) {
    return `${this.detalleService?.detail?.currencySymbol}${
      this.decimalPipe?.transform(
        Number(number),
        '1.0-0',
        this.getLocaleID()
      ) || ''
    }`;
  }
  public formatAmount(number: any, simbolo: boolean = true, decimal: boolean = true) {
    if (simbolo) {
      return `${this.detalleService?.detail?.currencySymbol}${
        this.decimalPipe?.transform(
          Number(number),
          decimal ? '1.2-2' : '1.0-0',
          this.getLocaleID()
        ) || ''
      }`;
    }
    return `${
      this.decimalPipe?.transform(number, decimal ? '1.2-2' : '1.0-0', this.getLocaleID()) || ''
    }`;
  }

  public formatAmountSimbolDecimal(number: number, params?: { simbol?: string, decimal?: boolean }) {
    const auxNumber = number || 0;
    const simbolo = params?.simbol ?? "";
    const decimal = params?.decimal ?? true;
    return `${simbolo ? simbolo : ''}${this.decimalPipe?.transform(auxNumber, decimal ? '1.2-2' : '1.0-0', this.getLocaleID())}`
  }

  private getLocaleID() {
    const countryCode =
      LocalStorageService.GetLocalStorage(StorageKeys.COUNTRY_CODE) || '';
    return 'es-' + countryCode.toUpperCase();
  }
  public get notError() {
    return true
  }

    FormatCampName(campaignUserAll: any) {
    // const campaignUserAll = this.profileService.periodsCampaigns;
    const campaignArray = campaignUserAll.map((item: any) => {
      const itemCampaign = item.split('_');
      const displayName = itemCampaign[0].replace('C0', 'C');
      const previousCampaign = campaignUserAll[1];
      return {
        displayName,
        key: item,
        flagCampaign:
          item === campaignUserAll[0]
            ? 'current'
            : item === previousCampaign
            ? 'previous'
            : 'previous_previous',
      };
    });
    return campaignArray;
  }
}
