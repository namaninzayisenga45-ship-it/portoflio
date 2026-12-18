const year = document.getElementById("eduYear");
const lightbox = document.getElementById("eduLightbox");
const lightboxImage = document.getElementById("eduLightboxImage");
const lightboxTitle = document.getElementById("eduLightboxTitle");
const closeButton = document.getElementById("eduLightboxClose");

if (year) {
    year.textContent = String(new Date().getFullYear());
}

if (lightbox && lightboxImage && lightboxTitle && closeButton) {
    let activeButton = null;

    function closeLightbox() {
        lightbox.hidden = true;
        lightbox.setAttribute("aria-hidden", "true");
        document.body.classList.remove("edu-lightbox-open");
        lightboxImage.removeAttribute("src");
        activeButton?.focus();
        activeButton = null;
    }

    document.querySelectorAll(".edu-image-button").forEach((button) => {
        button.addEventListener("click", () => {
            const imageUrl = button.dataset.image;
            if (!imageUrl) return;

            activeButton = button;
            lightboxImage.src = imageUrl;
            lightboxImage.alt = button.querySelector("img")?.alt || "Project screenshot";
            lightboxTitle.textContent = button.dataset.title || "Project Screenshot";
            lightbox.hidden = false;
            lightbox.setAttribute("aria-hidden", "false");
            document.body.classList.add("edu-lightbox-open");
            closeButton.focus();
        });
    });

    closeButton.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (event) => {
        if (lightbox.hidden) return;

        if (event.key === "Escape") {
            closeLightbox();
            return;
        }

        if (event.key === "Tab") {
            event.preventDefault();
            closeButton.focus();
        }
    });
}
