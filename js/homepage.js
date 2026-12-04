
// Paper Universe v0.2.0
// Homepage magic restoration system

(() => {
    const home = document.querySelector(".home-screen");
    const bookLink = document.querySelector(".book-link");
    const bookImage = document.querySelector("#homeBook");

    const eyebrow = document.querySelector("#homeEyebrow");
    const title = document.querySelector("#homeTitle");
    const description = document.querySelector("#homeDescription");
    const footer = document.querySelector("#homeFooter");

    const celebrationKey = "paper-universe:home-restored";

    function updateHomepage() {
        const restored = window.PaperProgress.complete();

        document.documentElement.dataset.magic =
            restored ? "restored" : "lost";

        if (restored) {

            // All three worlds have been restored.

            bookImage.src = "assets/storybook.png";

            eyebrow.textContent =
                "A WORLD FILLED WITH MAGIC";

            title.innerHTML =
                "Every page holds<br>a new adventure.";

            description.textContent =
                "You brought the storybook back to life!";

            footer.textContent =
                "Made of paper, imagination & little wonders.";

            try {
                if (!localStorage.getItem(celebrationKey)) {
                    home.classList.add("magic-return");

                    localStorage.setItem(
                        celebrationKey,
                        "1"
                    );
                }
            } catch (_) {
                home.classList.add("magic-return");
            }

        } else {

            // The storybook is still waiting for its magic.

            bookImage.src = "assets/book-cover-faded.png";

            eyebrow.textContent =
                "A WORLD THAT HAS LOST ITS MAGIC";

            title.innerHTML =
                "Every world needs<br>a little magic.";

            description.textContent =
                "Open the forgotten storybook and restore its lost wonders.";

            footer.textContent =
                "Every little discovery brings magic back.";

            home.classList.remove("magic-return");

            try {
                localStorage.removeItem(celebrationKey);
            } catch (_) {}
        }
    }

    updateHomepage();

    // Refresh the visual state when returning to the homepage.

    window.addEventListener("pageshow", updateHomepage);
    window.addEventListener("storage", updateHomepage);

    // Preserve the original book interaction.

    bookLink.addEventListener("click", () => {
        bookLink.classList.add("opening");
    });

})();
