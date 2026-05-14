export interface RespuestaCorrectaBase<T> {
  code: string;
  data: T;
  errors?: Error[];
  transactionId: string;
  countryCode?: string;
}
