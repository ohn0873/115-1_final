const collectedBags = JSON.parse(localStorage.getItem("bags")) || [];

if (collectedBags.length !== 4) {
  location.replace("market.html");
}
