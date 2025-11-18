import { Renderer } from "./lib/renderer";
import { rotateX, rotateY, rotateZ, Vertex } from "./lib/math";
import { Camera } from "./lib/camera";

export default function engine(can: HTMLCanvasElement) {
  const CW = 960;
  const CH = 540;

  can.width = CW;
  can.height = CH;

  const ctx = can.getContext("2d");

  if (ctx) {
    const objects: Vertex[] = [
      new Vertex(100, 100, -200),
      new Vertex(200, 200, -200),
      new Vertex(100, 200, -200),
      new Vertex(200, 100, -200),
      new Vertex(100, 100, 0),
      new Vertex(200, 100, 0),
      new Vertex(100, 200, 0),
      new Vertex(100, 200, 0),
    ];

    const renderer = new Renderer(ctx);

    const camera = new Camera(0, 0, 0);

    const keyListener = (event: KeyboardEvent) => {
      console.log(event.key);
      switch (event.key) {
        case "W":
        case "w":
          camera.z += 10;
          break;
        case "S":
        case "s":
          camera.z -= 10;
          break;
        case "A":
        case "a":
          camera.x -= 10;
          break;
        case "D":
        case "d":
          camera.x += 10;
          break;
        case "Shift":
          camera.y += 10;
          break;
        case " ":
          camera.y -= 10;
          break;
        case "z":
          camera.rotX += 0.1;
          break;
        case "x":
          camera.rotX -= 0.1;
          break;
        case "c":
          camera.rotY += 0.1;
          break;
        case "v":
          camera.rotY -= 0.1;
          break;
      }
    };

    window.addEventListener("keydown", keyListener);

    let angle = 0;

    const loop = () => {
      ctx.fillStyle = "black";
      ctx.fillRect(0, 0, CW, CH);

      const projectedPoints: Vertex[] = [];
      for (const obj of objects) {
        const projected = camera.project(obj);

        projectedPoints.push(projected);
      }

      for (const point of projectedPoints) {
        renderer.drawVertex(point);
      }

      angle += 0.01;

      requestAnimationFrame(loop);
    };

    loop();
  }
}
