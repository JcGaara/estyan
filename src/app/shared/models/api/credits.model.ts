export const STATUS_ID_CREDIT = {
  APROBADO: 'aprobado',
  CERRADO: 'cerrado',
  RETENDIO: 'retenido',
  CANCELADO: 'cancelado',
  RECHAZADO: 'rechazada',
  NO_SOLICITADO: '',
} as const;

export type StatusiDCredit = typeof STATUS_ID_CREDIT[keyof typeof STATUS_ID_CREDIT];