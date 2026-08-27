```javascript
/* =========================================
   LOADER
========================================= */

window.addEventListener("load", () => {

    setTimeout(() => {

        document
            .getElementById("loader")
            .classList.add("hidden");

    }, 1200);

});


/* =========================================
   MOBILE MENU
========================================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});


/* =========================================
   SCROLL REVEAL
========================================= */

const revealElements =
    document.querySelectorAll(".reveal");

const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================================
   FLOATING HEARTS
========================================= */

const floatingHearts =
    document.getElementById("floatingHearts");


function createHeart() {

    const heart =
        document.createElement("div");

    heart.classList.add("floating-heart");

    heart.innerHTML =
        Math.random() > 0.5 ? "♥" : "♡";

    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.fontSize =
        (10 + Math.random() * 20) + "px";

    const duration =
        8 + Math.random() * 10;

    heart.style.animationDuration =
        duration + "s";

    floatingHearts.appendChild(heart);


    setTimeout(() => {

        heart.remove();

    }, duration * 1000);

}


setInterval(createHeart, 900);


/* =========================================
   SURPRISE MODAL
========================================= */

const surpriseBtn =
    document.getElementById("surpriseBtn");

const surpriseModal =
    document.getElementById("surpriseModal");

const closeModal =
    document.getElementById("closeModal");


surpriseBtn.addEventListener("click", () => {

    surpriseModal.classList.add("active");

});


closeModal.addEventListener("click", () => {

    surpriseModal.classList.remove("active");

});


surpriseModal.addEventListener("click", event => {

    if (event.target === surpriseModal) {

        surpriseModal.classList.remove("active");

    }

});


/* =========================================
   BACKGROUND MUSIC
========================================= */

const musicButton =
    document.getElementById("musicButton");

const music =
    document.getElementById("backgroundMusic");

const musicIcon =
    document.getElementById("musicIcon");

let musicPlaying = false;


musicButton.addEventListener("click", () => {

    if (!musicPlaying) {

        music.play()
            .then(() => {

                musicPlaying = true;

                musicIcon.textContent = "❚❚";

                musicButton.classList.add(
                    "music-playing"
                );

            })
            .catch(() => {

                alert(
                    "Please add your MP3 file inside the music folder."
                );

            });

    } else {

        music.pause();

        musicPlaying = false;

        musicIcon.textContent = "♪";

        musicButton.classList.remove(
            "music-playing"
        );

    }

});


/* =========================================
   GALLERY CLICK EFFECT
========================================= */

document
    .querySelectorAll(".gallery-item")
    .forEach(item => {

        item.addEventListener("click", () => {

            item.classList.toggle("gallery-selected");

        });

    });


/* =========================================
   SMOOTH PAGE TOP ON REFRESH
========================================= */

if ("scrollRestoration" in history) {

    history.scrollRestoration = "manual";

}

window.scrollTo(0, 0);
```
