import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { COMPONENT_REPORT } from "src/app/shared/utils/Constantes";

@Component({
    selector: 'app-redirect',
    templateUrl: './redirect.component.html',
    styleUrls: ['./redirect.component.scss']
})
export class RedirectComponent implements OnInit {

    constructor(private route: ActivatedRoute,
                public router: Router){
    }

    ngOnInit(){

       this.route.queryParams.subscribe((params: any) => {

        if(params['rm'] === undefined || params['rm']=== ""){
            this.router.navigate(['/id']);
        }else{

            var rm = params['rm'].trim().toUpperCase();

            var listaGP=[
                { tag : COMPONENT_REPORT.REPORTE_ESTATUS_PEDIDO,
                  url : "/grupo-personal/reportes#"
                },
                { tag : COMPONENT_REPORT.REPORTE_PROGRESO_GP,
                  url : "/grupo-personal/reportes#"
                },
                { tag : COMPONENT_REPORT.REPORTE_NUEVAS_CONSULT,
                  url : "/grupo-personal/reportes#"
                },
                { tag : COMPONENT_REPORT.REPORTE_ESTADO_CASOS,
                  url : "/grupo-personal/reportes#"
                },
                { tag : COMPONENT_REPORT.REPORTE_CEM_INDEPENDIENTES,
                  url : "/grupo-personal/reportes#"
                },
                { tag : COMPONENT_REPORT.REPORTE_DIRECTORIO,
                  url : "/grupo-personal/reportes#"
                },
                { tag : COMPONENT_REPORT.REPORTE_LISTA_CUMPLE,
                  url : "/grupo-personal/reportes#"
                },
                { tag : COMPONENT_REPORT.REPORTE_INCENTIVOS_GANAMAS,
                  url : "/grupo-personal/reportes#"
                },
                { tag : COMPONENT_REPORT.REPORTE_GANANCIA_ASPIRANTE,
                  url : "/grupo-personal/reportes#"
                },
                { tag : COMPONENT_REPORT.REPORTE_BONO_GANANCIA,
                  url : "/grupo-personal/reportes#"
                },
                { tag : COMPONENT_REPORT.REPORTE_DESEMPEÑO,
                  url : "/grupo-personal/reportes#"
                },
                { tag : COMPONENT_REPORT.REPORTE_ESTADISTICO_VARIABLE,
                  url : "/grupo-personal/reportes#"
                },
                { tag : COMPONENT_REPORT.REPORTE_DIR_EPAR,
                  url : "/grupo-personal/reportes#"
                },
                { tag : COMPONENT_REPORT.REPORTE_GESTIONGP_LIDERAZGO,
                  url : "/grupo-personal/reportes#"
                },
                { tag : COMPONENT_REPORT.REPORTE_IM_PAR,
                  url : "/grupo-personal/reportes#"
                },
            ];

            var listaCA=[
                { tag : COMPONENT_REPORT.COMPONENTE_DEUDA_ACTUAL,
                  url : "/mi-campanha-actual#"
                },
                { tag : COMPONENT_REPORT.COMPONENTE_IM,
                  url : "/mi-campanha-actual#"
                },
                { tag : COMPONENT_REPORT.COMPONENTE_GANANCIA,
                  url : "/mi-campanha-actual#"
                },
            ];

            var findTagGP = listaGP.find((x:any)=>x.tag==rm);

            if(findTagGP != undefined){
                this.router.navigateByUrl(findTagGP.url+findTagGP.tag);
            }

            var findTagCA = listaCA.find((x:any)=>x.tag==rm);

            if(findTagCA != undefined){
                this.router.navigateByUrl(findTagCA.url+findTagCA.tag);
            }

            if(findTagGP == undefined && findTagCA == undefined)
            {
                this.router.navigate(['/id']);
            }

        }
       });

    }

}