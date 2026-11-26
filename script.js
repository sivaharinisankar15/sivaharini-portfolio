
const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navLinks");

function showPage(pageId) {

    // Hide all pages
    pages.forEach(page => {
        page.classList.remove("active");
    });

    // Show selected page
    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    // Update active navigation link
    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.dataset.page === pageId) {
            link.classList.add("active");
        }
    });

    // Close mobile menu
    navMenu.classList.remove("show");

    // Scroll to top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Navigation links
navLinks.forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        const pageId = this.dataset.page;
        showPage(pageId);
    });
});

// Buttons that navigate to another page
document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", function() {
        const pageId = this.dataset.go;
        showPage(pageId);
    });
});

// Logo click - go to home
document.querySelector(".logo").addEventListener("click", function(event) {
    event.preventDefault();
    showPage("home");
});

// Mobile menu toggle
menuToggle.addEventListener("click", function() {
    navMenu.classList.toggle("show");
});
