// Run code after HTML loads
document.addEventListener("DOMContentLoaded", () => {

    // Get HTML elements
    const main = document.getElementById("container");
    const startInput = document.getElementById("startVal");
    const endInput = document.getElementById("endVal");
    const fizzInput = document.getElementById("fizzVal");
    const buzzInput = document.getElementById("buzzVal");
    const generateBtn = document.getElementById("generateBtn");
    const surpriseBtn = document.getElementById("surpriseBtn");
    const clearBtn = document.getElementById("clearBtn");

    // Theme names
    const themes = ["", "lavender", "peach", "latte"];
    let themeIndex = 0;

    // Remove all tiles
    function clearDivs() {
        while (main.firstChild) {
            main.removeChild(main.firstChild);
        }
    }

    // Apply current theme
    function applyTheme(animate = false) {
        themes.forEach((name) => {
            if (name) {
                document.body.classList.remove(name);
            }
        });

        const current = themes[themeIndex];
        if (current) {
            document.body.classList.add(current, "surprise");
        } else {
            document.body.classList.remove("surprise");
        }

        const boxes = main.querySelectorAll("div");
        boxes.forEach((box, idx) => {
            if (animate) {
                box.classList.remove("pop");
                void box.offsetWidth;
                box.style.animationDelay = `${Math.min(idx * 8, 600)}ms`;
                box.classList.add("pop");
            } else {
                box.style.animationDelay = "";
                box.classList.remove("pop");
            }
        });
    }

    // Build FizzBuzz tiles from inputs
    function generateDivs(animate = false) {
        clearDivs();

        const start = parseInt(startInput.value, 10) || 1;
        const end = parseInt(endInput.value, 10) || 100;
        const fizzNum = parseInt(fizzInput.value, 10) || 3;
        const buzzNum = parseInt(buzzInput.value, 10) || 5;

        for (let i = start; i <= end; i++) {
            const box = document.createElement("div");
            box.id = "myid" + i;

            const isFizz = i % fizzNum === 0;
            const isBuzz = i % buzzNum === 0;

            if (isFizz && isBuzz) {
                box.classList.add("fizzbuzz");
                box.innerText = `FizzBuzz\n${i}`;
            } else if (isFizz) {
                box.classList.add("fizz");
                box.innerText = `Fizz\n${i}`;
            } else if (isBuzz) {
                box.classList.add("buzz");
                box.innerText = `Buzz\n${i}`;
            } else {
                box.classList.add("number");
                box.innerText = i;
            }

            main.appendChild(box);
        }

        applyTheme(animate);
    }

    // Switch to the next theme
    function nextTheme() {
        themeIndex = (themeIndex + 1) % themes.length;
        if (!main.firstChild) {
            generateDivs(true);
        } else {
            applyTheme(true);
        }
    }

    // Button clicks
    generateBtn.addEventListener("click", () => generateDivs(false));
    surpriseBtn.addEventListener("click", nextTheme);
    clearBtn.addEventListener("click", clearDivs);

    // Load default 1 to 100 grid
    generateDivs(false);
});
