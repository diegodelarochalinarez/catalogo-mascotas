export interface ApiResponse<T> {
  estatus: string;
  mensaje: string;
  contenido: T;
}