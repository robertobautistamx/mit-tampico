import { LoginResponse } from '../interfaces/login/login';
import { apiRequest } from './httpClient';

export async function loginRequest(email: string, password: string): Promise<LoginResponse> {
  return apiRequest<LoginResponse>(
    '/api/v1/usuarios/login',
    {
      method: 'POST',
      body: JSON.stringify({ email: email.trim(), password }),
    },
    'login.invalidCredentials',
  );
}
