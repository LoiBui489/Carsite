export interface ResponseModel<T> {
  message: string;
  status: string;
  data: T | T[];
}
