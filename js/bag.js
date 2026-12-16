/* Bag Open Game */

const stallProgression = ["vegetable", "fish", "pork", "fruit"];

function getCollectedBags() {
  return JSON.parse(localStorage.getItem("bags")) || [];
}

function isStallUnlocked(type, collected = getCollectedBags()) {
  const stallIndex = stallProgression.indexOf(type);

  return (
    stallIndex >= 0 &&
    stallProgression
      .slice(0, stallIndex)
      .every((previousStall) => collected.includes(previousStall))
  );
}

const bagData = {
  vegetable: {
    name: "蔬菜攤",
    targetTaps: 8,
    original: "img/vegetable.png",
    design: "img/vegetable-redesign.png",
  },

  fish: {
    name: "魚攤",
    targetTaps: 12,
    original: "img/fish.png",
    design: "img/fish-redesign.png",
  },

  pork: {
    name: "豬肉攤",
    targetTaps: 16,
    original: "img/pork.png",
    design: "img/pork-redesign.png",
  },

  fruit: {
    name: "水果攤",
    targetTaps: 20,
    original: "img/fruit.png",
    design: "img/fruit-redesign.png",
  },
};

const params = new URLSearchParams(location.search);
const type = params.get("type");
const tapTarget = bagData[type]?.targetTaps || 10;
const collectedOnBagPage = JSON.parse(localStorage.getItem("bags")) || [];

if (type && collectedOnBagPage.includes(type)) {
  location.replace("market.html");
}

if (type && bagData[type] && !isStallUnlocked(type, collectedOnBagPage)) {
  location.replace("market.html");
}

if (type && bagData[type]) {
  document.getElementById("stall-name").textContent = bagData[type].name;

  document.getElementById("tapTargetDisplay").textContent = tapTarget;

  document.getElementById("missionTarget").textContent = tapTarget;

  document
    .querySelector(".tap-progress")
    .setAttribute("aria-valuemax", tapTarget);

  document.querySelector(".bag-game").classList.add(`stall-${type}`);

  document.getElementById("bag-img").src = bagData[type].original;

  document.getElementById("original-img").src = bagData[type].original;

  document.getElementById("design-img").src = bagData[type].design;

  document.getElementById("concept").textContent = bagData[type].concept;
}

let bagTapCount = 0;
let bagChallengeStartedAt = null;
let bagChallengeTimer = null;
let bagChallengeReadyInterval = null;
let bagChallengeComplete = false;

function prepareBagChallenge(messageText = "準備好了嗎？") {
  const originalBag = document.getElementById("originalBag");
  const message = document.getElementById("challengeMessage");
  const readyScreen = document.getElementById("readyScreen");

  if (!originalBag || bagChallengeComplete) return;

  clearInterval(bagChallengeReadyInterval);
  resetBagChallenge();
  originalBag.disabled = true;
  message.textContent = messageText;
  readyScreen.classList.remove("hidden");
  const readyCountdown = document.getElementById("readyCountdown");
  let countdown = 3;
  readyCountdown.textContent = countdown;

  bagChallengeReadyInterval = setInterval(() => {
    countdown -= 1;

    if (countdown > 0) {
      readyCountdown.textContent = countdown;
      return;
    }

    clearInterval(bagChallengeReadyInterval);
    bagChallengeReadyInterval = null;
    if (bagChallengeComplete) return;

    readyScreen.classList.add("hidden");
    originalBag.disabled = false;
    message.textContent = `開始！5秒內連點${tapTarget}次！`;
    bagChallengeStartedAt = Date.now();
    bagChallengeTimer = setInterval(updateBagChallenge, 50);
  }, 1000);
}

function tapBag() {
  const originalBag = document.getElementById("originalBag");
  const countDisplay = document.getElementById("tapCount");
  const timeDisplay = document.getElementById("timeLeft");
  const progress = document.querySelector(".tap-progress");
  const progressFill = document.getElementById("tapProgress");
  const message = document.getElementById("challengeMessage");

  if (
    !originalBag ||
    originalBag.disabled ||
    bagChallengeStartedAt === null ||
    bagChallengeComplete
  )
    return;

  if (Date.now() - bagChallengeStartedAt >= 5000) {
    updateBagChallenge();
    return;
  }

  bagTapCount += 1;
  countDisplay.textContent = bagTapCount;
  progressFill.style.width = `${(bagTapCount / tapTarget) * 100}%`;
  progress.setAttribute("aria-valuenow", bagTapCount);

  originalBag.classList.remove("tapped");
  void originalBag.offsetWidth;
  originalBag.classList.add("tapped");

  if (bagTapCount >= tapTarget) {
    finishBagChallenge(originalBag, message);
  }
}

function updateBagChallenge() {
  const timeDisplay = document.getElementById("timeLeft");
  const remaining = Math.max(0, 5000 - (Date.now() - bagChallengeStartedAt));

  timeDisplay.textContent = (remaining / 1000).toFixed(1);

  if (remaining === 0) {
    clearInterval(bagChallengeTimer);
    bagChallengeTimer = null;
    bagChallengeStartedAt = null;

    const originalBag = document.getElementById("originalBag");
    if (originalBag) originalBag.disabled = true;

    document.getElementById("failureScreen").classList.remove("hidden");
  }
}

function resetBagChallenge() {
  clearInterval(bagChallengeTimer);
  bagChallengeTimer = null;
  bagChallengeStartedAt = null;
  bagTapCount = 0;

  const countDisplay = document.getElementById("tapCount");
  const timeDisplay = document.getElementById("timeLeft");
  const progress = document.querySelector(".tap-progress");
  const progressFill = document.getElementById("tapProgress");

  if (countDisplay) countDisplay.textContent = "0";
  if (timeDisplay) timeDisplay.textContent = "5.0";
  if (progress) progress.setAttribute("aria-valuenow", 0);
  if (progressFill) progressFill.style.width = "0%";
}

function finishBagChallenge(originalBag, message) {
  clearInterval(bagChallengeTimer);
  clearInterval(bagChallengeReadyInterval);
  bagChallengeTimer = null;
  bagChallengeComplete = true;
  originalBag.disabled = true;
  originalBag.classList.remove("tapped");
  document.getElementById("transformedBag").src = bagData[type].design;
  originalBag.classList.add("transforming");
  message.textContent = "變身！原始袋子變成新設計了！";

  setTimeout(() => {
    document.getElementById("bagChallenge").classList.add("hidden");
    const result = document.getElementById("result");
    result.classList.remove("hidden");
    result.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 1250);
}

const startChallengeBtn = document.getElementById("startChallengeBtn");

if (startChallengeBtn) {
  startChallengeBtn.addEventListener("click", () => {
    document.getElementById("instructionsScreen").classList.add("hidden");
    prepareBagChallenge();
  });
}

const retryChallengeBtn = document.getElementById("retryChallengeBtn");

if (retryChallengeBtn) {
  retryChallengeBtn.addEventListener("click", () => {
    document.getElementById("failureScreen").classList.add("hidden");
    prepareBagChallenge();
  });
}

function collectBag() {
  if (!type || !bagData[type]) return;

  const collected = JSON.parse(localStorage.getItem("bags")) || [];

  if (!collected.includes(type)) {
    collected.push(type);
    localStorage.setItem("bags", JSON.stringify(collected));
  }

  location.href = "market.html";
}
