// components/home/CTASection.tsx
import { Link } from "react-router-dom";

export default function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-brand-600 via-purple-600 to-pink-600 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
          Prêt à Transformer Votre Gestion Documentaire ?
        </h2>
        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
          Commencez gratuitement dès aujourd'hui. Aucune carte de crédit requise. Configuration en 2 minutes.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/signup"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-brand-700 transition-all duration-300 bg-white rounded-full hover:bg-gray-100 hover:shadow-2xl hover:scale-105"
          >
            Essai Gratuit 30 Jours
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>

          <Link
            to="/signin"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white transition-all duration-300 bg-white/20 backdrop-blur-sm border-2 border-white rounded-full hover:bg-white/30 hover:shadow-2xl hover:scale-105"
          >
            Demander une Démo
          </Link>
        </div>

        <p className="mt-8 text-sm text-white/80">
          ✨ Rejoignez plus de 10,000 utilisateurs satisfaits
        </p>
      </div>
    </section>
  );
}