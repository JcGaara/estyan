// Constantes agrupadas de rutas de la aplicación
export const CONSTANT_NAVIGATION = {
    INICIO: {
      HOME: "",
      REACTIVAR: "reactivar",
      DEUDAS: "deudas",
      RETENER: "retener",
      ACTIVAS: "activas",
      DEUDA_VENCIDA: "deuda-vencida",
      SIN_PRIMER_PEDIDO: "sin-primer-pedido",
      FENIX: "fenix",
      FENIX_DETALLE: "fenix/detalle/:code",
      INCORPORABLE: "incorporable",
      INICIO_GANADOR: "inicio-ganador",
      MEJORA_TU_IM: "mejora-tu-im",
      INCORPORABLE_DETALLE: "incorporable/detalle/:code",
      CARDNAME_DETALLE: ":cardname/detalle/:code",
      GANADOR_INFORMATIVO: "inicio-ganador-informativo"
    },
    CAMPANHA: {
      HOME: "",
      INCORPORA_Y_GANA: "incorpora-y-gana",
      BOLETIN: "incorpora-y-gana/boletin",
      MEDIOS_PAGO: "incorpora-y-gana/boletin/medios-pago"
    },
    GRUPO: {
      HOME: "",
      DETALLE: "detalle/:code",
      LEYENDA: "leyenda"
    },
    PERFIL: {
      HOME: "",
      EDITAR: "editar",
      EDITAR_DIRECCION: "editar-direccion",
      EDITAR_CELULAR: "editar-celular",
      EDITAR_RECOMENDANTE: "editar-recomendante"
    },
    CONSULTORAS: {
      HOME: "",
      DETALLE: "detalle/:code",
      DETALLE_FROM: "detalle/:code/:from",
      DETALLE_CARDNAME: "detalle/:code/:from/:cardName",
      CALCULO_IM: "calculo-im"
    },
    PEDIDOS: {
      HOME: "",
      REPORTE: "reporte-de-pedidos"
    }
  } as const;
   


export const CONSTANT_PATHS_APP_INTERNA = {
      "HOME": "inicio",
      "SEGU": "mi-campanha-actual", 
      "MPED": "mis-pedidos",
      "GPER": "grupo-personal",
      "CONT": "contactanos",
      "INYG": "mi-campanha-actual/incorpora-y-gana"
  }