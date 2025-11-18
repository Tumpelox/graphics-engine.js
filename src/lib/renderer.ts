import { Vertex } from "./math";
import type { Cube } from "./objects";

export class Renderer {
  ctx: CanvasRenderingContext2D;

  constructor(ctx: CanvasRenderingContext2D) {
    this.ctx = ctx;
  }

  clear(color: string = "black"): void {
    this.ctx.fillStyle = color;
    this.ctx.fillRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
  }

  drawVertex(v: Vertex): void {
    const tv = this.transform(v);
    this.ctx.fillStyle = "white";
    this.ctx.beginPath();
    this.ctx.arc(tv.x, tv.y, 2, 0, Math.PI * 2);
    this.ctx.fill();
  }

  drawLine(v1: Vertex, v2: Vertex): void {
    const tv1 = this.transform(v1);
    const tv2 = this.transform(v2);

    this.ctx.strokeStyle = "white";
    this.ctx.beginPath();
    this.ctx.moveTo(tv1.x, tv1.y);
    this.ctx.lineTo(tv2.x, tv2.y);
    this.ctx.stroke();
  }

  drawCube(cube: Cube): void {}

  transform(vertex: Vertex): Vertex {
    return new Vertex(
      vertex.x + this.ctx.canvas.width / 2,
      vertex.y + this.ctx.canvas.height / 2,
      vertex.z
    );
  }
}
