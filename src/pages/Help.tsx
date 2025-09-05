import React from 'react';
import { BookOpen, Youtube, FileText } from 'lucide-react';

function Help() {
  const resources = [
    {
      title: "Comprendre la décomposition de Cholesky",
      description: "Apprenez les bases mathématiques de la méthode de décomposition de Cholesky.",
      url: "https://www.math.univ-paris13.fr/~cuvelier/docs/Enseignements/Energetique_App/AnaNumI/15-16/AlgoNumerique_06avril16.pdf",
      icon: BookOpen
    },
    {
      title: "Tutoriel vidéo sur les systèmes linéaires",
      description: "Regardez une explication vidéo complète sur la résolution des systèmes linéaires.",
      url: "https://www.youtube.com/watch?v=84BUYOIDfNg",
      icon: Youtube
    },
    {
      title: "Documentation sur les méthodes itératives",
      description: "Explorez différentes méthodes itératives pour résoudre des systèmes linéaires.",
      url: "https://www.bibmath.net/ressources/index.php?action=affiche&quoi=mathsup/cours/systemelineaire.html",
      icon: FileText
    }
  ];

  return (
    <div className="max-w-4xl mx-auto py-12 px-6 bg-gray-50 rounded-lg shadow-xl">
      <h1 className="text-4xl font-semibold text-gray-800 text-center mb-10">Aide et Ressources</h1>

      <div className="prose max-w-none mb-10 text-gray-700">
        <h2 className="text-3xl font-semibold text-grey-50 mb-6">Cholesky Decomposition</h2>
        <p className="text-lg leading-relaxed mb-6">
          La décomposition de Cholesky est une méthode permettant de résoudre des systèmes d'équations linéaires lorsque la matrice est symétrique et définie positive. 
          Elle décompose la matrice A en le produit d'une matrice triangulaire inférieure L et de sa transposée : A = LL<sup>T</sup>.
        </p>

        <h3 className="text-2xl font-semibold text-grey-20 mb-4">Quand utiliser la décomposition de Cholesky</h3>
        <ul className="list-disc pl-5 text-gray-600">
          <li>La matrice doit être symétrique (a<sub>ij</sub> = a<sub>ji</sub>)</li>
          <li>La matrice doit être définie positive</li>
          <li>Tous les éléments diagonaux doivent être positifs</li>
        </ul>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {resources.map((resource, index) => {
          const Icon = resource.icon;
          return (
            <a
              key={index}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-105"
            >
              <Icon className="h-10 w-10 text-pink-500 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{resource.title}</h3>
              <p className="text-gray-600">{resource.description}</p>
            </a>
          );
        })}
      </div>
    </div>
  );
}

export default Help;
