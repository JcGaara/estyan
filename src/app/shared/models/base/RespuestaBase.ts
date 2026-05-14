
export interface RespuestaBase<T> {

    Code:string;
    Data: T;
    Errors: Error[];
    TransactionId: string;

//   idOperacion: string;
//   mensaje: string;
//   codigo: string;
//   exito: boolean;
//   detalles: string[];
}

interface Error {
    code: string;
    message: string;
}

// export interface RespuestaBaseLista<T> extends RespuestaBase<T> {
//   Data: RespuestaPaginada<T>;
// }

// export interface RespuestaBaseDetalle<T> extends RespuestaBase<T> {
//   data: T;
// }

// export interface RespuestaBaseRegistro<T> extends RespuestaBase<T> {
//   data: number;
// }

// export interface RespuestaBaseEliminacion<T> extends RespuestaBase<T> {
//   data: string;
// }


