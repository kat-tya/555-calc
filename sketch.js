const sketch = (p) => {

  let n = 10;
  let amp = 100;

  p.setup = () => {
    p.createCanvas(p.windowWidth, p.windowHeight);
  }
 
  p.draw = () => {
    p.clear();
    let period = 2*p.width/n;
    p.translate(0, p.height/2,);
    let x1 = 0;
    let y1 = 0;
    for (let i = 0; i < n; i++) {
      if (i % 2 == 0) {
        x2 = x1 + period*duty/100;
        p.line(x1, y1, x2, y1);
        x1 = x2;
        p.line(x1, y1, x2, y1 + amp);
      }
      else {
        x2 = x1 + period*(1-duty/100);
        p.line(x1,y1+amp,x2,y1+amp);
        x1 = x2;
        p.line(x1, y1, x2, y1 + amp);
      }
    }
  }
}

new p5(sketch, "sketch-container");
