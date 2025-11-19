// services/authService.ts
import axios, { AxiosError } from "axios";

const API_URL = "http://localhost:8000/accounts";

export interface AuthResponse {
  token: string;
  user: {
    id: number;
    email: string;
    name?: string;
    role?: string;
    image?: string;
  };
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name?: string;
  role?: string;
  image?: File | null;
}

// Login utilisateur
export const login = async (data: LoginData): Promise<AuthResponse> => {
  try {
    const response = await axios.post<AuthResponse>(`${API_URL}/login/`, data);
    
    if (response.data.token) {
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
    }
    
    return response.data;
  } catch (error) {
    const err = error as AxiosError<{ error: string }>;
    throw err.response?.data || { error: "Erreur lors de la connexion" };
  }
};

// Déconnexion
export const logout = (): void => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

// Register utilisateur avec support d'image
export const register = async (data: RegisterData): Promise<AuthResponse> => {
  try {
    // Créer un FormData pour supporter l'upload de fichier
    const formData = new FormData();
    
    formData.append("email", data.email);
    formData.append("password", data.password);
    
    if (data.name) {
      formData.append("name", data.name);
    }
    
    if (data.role) {
      formData.append("role", data.role);
    }
    
    // Ajouter l'image si elle existe
    if (data.image) {
      formData.append("image", data.image);
    }

    const response = await axios.post<AuthResponse>(`${API_URL}/register/`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    
    return response.data;
  } catch (error) {
    const err = error as AxiosError<{ error: string }>;
    throw err.response?.data || { error: "Erreur lors de l'inscription" };
  }
};

// Récupérer le user connecté
export const getCurrentUser = (): AuthResponse['user'] | null => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

// Vérifier si l'utilisateur est authentifié
export const isAuthenticated = (): boolean => {
  const token = localStorage.getItem("token");
  return !!token;
};

// Récupérer le token
export const getToken = (): string | null => {
  return localStorage.getItem("token");
};