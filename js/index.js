const startBtn = document.getElementById("startBtn");

if (startBtn) {
  localStorage.removeItem("bags");

  startBtn.addEventListener("click", () => {
    location.href = "question.html";
  });
}

const floatingBags = document.querySelectorAll(".floating-bag");

floatingBags.forEach((bag) => {
  bag.addEventListener("mouseenter", () => {
    bag.style.opacity = "0.4";
    bag.style.transform = "scale(1.2)";
  });

  bag.addEventListener("mouseleave", () => {
    bag.style.opacity = "0.12";
    bag.style.transform = "scale(1)";
  });
});
