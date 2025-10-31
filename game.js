let red = new Audio("sounds/red.mp3");
let blue = new Audio("sounds/blue.mp3");
let yellow = new Audio("sounds/yellow.mp3");
let green = new Audio("sounds/green.mp3");
let wrong = new Audio("sounds/wrong.mp3");
var color = ["green", "red", "yellow", "blue"];
var sounds = [green, red, yellow, blue, wrong];
var randomNumber;
var pattern = [];
var userPattern = [];
var start = true;
var level = 0;
var randomColor;

$(".btn").on("click", function () {
  var clickedButton = $(this).attr("id");
  userPattern.push(clickedButton);
  animateClick(clickedButton);
  playSound(clickedButton);
  checkAnswer(level, clickedButton);
});

function playSound(name) {
  sounds[color.indexOf(name)].play();
}

$(document).on("keydown", function (event) {
  if (start === true) newSequence();
});

function newSequence() {
  randomNumber = Math.floor(Math.random() * 4);
  randomColor = color[randomNumber];
  pattern.push(randomColor);
  userPattern = [];
  if (start == true) level = 0;
  level++;
  $("#level-title").text(`Level-${level}`);
  start = false;
  startgame();
}

function startgame() {
  $(`#${randomColor}`).animate(
    {
      opacity: 0.2,
    },
    200,
    function () {
      $(this).animate(
        {
          opacity: 1,
        },
        200
      );
    }
  );
}

function checkAnswer(level, name) {
  var checker = true;
  for (var i = 0; i < userPattern.length; i++) {
    if (userPattern[i] != pattern[i]) {
      checker = false;
      break;
    }
  }
  if (checker == true) {
    if (userPattern.length == pattern.length) newSequence();
  } else {
    sounds[4].play();
    $("#level-title").text("Wrong!!\npress any key to restart");
    pattern = [];
    start = true;
  }
}

function animateClick(name) {
  $("#" + name).addClass("pressed");
  setTimeout(function () {
    $("#" + name).removeClass("pressed");
  }, 100);
}
