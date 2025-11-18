import { rotateX, rotateY, rotateZ, Vertex } from "./math";

export class Cube {
  x: number;
  y: number;
  z: number;

  w: number;
  h: number;
  d: number;

  p1: Vertex;
  p2: Vertex;
  p3: Vertex;
  p4: Vertex;
  p5: Vertex;
  p6: Vertex;
  p7: Vertex;
  p8: Vertex;

  constructor(center: Vertex, w: number, h: number, d: number) {
    this.x = center.x;
    this.y = center.y;
    this.z = center.z;

    this.w = w / 2;
    this.h = h / 2;
    this.d = d / 2;

    // Right up front
    this.p1 = this.luf();
    this.p2 = this.ruf();
    this.p3 = this.rdf();
    this.p4 = this.ldf();
    this.p5 = this.lub();
    this.p6 = this.rub();
    this.p7 = this.rdb();
    this.p8 = this.ldb();
  }

  ruf() {
    return new Vertex(this.x + this.w, this.y + this.h, this.z + this.d);
  }

  rdf() {
    return new Vertex(this.x + this.w, this.y - this.h, this.z + this.d);
  }

  luf() {
    return new Vertex(this.x - this.w, this.y + this.h, this.z + this.d);
  }

  ldf() {
    return new Vertex(this.x - this.w, this.y - this.h, this.z + this.d);
  }

  rub() {
    return new Vertex(this.x + this.w, this.y + this.h, this.z - this.d);
  }

  rdb() {
    return new Vertex(this.x + this.w, this.y - this.h, this.z - this.d);
  }

  lub() {
    return new Vertex(this.x - this.w, this.y + this.h, this.z - this.d);
  }

  ldb() {
    return new Vertex(this.x - this.w, this.y - this.h, this.z - this.d);
  }

  rotate({ x, y, z }: { x: number; y: number; z: number }): void {
    this.p1 = rotateX(x)
      .multiply(rotateY(y))
      .multiply(rotateZ(z))
      .transform(this.luf());
    this.p2 = rotateX(x)
      .multiply(rotateY(y))
      .multiply(rotateZ(z))
      .transform(this.ruf());
    this.p3 = rotateX(x)
      .multiply(rotateY(y))
      .multiply(rotateZ(z))
      .transform(this.rdf());
    this.p4 = rotateX(x)
      .multiply(rotateY(y))
      .multiply(rotateZ(z))
      .transform(this.lub());
    this.p5 = rotateX(x)
      .multiply(rotateY(y))
      .multiply(rotateZ(z))
      .transform(this.lub());
    this.p6 = rotateX(x)
      .multiply(rotateY(y))
      .multiply(rotateZ(z))
      .transform(this.rub());
    this.p7 = rotateX(x)
      .multiply(rotateY(y))
      .multiply(rotateZ(z))
      .transform(this.rdb());
    this.p8 = rotateX(x)
      .multiply(rotateY(y))
      .multiply(rotateZ(z))
      .transform(this.ldb());
  }
}
