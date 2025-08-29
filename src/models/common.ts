export type Payload = { [key: string]: number | string | Date | object | null };

export interface PageServerResponse<T> {
  total: number;
  skip: number;
  limit: number;
  products: T;
}
