const answerButtons = document.querySelectorAll(".answer-btn");
const bagStartBtn = document.getElementById("bagStartBtn");

if (answerButtons.length && bagStartBtn) {
  const answerResult = document.getElementById("answerResult");

  answerButtons.forEach((button) => {
    button.addEventListener("click", () => {
      answerButtons.forEach((item) => {
        item.classList.toggle("selected", item === button);
        item.disabled = true;
      });

      answerResult.classList.remove("hidden");
      bagStartBtn.classList.remove("hidden");

      if (button.dataset.answer === "yes") {
        document
          .querySelector('.answer-btn[data-answer="no"]')
          .classList.add("hidden");
        answerResult.textContent = "那就一起看看，袋子還能陪我們走多久。";
      } else {
        answerResult.textContent = "很棒！繼續用同一個袋子，讓資源被好好利用。";
      }
    });
  });

  bagStartBtn.addEventListener("click", () => {
    location.href = "market.html";
  });
}
