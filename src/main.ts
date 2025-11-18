import "./main.css";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <canvas id="canvas" width="960" height="540"></canvas>
`;
const canvas = document.getElementById("canvas") as HTMLCanvasElement;

import engine from "./engine";

engine(canvas);
