let vehicle;
let target;

function setup() {
  createCanvas(800, 800);
  vehicle = new Vehicle(100, 100);
}

function draw() {
  background("black");

  noStroke();
  fill(255, 0, 0);
  target = createVector(mouseX, mouseY);
  circle(target.x, target.y, 32);

  vehicle.seek(target);

  vehicle.update();
  vehicle.show();
}
