document.addEventListener("DOMContentLoaded", () => {
    const bgMusic = document.getElementById("bg-music");
    const optionSound = document.getElementById("option-sound");
    const otherChars = document.querySelectorAll(".other-char");
    const char4 = document.getElementById("char4");
    const popupOverlay = document.getElementById("popup-overlay");
    const popupImg = document.getElementById("popup-img");
    const pageTwoOptions = document.querySelectorAll(".option-item");
    let reactTimeout;

    // Function to play click/option sound
    function playOptionSound() {
        if (optionSound) {
            optionSound.currentTime = 0; // Reset sound if clicked rapidly
            optionSound.play().catch(() => {});
        }
    }

    // Attempt autoplay; fallback to starting music on first tap anywhere
    if (bgMusic) {
        bgMusic.play().catch(() => {
            document.body.addEventListener("click", () => {
                if (bgMusic.paused) {
                    bgMusic.play();
                }
            }, { once: true });
        });
    }

    // Logic for the first 3 characters
    otherChars.forEach((char) => {
        char.addEventListener("click", () => {
            playOptionSound();

            // 1. Change 4th character's image & trigger glitch for 1 second (1000ms)
            if (char4) {
                clearTimeout(reactTimeout); // Reset timer if clicked again quickly
                char4.src = "images/glitch.jpg";
                char4.classList.add("glitch-active");

                reactTimeout = setTimeout(() => {
                    char4.src = "images/monika.jpg";
                    char4.classList.remove("glitch-active");
                }, 1000);
            }

            // 2. Show the pop-up image
            if (popupOverlay) {
                popupOverlay.classList.remove("hidden");
            }
        });
    });

    // Close pop-up when its image is pressed
    if (popupImg) {
        popupImg.addEventListener("click", () => {
            playOptionSound();
            popupOverlay.classList.add("hidden");
        });
    }

    // Logic for the 4th character (play sound, then go to second page)
    if (char4) {
        char4.addEventListener("click", () => {
            playOptionSound();
            // Short delay so the click sound can be heard before leaving the page
            setTimeout(() => {
                window.location.href = "character4.html";
            }, 300);
        });
    }

    // Play sound when clicking elements on the second page
    pageTwoOptions.forEach((item) => {
        item.addEventListener("click", () => {
            playOptionSound();
        });
    });
});