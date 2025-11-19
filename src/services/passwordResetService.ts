// src/services/passwordResetService.ts
import axios, { AxiosError } from "axios";

const API_URL = "http://localhost:8000/accounts";

export interface RequestResetData {
  email: string;
}

export interface ResetPasswordData {
  token: string;
  new_password: string;
  confirm_password: string;
}

export interface ApiError {
  error: string;
  details?: string;
}

// Demander un lien de réinitialisation
export const requestPasswordReset = async (data: RequestResetData): Promise<{ message: string }> => {
  try {
    const response = await axios.post<{ message: string }>(`${API_URL}/password-reset/request/`, data);
    return response.data;
  } catch (error) {
    const err = error as AxiosError<ApiError>;
    throw err.response?.data || { error: "Erreur lors de l'envoi du lien de réinitialisation" };
  }
};

// Valider le token de réinitialisation
export const validateResetToken = async (token: string): Promise<{ valid: boolean }> => {
  try {
    const response = await axios.get<{ valid: boolean }>(`${API_URL}/password-reset/validate/${token}/`);
    return response.data;
  } catch (error) {
    const err = error as AxiosError<ApiError>;
    throw err.response?.data || { error: "Token invalide ou expiré" };
  }
};

// Réinitialiser le mot de passe
export const resetPassword = async (data: ResetPasswordData): Promise<{ message: string }> => {
  try {
    const response = await axios.post<{ message: string }>(`${API_URL}/password-reset/confirm/`, data);
    return response.data;
  } catch (error) {
    const err = error as AxiosError<ApiError>;
    throw err.response?.data || { error: "Erreur lors de la réinitialisation du mot de passe" };
  }
};