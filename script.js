const images = [
  "https://images.unsplash.com/photo-1579167728798-a1cf3d595960?q=80&w=726&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTl8fGRyYXdpbmd8ZW58MHx8MHx8fDA%3D",
  "https://plus.unsplash.com/premium_photo-1667238527956-3890f6217e60?q=80&w=707&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1581343109298-4a103c86d940?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjYyfHxkcmF3aW5nfGVufDB8fDB8fHww",
  "https://images.unsplash.com/photo-1573407613054-1765da91bab2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjcyfHxkcmF3aW5nfGVufDB8fDB8fHww",
];

const slide = document.getElementById("slide");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const restartBtn = document.getElementById("restartBtn");

let index = 0;
let intervalId = null;

// Display first image
slide.src = images[index];

startBtn.addEventListener("click", function () {

    // Prevent multiple intervals
    if (intervalId !== null) {
        return;
    }
    intervalId = setInterval(function () {
        setTimeout(function () {
            index++;
            if (index === images.length) {
                index = 0;
            }
            slide.src = images[index];
        }, 300);
    }, 2000);
});

// STOP BUTTON
stopBtn.addEventListener("click", function () {
    clearInterval(intervalId);
    intervalId = null;
});

// RESTART BUTTON
restartBtn.addEventListener("click", function () {
    // Stop previous slideshow
    clearInterval(intervalId);
    // Reset values
    intervalId = null;
    index = 0;
    slide.src = images[index];
    // Start again
    intervalId = setInterval(function () {
        setTimeout(function () {
            index++;
            if (index === images.length) {
                index = 0;
            }
            slide.src = images[index];
        }, 300);
    }, 2000);
});