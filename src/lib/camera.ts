import { rotateX, rotateY, Vertex } from "./math";

export class Camera {
  x: number;
  y: number;
  z: number;

  focalLenght: number;
  fov: number;

  rotX: number;
  rotY: number;

  constructor(x: number, y: number, z: number) {
    this.x = x;
    this.y = y;
    this.z = z;

    this.focalLenght = 1000;
    this.fov = 90;

    this.rotX = 0;
    this.rotY = 0;
  }

  project(vertex: Vertex): Vertex {
    const Z = this.focalLenght + vertex.z - this.z;

    if (Z <= 0) {
      return new Vertex(0, 0, 0);
    }

    const scale = this.focalLenght / Z;

    const x = (vertex.x - this.x) * scale;
    const y = (vertex.y - this.y) * scale;
    const z = (vertex.z - this.z) * scale;

    const rotated = rotateX(this.rotX)
      .multiply(rotateY(this.rotY))
      .transform(new Vertex(x, y, z));

    return new Vertex(rotated.x, rotated.y, rotated.z);
  }
}
