import { Component, inject, input, OnInit, output, signal } from "@angular/core";
import { ParametersService } from "../../services/parameters.service";
import { Location } from '@angular/common';
// import { AuthService } from "src/app/modules/auth/auth.service";
import { ParametersKeys, StorageKeys } from "../../utils/Constantes";
import { IconComponent } from "../../standalone/icon/icon.component";

@Component({
  selector: 'app-go-report',
  imports: [IconComponent],
  templateUrl: './go-report.component.html',
  styleUrls: ['./go-report.component.scss'],
  standalone: true
})

export class GoReportComponent implements OnInit {
  private readonly parametersService = inject(ParametersService);
  private readonly location = inject(Location);
  // private readonly authService = inject(AuthService);

  isIconChevron = input(false);
  labelHTML = input("");
  originComponent = input("");
  rank = input(0);
  onShowReport = output<boolean>();
  
  showOption = signal(false);

  ngOnInit(): void {
    const parameters: any = this.parametersService.parameters || [];
    // let isPeruCountryTEC = this.authService.isPeruCountryTEC();
    // let showOnlyPeru = StorageKeys.SHOW_ONLY_PERU_FLAG;
    // let flagViewOnlyPeru = isPeruCountryTEC && showOnlyPeru;

    if (
      parameters.find((x: any) => x.key == this.originComponent())?.valueString && 
      // flagViewOnlyPeru &&
      (this.originComponent() != ParametersKeys.CONF_COMPONENT_REPORT_APP_GANANCIA || (this.originComponent() == ParametersKeys.CONF_COMPONENT_REPORT_APP_GANANCIA && this.rank() >= StorageKeys.RANK_DIR_JNR))
    ) {
      this.showOption.set(true);
      this.onShowReport.emit(true);
    } else {
      this.onShowReport.emit(false);
    }
  }

  goReport() {
    const parameters: any = this.parametersService.parameters || [];
    let url = parameters.find((x: any) => x.key == this.originComponent())?.valueString
    if (url) {
      url = url.replace('{app-component}', this.location.path());
      let link = document.createElement('a');
      link.href = url;
      link.click();
      window.URL.revokeObjectURL(url);
      link.remove();
    }
  }
}