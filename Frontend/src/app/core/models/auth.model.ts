export interface LoginRequest {
  userName: string;
  password: string;
}

export interface RegisterRequest {
  userName: string;
  password: string;
  roleId: number;
}

export interface AuthResponse {
  token: string;
}
