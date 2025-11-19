// pages/UserProfile.tsx
import PageBreadcrumb from "../components/common/PageBreadCrumb";
import UserMetaCard from "../components/UserProfile/UserMetaCard";
import UserInfoCard from "../components/UserProfile/UserInfoCard";
import PageMeta from "../components/common/PageMeta";
import { useUserProfile } from "../hooks/useUserProfile";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { isAuthenticated } from "../services/authService";

export default function UserProfile() {
  const { user, loading, error, updating, updateUserProfile } = useUserProfile();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login");
    }
  }, [navigate]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-gray-300 rounded-full border-t-blue-600 animate-spin"></div>
          <p className="text-gray-600 dark:text-gray-400">Chargement du profil...</p>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="max-w-md p-6 text-center bg-white border border-gray-200 rounded-2xl dark:bg-gray-900 dark:border-gray-800">
          <svg
            className="w-16 h-16 mx-auto mb-4 text-red-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <h3 className="mb-2 text-lg font-semibold text-gray-800 dark:text-white">
            Erreur de chargement
          </h3>
          <p className="mb-4 text-gray-600 dark:text-gray-400">
            {error || "Impossible de charger le profil"}
          </p>
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-full hover:bg-blue-700"
          >
            Retour à l'accueil
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <PageMeta
        title="Mon Profil | Dashboard"
        description="Gérez vos informations personnelles et vos paramètres"
      />
      <PageBreadcrumb pageTitle="Mon Profil" />
      
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] lg:p-6">
        <h3 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-7">
          Profil Utilisateur
        </h3>
        
        <div className="space-y-6">
          <UserMetaCard 
            user={user} 
            onUpdate={updateUserProfile} 
            updating={updating}
          />
          <UserInfoCard 
            user={user} 
            onUpdate={updateUserProfile} 
            updating={updating}
          />
        </div>
      </div>
    </>
  );
}