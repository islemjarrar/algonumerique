import React from 'react';
import i1 from '../assets/i5.jpg';
import i2 from '../assets/i6.jpg';
import i3 from '../assets/i7.jpg';
import { Users, BookOpen, Code } from 'lucide-react';

function About() {
  const team = [
    {
      name: "Dr. Sirine Marrakchi",
      role: "Docteur en Informatique",
      description: "Enseignante de l'Algorithmes Numériques",
      image: i1
    },
    {
      name: "Islem Jarrar",
      role: "Étudiante",
      description: "1ère année, cycle ingénieur",
      image: i2
    },
    {
      name: "Ghofrane Kenzizi",
      role: "Étudiante",
      description: "1ère année, cycle ingénieur",
      image: i3
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 bg-gray-50">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-semibold text-gray-900 mb-4">À propos de notre projet</h1>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          Nous sommes deux étudiantes passionnées par les algorithmes numériques et l'analyse de données. 
          Notre projet vise à explorer les méthodes itératives et la méthode de Cholesky pour résoudre 
          des systèmes linéaires complexes. Nous avons collaboré sous la supervision de notre professeur, 
          Dr. Sirine Marrakchi, pour réaliser ce projet.
        </p>
      </div>

      {/* Cards Section */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
        <div className="block p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-105">
          <Users className="h-12 w-12 text-pink-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Collaborative</h2>
          <p className="text-gray-600">
            Construit par une équipe d'étudiants passionnés
          </p>
        </div>
        
        <div className="block p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-105">
          <BookOpen className="h-12 w-12 text-pink-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Éducatif</h2>
          <p className="text-gray-600">
            Conçu pour aider à comprendre les méthodes numériques
          </p>
        </div>
        
        <div className="block p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-105">
          <Code className="h-12 w-12 text-pink-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Open Source</h2>
          <p className="text-gray-600">
            Construit avec des technologies web modernes
          </p>
        </div>
      </div>

      {/* Team Section */}
      <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">Notre Équipe</h2>
      
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {team.map((member, index) => (
          <div key={index} className="text-center bg-white rounded-lg shadow-md hover:shadow-xl transform transition duration-500 hover:scale-105 hover:animate-bounce p-6">
            <img
              src={member.image}
              alt={member.name}
              className="w-40 h-40 rounded-full mx-auto mb-4 object-cover border-4 border-indigo-100"
            />
            <h3 className="text-xl font-semibold text-gray-900">{member.name}</h3>
            <p className="text-indigo-600 mb-2">{member.role}</p>
            <p className="text-gray-600">{member.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About;
