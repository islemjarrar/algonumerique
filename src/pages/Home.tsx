import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator, ArrowRight } from 'lucide-react';

function Home() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-gradient-to-b from-gray-100 via-white to-gray-200">
      <div className="max-w-4xl mx-auto px-4 py-16 text-center shadow-lg rounded-lg bg-white/80 backdrop-blur-sm">
        {/* Icône animée */}
        <Calculator className="h-16 w-16 mx-auto mb-8 text-pink-300 animate-bounce" />
        
        {/* Titre principal */}
        <h1 className="text-5xl font-extrabold text-gray-700 mb-6">
          Résolution des Systèmes Linéaires
        </h1>
        
        {/* Texte de description */}
        <p className="text-xl text-gray-500 mb-12 max-w-2xl mx-auto">
          Résolvez des systèmes linéaires de manière efficace en utilisant la méthode de décomposition de Cholesky. Parfait pour les matrices symétriques définies positives.
        </p>
        
        {/* Boutons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/calculator"
            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-pink-200 hover:bg-gray-600 transition-all transform hover:scale-105 shadow-md"
          >
            Commencez
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
          
          <Link
            to="/help"
            className="inline-flex items-center justify-center px-8 py-3 border border-pink-300 text-base font-medium rounded-full text-gray-600 bg-white hover:bg-gray-50 transition-all transform hover:scale-105 shadow-md"
          >
            En savoir plus
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
