let img;

async function setup() {
  // Load the image.
  img = await loadImage('/Face/Brush.png');

  createCanvas(windowWidth, windowHeight);

  background(50);

  describe('An image of the underside of a white umbrella with a gridded ceiling above.');
}

//draw function runs every frame
function draw() {
  clear();
// background("black"); // black background
strokeWeight(40); // brush Size = 40 pixels
stroke("hotpink"); // brush = yellow pixels
point (mouseX, mouseY);// place point at mouse x, y position
  image(img, mouseX, mouseY);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}