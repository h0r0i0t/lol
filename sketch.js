var s;
var scl=25;
var food;
function setup() {
  createCanvas(600, 600);
  s=new Snake();
  pickLocation();
}

function draw() {
  drawGrid();
  frameRate(10);
  background(51);
  s.death(); 
  s.update();
  s.show();
  let scoreElement = document.getElementById("score");
if (scoreElement) {
  scoreElement.innerText = "Length: " + s.total;
}

fill(255,0,100);
rect(food.x,food.y,scl,scl);


if(s.eat(food))
{
pickLocation();
}
}

function pickLocation(){
  var cols=floor(width/scl);
  var rows=floor(height/scl);
  food=createVector(floor(random(cols)),floor(random(rows)));
  food.mult(scl);

}



function keyPressed() {
  if(keyCode==UP_ARROW)
    s.dir(0,-1);
  else if(keyCode==DOWN_ARROW)
    s.dir(0,1);
  else if(keyCode==LEFT_ARROW)
    s.dir(-1,0);
  else if(keyCode==RIGHT_ARROW)
    s.dir(1,0);
}

function drawGrid() {
  stroke(40);
  for (let x = 0; x < width; x += scl) {
    line(x, 0, x, height);
  }
  for (let y = 0; y < height; y += scl) {
    line(0, y, width, y);
  }
}
