const play = document.getElementById("play");
const pause = document.getElementById("pause");
const restart = document.getElementById("restart");
const reverse = document.getElementById("reverse");

let box = document.getElementById("box");

let tl = gsap.timeline();

// tl.to(box, {x: 200, ease: "bounce"});
// tl.to(box, {y: 200, duration: 3, ease: "elastic"});
// tl.to(box, {x: 100});
// tl.to(box, {x: 0, y:0, ease: "none"});

tl.to(box, {y: 0, backgroundColor: "red", duration: 0});
tl.to(box, {y: 10, backgroundColor: "orange", duration: 3});
tl.to(box, {y: 20, backgroundColor: "yellow", duration: 3});
tl.to(box, {y: 30, backgroundColor: "green", duration: 3});
tl.to(box, {y: 40, backgroundColor: "blue", duration: 3});
tl.to(box, {y: 50, backgroundColor: "purple", duration: 3});



play.addEventListener("click", function () {
  tl.play();
});

pause.addEventListener("click", function () {
  tl.pause();
});

restart.addEventListener("click", function () {
  tl.restart();
});

reverse.addEventListener("click", function () {
  tl.reverse();
});