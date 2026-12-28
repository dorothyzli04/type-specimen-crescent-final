document.querySelector('.scroll-container').addEventListener('wheel', e => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.currentTarget.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  }, { passive: false });

  // smoke

  const scrollContainer = document.querySelector(".scroll-container");
const smoke = document.querySelector(".smoke");

scrollContainer.addEventListener("scroll", () => {
    smoke.classList.add("show");

    clearTimeout(window.smokeTimer);

    window.smokeTimer = setTimeout(() => {
        smoke.classList.remove("show");
    }, 100);
});

  // hover food

const letters = document.querySelectorAll(".alphabet span");
const foods = document.querySelectorAll(".food-item");

// Show A when the page first loads
document.querySelector(".food-a").classList.add("active");

// When a letter is hovered
letters.forEach(letter => {
    const pick = () => {

        letters.forEach(l => l.classList.remove("picked"));
        letter.classList.add("picked");

        // Remove the previous food
        foods.forEach(food => {
            food.classList.remove("active");
        });

        // Get the letter
        const selectedLetter = letter.textContent.toLowerCase();

        // Show the matching food
        const selectedFood = document.querySelector(".food-" + selectedLetter);

        if (selectedFood) {
            selectedFood.classList.add("active");
        }
    };

    // mouse hover on desktop, tap on phones
    letter.addEventListener("pointerenter", pick);
    letter.addEventListener("click", pick);
});

// mouse leaving a letter turns it back off (a tapped letter stays on)
letters.forEach(letter => {
    letter.addEventListener("pointerleave", e => {
        if (e.pointerType === "mouse") letter.classList.remove("picked");
    });
});

// UFO: hover on desktop, tap to start/stop on phones
const ufo = document.querySelector(".ufo");
ufo.addEventListener("pointerenter", e => {
    if (e.pointerType === "mouse") ufo.classList.add("on");
});
ufo.addEventListener("pointerleave", e => {
    if (e.pointerType === "mouse") ufo.classList.remove("on");
});
ufo.addEventListener("pointerup", e => {
    if (e.pointerType !== "mouse") ufo.classList.toggle("on");
});

const testerInput = document.querySelector(".tester-input");
const goButton = document.querySelector(".go-button");

goButton.addEventListener("click", () => {

    testerInput.classList.remove("animate");

    // restart the animation
    void testerInput.offsetWidth;

    testerInput.classList.add("animate");

});

testerInput.addEventListener("input", () => {
    testerInput.classList.remove("animate");
});