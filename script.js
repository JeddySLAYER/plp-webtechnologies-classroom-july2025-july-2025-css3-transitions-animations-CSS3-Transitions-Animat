/* =====================================================
   📚✨ PART 2 — FUNCTIONS, PARAMETERS & RETURN VALUES
===================================================== */

// Function with parameter and return value
function squareNumber(num) {
  return num * num;
}

// Demonstrate scope: global vs local variable
let globalResult; // global scope

document.getElementById("calcBtn").addEventListener("click", () => {
  const localNumber = Math.floor(Math.random() * 10) + 1; // local scope
  globalResult = squareNumber(localNumber);
  document.getElementById("calcResult").textContent = 
    `The square of ${localNumber} is ${globalResult}`;
});

/* =====================================================
   🎨🎬 PART 3 — COMBINING CSS + JS
===================================================== */

const magicBox = document.getElementById("magicBox");
const triggerAnimation = document.getElementById("triggerAnimation");

// Reusable function to trigger a CSS animation
function triggerBoxAnimation(element, animationClass) {
  // Remove any previous animation class
  element.classList.remove(animationClass);

  // Force reflow to restart animation
  void element.offsetWidth;

  // Add the animation class
  element.classList.add(animationClass);
}

// Event: Animate box when button is clicked
triggerAnimation.addEventListener("click", () => {
  triggerBoxAnimation(magicBox, "animate");
});

/* =====================================================
   💡 EXPLANATION
=====================================================
- `squareNumber(num)` shows parameter + return value
- Demonstrates local vs global variable usage
- `triggerBoxAnimation()` uses JS logic to start CSS animation
===================================================== */
