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

function goBag(type) {
  const collected = getCollectedBags();

  if (!collected.includes(type) && isStallUnlocked(type, collected)) {
    location.href = "bag.html?type=" + type;
  }
}

const count = document.getElementById("count");

if (count) {
  const collected = getCollectedBags();
  count.textContent = collected.length;

  stallProgression.forEach((type) => {
    const stall = document.getElementById(type);

    if (stall) {
      const isCollected = collected.includes(type);
      const isUnlocked = isStallUnlocked(type, collected);
      const action = stall.querySelector("p");

      stall.classList.toggle("collected", isCollected);
      stall.classList.toggle("locked", !isCollected && !isUnlocked);

      if (isCollected || !isUnlocked) {
        stall.setAttribute("aria-disabled", "true");
        stall.removeAttribute("role");
        stall.removeAttribute("tabindex");
        stall.onclick = null;
        stall.onkeydown = null;

        if (action) action.textContent = isCollected ? "已探索" : "尚未解鎖";
      } else {
        stall.setAttribute("role", "button");
        stall.setAttribute("tabindex", "0");
        stall.removeAttribute("aria-disabled");
        stall.onclick = () => goBag(type);
        stall.onkeydown = (event) => {
          if (event.key === "Enter" || event.key === " ") goBag(type);
        };

        if (action) action.textContent = "探索";
      }
    }
  });

  if (collected.length === 4) {
    const loadingScreen = document.getElementById("loadingScreen");

    if (loadingScreen) {
      loadingScreen.classList.remove("hidden");
      setTimeout(() => location.replace("reuse.html"), 2000);
    } else {
      location.replace("reuse.html");
    }
  }
}
