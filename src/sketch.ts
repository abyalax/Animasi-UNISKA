import p5 from "p5";
import { createP5Instance } from "./p5Instance";

let img: p5.Image;
createP5Instance((p: p5) => {

  p.preload = () => {
    img = p.loadImage('dino.png')
  }

  p.setup = () => {
    p.createCanvas(500, 500)
    p.background('red')

  };

  p.draw = () => {
    p.noStroke();
    p.fill('rgb(52,212,79)');
    p.ellipse(50, 400, 200, 375);
    p.ellipse(250, 400, 200, 375);
    p.ellipse(450, 400, 200, 375);

    p.fill('#715D56');
    p.rect(0, 350, 600, 200);

    p.image(img, 0, 0);
  };
});