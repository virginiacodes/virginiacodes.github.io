const cursor = document.querySelector(".cursor-blend");
let cursorX = 0,
  cursorY = 0;
let targetX = 0,
  targetY = 0;

document.addEventListener("mousemove", (e) => {
  targetX = e.clientX;
  targetY = e.clientY;
});

function animateCursor() {
  cursorX += (targetX - cursorX) * 0.7;
  cursorY += (targetY - cursorY) * 0.7;

  cursor.style.left = cursorX + "px";
  cursor.style.top = cursorY + "px";

  requestAnimationFrame(animateCursor);
}
animateCursor();

// Enlarge on link hover
document.querySelectorAll("a, i, button").forEach((el) => {
  el.addEventListener("mouseenter", () => {
    cursor.style.transform = "translate(-50%, -50%) scale(1.8)";
  });
  el.addEventListener("mouseleave", () => {
    cursor.style.transform = "translate(-50%, -50%) scale(1)";
  });
});
