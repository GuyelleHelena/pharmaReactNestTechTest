export interface ApiResponse<T> {
  statusCode: number;
  message: string;
  data?: T | T[] | null;
  error?: string;
}
