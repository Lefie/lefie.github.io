let imgPaths = ["imgs/one.jpeg","imgs/two.jpeg","imgs/three.gif","imgs/four.jpeg","imgs/five.jpeg"]

let captions = ["when you don't know why the code is working \n but it works",
 "There are 10 types of people in the world:\n Those who understand binary, and those who don't.",
 "When you realize that 99% of coding is debugging.\n The other 1% is writing bugs.","When you fix a bug without knowing how: \n 'I have no idea what I'm doing.'",
 "Trying to understand legacy code be like: \n 'Who wrote this, and what were they thinking?'"
];

let imgs = [];
let current = -1;

function setup(){
   createCanvas(600, 500);
   textAlign(CENTER, TOP);
   textStyle(BOLD);

   // Load the memes as hidden <img> elements instead of loadImage() in preload().
   // loadImage() fetches the file, which browsers block when the page is opened
   // straight from disk, leaving p5 stuck on "Loading...". An <img> loads either way.
   for (let path of imgPaths) {
      let img = createImg(path, "meme");
      img.hide();
      imgs.push(img);
   }

   newMeme();
}

function newMeme(){
   // pick a different meme than the one on screen
   let next = floor(random(captions.length));
   while (captions.length > 1 && next === current) {
      next = floor(random(captions.length));
   }
   current = next;
}

function draw(){
   background(0);

   let el = imgs[current].elt;

   if (el.complete && el.naturalWidth > 0) {
      // scale the image to fit the canvas without stretching it
      let scaleFactor = min(width / el.naturalWidth, height / el.naturalHeight);
      let w = el.naturalWidth * scaleFactor;
      let h = el.naturalHeight * scaleFactor;
      drawingContext.drawImage(el, (width - w) / 2, (height - h) / 2, w, h);
   } else {
      noStroke();
      fill(255);
      textSize(18);
      text("loading meme...", width / 2, height / 2);
   }

   // caption: white text with a black outline, wrapped inside the canvas
   textSize(26);
   fill(255);
   stroke(0);
   strokeWeight(4);
   text(captions[current].replace(/\s*\n\s*/g, "\n"), 20, 15, width - 40, height - 60);

   // hint
   noStroke();
   fill(255, 200);
   textSize(14);
   text("click for a new meme", width / 2, height - 25);
}

function mousePressed(){
   newMeme();
}
