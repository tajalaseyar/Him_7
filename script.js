const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const questionScreen = document.getElementById("questionScreen");
const resultScreen = document.getElementById("resultScreen");
const againBtn = document.getElementById("againBtn");

// Make the No button run away
function moveNoButton() {
  noBtn.classList.add("running");

  const margin = 14;

  const maxX = Math.max(
    margin,
    window.innerWidth - noBtn.offsetWidth - margin
  );

  const maxY = Math.max(
    margin,
    window.innerHeight - noBtn.offsetHeight - margin
  );

  noBtn.style.left =
    (margin + Math.random() * (maxX - margin)) + "px";

  noBtn.style.top =
    (margin + Math.random() * (maxY - margin)) + "px";
}

noBtn.addEventListener("pointerenter", moveNoButton);

noBtn.addEventListener("pointerdown", function(event) {
  event.preventDefault();
  moveNoButton();
});

noBtn.addEventListener("click", moveNoButton);

// Yes button
yesBtn.addEventListener("click", function() {

  questionScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  noBtn.classList.remove("running");

  noBtn.style.left = "";
  noBtn.style.top = "";

  // Floating hearts
  for (let i = 0; i < 18; i++) {
    setTimeout(createHeart, i * 120);
  }

});

// Again button
againBtn.addEventListener("click", function() {

  resultScreen.classList.add("hidden");
  questionScreen.classList.remove("hidden");

});

// Create floating hearts
function createHeart() {

  const heart = document.createElement("span");

  heart.className = "heart";

  heart.textContent = ["💗", "💕", "💖", "♡"][
    Math.floor(Math.random() * 4)
  ];

  heart.style.left = Math.random() * 100 + "vw";

  heart.style.fontSize =
    (16 + Math.random() * 20) + "px";

  heart.style.animationDuration =
    (3.5 + Math.random() * 2) + "s";

  document.body.appendChild(heart);

  setTimeout(function() {
    heart.remove();
  }, 6000);
}