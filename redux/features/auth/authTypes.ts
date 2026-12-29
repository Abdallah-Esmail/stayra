export interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
}

export interface AuthResponse {
  message: string;
  token?: string;
  data?: {
    user: User;
  };
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupCredentials {
  name: string;
  email: string;
  password: string;
}

export interface VerifyResetCodeCredentials {
  email: string;
  resetCode: string;
}

export interface ResetPasswordCredentials {
  email: string;
  newPassword: string;
}
