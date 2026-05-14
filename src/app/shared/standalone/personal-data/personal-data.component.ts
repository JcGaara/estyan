import { CommonModule } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { DetalleService } from '../../services/detalle.service';
import { TranslateService } from '@ngx-translate/core';
import dayjs from 'dayjs';
import { NgxTranslateModule } from 'src/app/modules/translate/translate.module';
import { IconComponent } from '../icon/icon.component';
import { DataLayerService } from '../../services/data-layer.service';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { firstValueFrom } from 'rxjs';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { ProfileService } from 'src/app/modules/layout/profile.service';

@Component({
  selector: 'ynb-personal-data',
  imports: [CommonModule, NgxTranslateModule, IconComponent],
  templateUrl: './personal-data.component.html',
  styleUrl: './personal-data.component.scss',
  standalone: true,
})
export class PersonalDataComponent {
  mobile = input<string>('');
  inData = input<any>({});

  detalleService = inject(DetalleService);
  translateService = inject(TranslateService);
  dataLayerService = inject(DataLayerService);
  authService = inject(AuthService);
  profileService = inject(ProfileService);

  auxMobile = computed(() => this.mobile() || "");

  getMobile = computed(() => {
    let mobile = this.auxMobile().replace('+', '');
    if (this.inData()?.currencyCode == 'PEN') {
      let prefix = mobile.slice(0, 2);
      return mobile = prefix + ' ' + mobile.slice(2);
    } else {
      let prefix = mobile.slice(0, 3);
      return mobile = prefix + ' ' + mobile.slice(3);

    }
  })

  birthday = computed(() => {
    let birthday = this.inData()?.birthday;
    if (!birthday) return '';

    let dateBirthday = dayjs(birthday, 'YYYY-MM-DD');
    let numberMonth = dateBirthday.format('M');
    let day = dateBirthday.format('D');

    let result = '';
    this.translateService.get('month.' + numberMonth, {}).subscribe((e) => {
      let params = { day: day, month: e };
      this.translateService.get('home.bubbles.datosPersonales.dateBirthday', params).subscribe((m) => { result = m; });
    });
    return result;
  })
  address = computed(() => this.inData()?.address);
  sponsorName = computed(() => this.inData()?.sponsorName);
  sponsorCode = computed(() => this.inData()?.sponsorCode);

  sendEventContactarWhatsApp(event: Event) {
    event.preventDefault();
    if (this.authService.getUserCode() != this.sponsorCode() && !this.authService.isStaff()) {
      this.dataLayerService.logEventCardWhts(
        'event_click_whatsapp',
        'Contactar_Whatsapp',
        this.inData()?.sponsorMobile,
        this.sponsorName(),
        '/Datos_Personales',
        this.sponsorCode(),
      );

      this.getWhatsAppMessage();
    }
  }

  async getWhatsAppMessage() {
    this.dataLayerService.logEventCardWhts(
      'event_click_whatsapp',
      'Contactar_Whatsapp',
      this.inData()?.sponsorMobile,
      this.sponsorName(),
      '/Datos_Personales',
      this.sponsorCode(),
    );

    if (this.authService.isStaff()) return;

    let whatAppText = '';
    let params = {
      name: this.sponsorName(),
    };
    let requestDataPost = this.translateService.get('home.bubbles.datosPersonales.whatsAppText', params);
    let post: any = await firstValueFrom(requestDataPost);

    whatAppText += post;

    let url = StorageKeys.getWhatAppLink(this.inData()?.sponsorMobile, whatAppText);

    if (url) {
      let link = document.createElement('a');
      CommonUtils.handleClickRedirect(link, url);
      window.URL.revokeObjectURL(url);
      link.remove();
    }
  }

  openGoogleMap($event: Event) {
    $event.preventDefault();

    let contentPage: any = this.dataLayerService.logEventBubbleContentPage(
      this.detalleService.from,
      this.detalleService.cardName,
      this.detalleService.name,
    );
    this.dataLayerService.logEventSeeMap(
      'event_click_ver_mapa',
      'Ver_Mapa',
      contentPage,
      this.inData()?.code,
      this.detalleService.name,
    );

    let address = this.address();
    let lat = this.inData()?.latitude;
    let lon = this.inData()?.longitude;

    if (address != null || address != undefined)
      address = address.replaceAll(' ', '+');

    let latlon = lat + '%2C' + lon;

    if (
      navigator.platform.indexOf('iPhone') != -1 ||
      navigator.platform.indexOf('iPod') != -1 ||
      navigator.platform.indexOf('iPad') != -1
    ) {
      if ((lat == null && lon == null) || (lat == 0 && lon == 0))
        window.open(
          'maps://www.google.com/maps/search/?api=1&query=' + address,
        );
      else
        window.open('maps://www.google.com/maps/search/?api=1&query=' + latlon);
    } else {
      if ((lat == null && lon == null) || (lat == 0 && lon == 0))
        window.open(
          'https://www.google.com/maps/search/?api=1&query=' + address,
        );
      else
        window.open(
          'https://www.google.com/maps/search/?api=1&query=' + latlon,
        );
    }
  }
}
