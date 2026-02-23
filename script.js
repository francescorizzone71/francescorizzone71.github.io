/* ========================= */
/* LANGUAGE SWITCH (eventuale uso futuro) */
/* ========================= */

function setLang(lang){
    document.querySelectorAll("[data-it]").forEach(el=>{
        el.textContent = el.getAttribute("data-" + lang);
    });
}

/* ========================= */
/* MOBILE MENU + REVIEWS */
/* ========================= */

document.addEventListener("DOMContentLoaded", function() {

    /* ===== MOBILE MENU ===== */

    const menuToggle = document.getElementById("mobile-menu");
    const navLinks = document.getElementById("nav-links");
    const body = document.body;

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function() {
            navLinks.classList.toggle("active");
            body.classList.toggle("menu-open");
        });

        const navItems = navLinks.querySelectorAll("a");

        navItems.forEach(link => {
            link.addEventListener("click", function() {
                navLinks.classList.remove("active");
                body.classList.remove("menu-open");
            });
        });
    }

    /* ===== REVIEWS TOGGLE ===== */

    const reviews = document.querySelectorAll(".review-card");
    const toggleBtn = document.getElementById("toggleReviews");
    const visibleCount = 8;

    if (toggleBtn && reviews.length > visibleCount) {

        reviews.forEach((review, index) => {
            if (index >= visibleCount) {
                review.classList.add("hidden-review");
            }
        });

        toggleBtn.addEventListener("click", function () {

            const hidden = document.querySelectorAll(".hidden-review");

            if (hidden.length > 0) {
                hidden.forEach(r => r.classList.remove("hidden-review"));
                toggleBtn.textContent = "Mostra meno recensioni";
            } else {
                reviews.forEach((review, index) => {
                    if (index >= visibleCount) {
                        review.classList.add("hidden-review");
                    }
                });
                toggleBtn.textContent = "Mostra altre recensioni";
                window.scrollTo({ 
                    top: toggleBtn.offsetTop - 120, 
                    behavior: "smooth" 
                });
            }

        });

    } else if (toggleBtn) {
        toggleBtn.style.display = "none";
    }

});
