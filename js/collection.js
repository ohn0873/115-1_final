const collectedBags = JSON.parse(localStorage.getItem("bags")) || [];

if (collectedBags.length !== 4) {
  location.replace("market.html");
}

const bagDetails = {
  vegetable: {
    title: "蔬菜攤",
    image: "img/vegetable-redesign.png",
    concept: "熟悉的蔬菜攤元素，也可以變成充滿想像力的可愛圖像。",
  },
  fish: {
    title: "魚攤",
    image: "img/fish-redesign.png",
    concept: "熟悉的魚攤元素，也可以變成充滿想像力的可愛圖像。",
  },
  pork: {
    title: "豬肉攤",
    image: "img/pork-redesign.png",
    concept: "熟悉的肉攤元素，也可以變成充滿想像力的可愛圖像。",
  },
  fruit: {
    title: "水果攤",
    image: "img/fruit-redesign.png",
    concept: "熟悉的水果元素，也可以變成充滿想像力的可愛圖像。",
  },
};

const bagDetailDialog = document.getElementById("bagDetailDialog");
const bagDetailImage = document.getElementById("bagDetailImage");
const bagDetailTitle = document.getElementById("bagDetailTitle");
const bagDetailConcept = document.getElementById("bagDetailConcept");
const closeBagDetailBtn = document.getElementById("closeBagDetailBtn");

document.querySelectorAll(".collection-item").forEach((item) => {
  item.addEventListener("click", () => {
    const detail = bagDetails[item.dataset.bag];
    if (!detail) return;

    bagDetailImage.src = detail.image;
    bagDetailImage.alt = `${detail.title}重新設計的袋子`;
    bagDetailTitle.textContent = detail.title;
    bagDetailConcept.textContent = detail.concept;
    bagDetailDialog.showModal();
  });
});

closeBagDetailBtn.addEventListener("click", () => {
  bagDetailDialog.close();
});

bagDetailDialog.addEventListener("click", (event) => {
  if (event.target === bagDetailDialog) bagDetailDialog.close();
});

const resetReuseBtn = document.getElementById("resetReuseBtn");

if (resetReuseBtn) {
  resetReuseBtn.addEventListener("click", (event) => {
    event.preventDefault();

    const loadingScreen = document.getElementById("loadingScreen");
    if (loadingScreen) loadingScreen.classList.remove("hidden");

    setTimeout(() => {
      localStorage.removeItem("bags");
      location.href = "index.html";
    }, 2000);
  });
}
