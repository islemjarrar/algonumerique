import React, { useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { Matrix, Vector, solveSystem, isBandMatrix ,generateSymmetricPositiveDefiniteMatrix,generateVector,saveMatrixToFile} from '../utils/matrixOperations';

function Calculator() {
  const [size, setSize] = useState<number>(3);
  const [matrix, setMatrix] = useState<Matrix>(Array.from({ length: 3 }, () => Array(3).fill(0)));
  const [vector, setVector] = useState<Vector>(Array(3).fill(0));
  const [solution, setSolution] = useState<{ L: Matrix; y: Vector; x: Vector } | null>(null);
  const [error, setError] = useState<string>('');
  const [matrixType, setMatrixType] = useState<'dense' | 'band'>('dense');
  const [bandwidth, setBandwidth] = useState<number>(1); // Default bandwidth for band matrix

  const handleSizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newSize = parseInt(e.target.value);
  
    if (newSize > 0 && newSize <= 10) {
      // Cas où la taille est entre 2 et 10
      setSize(newSize);
      setMatrix(Array.from({ length: newSize }, () => Array(newSize).fill(0)));
      setVector(Array(newSize).fill(0));
      setSolution(null);
      setError('');
    } else if (newSize > 10 && newSize <= 100) {
      // Cas où la taille est entre 11 et 100
      const generatedMatrix = generateSymmetricPositiveDefiniteMatrix(newSize);
      const generatedVector = generateVector(newSize);
  
      // Enregistrer la matrice et le vecteur dans un fichier texte
      saveMatrixToFile(generatedMatrix, generatedVector, newSize);
      
      setSize(newSize);
      setSolution(null);
      setError('');
      alert(`Une matrice symétrique définie positive de taille ${newSize} a été générée et enregistrée dans un fichier !`);
    } else {
      setError('Veuillez entrer une taille de matrice entre 2 et 100.');
    }
  };
  
  

  const handleMatrixChange = (row: number, col: number, value: string) => {
    const newMatrix = matrix.map((r, i) =>
      i === row ? r.map((c, j) => j === col ? Number(value) : c) : r
    );
    setMatrix(newMatrix);
    setSolution(null);
  };

  const handleVectorChange = (index: number, value: string) => {
    const newVector = vector.map((v, i) => i === index ? Number(value) : v);
    setVector(newVector);
    setSolution(null);
  };

  const handleSolve = () => {
    try {
      const result = solveSystem(matrix, vector);
      setSolution(result);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setSolution(null);
    }
  };

  const handleMatrixTypeChange = (type: 'dense' | 'band') => {
    setMatrixType(type);
    setSolution(null);
    setError('');
  };

  const handleCheckBandMatrix = () => {
    const isBand = isBandMatrix(matrix, bandwidth);
    if (isBand) {
      setError('La matrice est une matrice bande');
    } else {
      setError('La matrice n\'est pas une matrice bande');
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-gradient-to-b from-gray-100 via-white to-gray-200 p-8 rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Méthode de Cholesky</h1>
      
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-600 mb-2">
          Taille de matrice (2-10):
        </label>
        <input
          type="number"
          min="2"
          max="10"
          value={size}
          onChange={handleSizeChange}
          className="w-24 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-gray-500 focus:border-gray-500"
        />
      </div>

      <div className="mb-6 flex space-x-4">
        <button
          onClick={() => handleMatrixTypeChange('dense')}
          className={`px-4 py-2 bg-blue-500 text-white rounded-md ${matrixType === 'dense' ? 'bg-blue-700' : ''}`}
        >
          Dense
        </button>
        <button
          onClick={() => handleMatrixTypeChange('band')}
          className={`px-4 py-2 bg-pink-500 text-white rounded-md ${matrixType === 'band' ? 'bg-green-700' : ''}`}
        >
          Bande
        </button>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Matrice A:</h2>
        <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}>
          {matrix.map((row, i) =>
            row.map((val, j) => (
              <input
                key={`${i}-${j}`}
                type="number"
                value={val}
                onChange={(e) => handleMatrixChange(i, j, e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-gray-500 focus:border-gray-500"
              />
            ))
          )}
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Vecteur b:</h2>
        <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}>
          {vector.map((val, i) => (
            <input
              key={i}
              type="number"
              value={val}
              onChange={(e) => handleVectorChange(i, e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-gray-500 focus:border-gray-500"
            />
          ))}
        </div>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md flex items-center">
          <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
          <span className="text-red-700">{error}</span>
        </div>
      )}

      <button
        onClick={handleSolve}
        className="w-full md:w-auto px-6 py-3 bg-gray-500 text-white rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
      >
        Résolution du système
      </button>

      <button
        onClick={handleCheckBandMatrix}
        className="w-full md:w-auto px-6 py-3 bg-gray-300 text-white rounded-md hover:bg-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 mt-4"
      >
        Vérifier si la matrice est bande
      </button>

      {solution && (
        <div className="mt-8 space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Décomposition de Cholesky (L):</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <tbody>
                  {solution.L.map((row, i) => (
                    <tr key={i}>
                      {row.map((val, j) => (
                        <td key={j} className="px-3 py-2 text-right">
                          {val.toFixed(4)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Solution x:</h3>
            <div className="grid gap-4 md:grid-cols-2">
              {solution.x.map((val, i) => (
                <div key={i} className="p-3 bg-gray-50 rounded-md">
                  x<sub>{i + 1}</sub> = {val.toFixed(4)}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Calculator;
