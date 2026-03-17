// Global type definitions

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export type Status = 'idle' | 'loading' | 'success' | 'error';
