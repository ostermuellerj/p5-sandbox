// p5.js example - Display image in grayscale with centered text
let img;

function preload() {
  img = loadImage('img/Ozarks view 1960s %231.jpeg');
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);
}

function draw() {
  // Draw image scaled to fill the entire canvas
  image(img, 0, 0, width, height);

  // Apply grayscale filter
  filter(GRAY);

  // Draw centered text
  fill(255);
  textSize(48);
  text("I survived earth", width / 2, height / 2);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
