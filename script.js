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
    letter.addEventListener("mouseenter", () => {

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
    });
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

