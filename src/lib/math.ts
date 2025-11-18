export class Vertex {
  x: number;
  y: number;
  z: number;

  constructor(x: number, y: number, z: number) {
    this.x = x;
    this.y = y;
    this.z = z;
  }

  multiply(vertex: Vertex): Vertex {
    return new Vertex(this.x * vertex.x, this.y * vertex.y, this.z * vertex.z);
  }
}

export class Matrix {
  values: number[][];

  constructor(values: number[][]) {
    this.values = values;
  }

  multiply(other: Matrix): Matrix {
    if (this.values[0].length !== other.values.length) {
      throw new Error("Incompatible matrix sizes for multiplication");
    }

    const N = this.values.length;
    const M = this.values[0].length;
    const P = other.values[0].length;

    const result: number[][] = Array.from({ length: N }, () =>
      Array(P).fill(0)
    );

    for (let i = 0; i < N; i++) {
      for (let j = 0; j < P; j++) {
        let sum = 0;
        for (let k = 0; k < M; k++) {
          sum += this.values[i][k] * other.values[k][j];
        }
        result[i][j] = sum;
      }
    }
    return new Matrix(result);
  }

  transform(vertex: Vertex): Vertex {
    const matrix = this.multiply(
      new Matrix([[vertex.x], [vertex.y], [vertex.z]])
    );

    return new Vertex(
      matrix.values[0][0],
      matrix.values[1][0],
      matrix.values[2][0]
    );
  }
}

export const project = () =>
  new Matrix([
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
  ]);

export const projectPerspective = (d: number) =>
  new Matrix([
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1 / d],
  ]);

export const rotateX = (angle: number) => {
  return new Matrix([
    [1, 0, 0],
    [0, Math.cos(angle), -Math.sin(angle)],
    [0, Math.sin(angle), Math.cos(angle)],
  ]);
};

export const rotateY = (angle: number) => {
  return new Matrix([
    [Math.cos(angle), 0, Math.sin(angle)],
    [0, 1, 0],
    [-Math.sin(angle), 0, Math.cos(angle)],
  ]);
};

export const rotateZ = (angle: number) => {
  return new Matrix([
    [Math.cos(angle), -Math.sin(angle), 0],
    [Math.sin(angle), Math.cos(angle), 0],
    [0, 0, 1],
  ]);
};
