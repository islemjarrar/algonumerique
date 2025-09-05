export type Matrix = number[][];
export type Vector = number[];

export function createMatrix(size: number): Matrix {
  return Array.from({ length: size }, () => Array(size).fill(0));
}

export function isSymmetric(matrix: Matrix): boolean {
  const n = matrix.length;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (Math.abs(matrix[i][j] - matrix[j][i]) > 1e-10) {
        return false;
      }
    }
  }
  return true;
}

export function choleskyDecomposition(matrix: Matrix): Matrix {
  const n = matrix.length;
  const L = createMatrix(n);

  for (let i = 0; i < n; i++) {
    for (let j = 0; j <= i; j++) {
      let sum = 0;
      
      if (j === i) {
        for (let k = 0; k < j; k++) {
          sum += L[j][k] * L[j][k];
        }
        if (matrix[j][j] - sum <= 0) {
          throw new Error('Matrix is not positive definite');
        }
        L[j][j] = Math.sqrt(matrix[j][j] - sum);
      } else {
        for (let k = 0; k < j; k++) {
          sum += L[i][k] * L[j][k];
        }
        L[i][j] = (matrix[i][j] - sum) / L[j][j];
      }
    }
  }

  return L;
}

export function forwardSubstitution(L: Matrix, b: Vector): Vector {
  const n = L.length;
  const y = new Array(n).fill(0);

  for (let i = 0; i < n; i++) {
    let sum = 0;
    for (let j = 0; j < i; j++) {
      sum += L[i][j] * y[j];
    }
    y[i] = (b[i] - sum) / L[i][i];
  }

  return y;
}

export function backwardSubstitution(Lt: Matrix, y: Vector): Vector {
  const n = Lt.length;
  const x = new Array(n).fill(0);

  for (let i = n - 1; i >= 0; i--) {
    let sum = 0;
    for (let j = i + 1; j < n; j++) {
      sum += Lt[i][j] * x[j];
    }
    x[i] = (y[i] - sum) / Lt[i][i];
  }

  return x;
}

export function transpose(matrix: Matrix): Matrix {
  return matrix.map((row, i) => 
    row.map((_, j) => matrix[j][i])
  );
}

export function solveSystem(matrix: Matrix, b: Vector): {
  L: Matrix;
  y: Vector;
  x: Vector;
} {
  if (!isSymmetric(matrix)) {
    throw new Error('Matrix is not symmetric');
  }

  const L = choleskyDecomposition(matrix);
  const y = forwardSubstitution(L, b);
  const Lt = transpose(L);
  const x = backwardSubstitution(Lt, y);
  
  return { L, y, x };
}

export function isBandMatrix(matrix: Matrix, bandwidth: number): boolean {
  const n = matrix.length;
  
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      // Vérifier si l'élément est en dehors de la bande
      if (Math.abs(i - j) > bandwidth) {
        if (matrix[i][j] !== 0) {
          return false; // Si l'élément en dehors de la bande est non nul, la matrice n'est pas une matrice bande
        }
      }
    }
  }
  return true; // La matrice est une matrice bande
}
// Génération d'une matrice aléatoire symétrique et définie positive
export function generateSymmetricPositiveDefiniteMatrix(size: number): Matrix {
  const A = createMatrix(size);

  // Remplir la matrice A avec des valeurs aléatoires
  for (let i = 0; i < size; i++) {
    for (let j = i; j < size; j++) {
      const value = Math.random() * 10;
      A[i][j] = value;
      A[j][i] = value; // Symétrie
    }
  }

  // Transformer A en une matrice symétrique définie positive
  const B = createMatrix(size);
  for (let i = 0; i < size; i++) {
    for (let j = 0; j <= i; j++) {
      let sum = 0;
      for (let k = 0; k < size; k++) {
        sum += A[i][k] * A[j][k];
      }
      B[i][j] = sum;
      B[j][i] = sum; // Symétrie
    }
  }

  // Ajouter une petite valeur positive sur la diagonale pour garantir que la matrice soit définie positive
  for (let i = 0; i < size; i++) {
    B[i][i] += size;
  }

  return B;
}

// Générer un vecteur aléatoire
export function generateVector(size: number): Vector {
  return Array.from({ length: size }, () => Math.random() * 10);
}
export const saveMatrixToFile = (matrix: number[][], vector: number[], size: number) => {
  let fileContent = `Matrice Symétrique Définie Positive de taille ${size} x ${size}:\n\n`;
  
  // Ajouter la matrice
  matrix.forEach((row, i) => {
    fileContent += row.join(' ') + '\n';
  });

  // Ajouter le vecteur
  fileContent += `\nVecteur:\n`;
  fileContent += vector.join(' ') + '\n';

  // Créer un objet Blob pour le fichier texte
  const blob = new Blob([fileContent], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);

  // Créer un lien pour télécharger le fichier
  const link = document.createElement('a');
  link.href = url;
  link.download = `matrice_${size}x${size}.txt`;
  link.click();

  // Libérer l'objet URL
  URL.revokeObjectURL(url);
};


