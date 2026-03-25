/* ==========================================
   PORTFOLIO - script.js
   Handles animations, navbar, and dark mode
   ========================================== */

// Wait for the page to fully load
document.addEventListener("DOMContentLoaded", function () {

    // Initialize Lucide icons
    lucide.createIcons();

    // ---------- DARK MODE TOGGLE ----------
    var themeToggle = document.getElementById("themeToggle");
    var savedTheme = localStorage.getItem("theme") || "light";

    // Apply saved theme on load
    document.documentElement.setAttribute("data-theme", savedTheme);

    themeToggle.addEventListener("click", function () {
        var current = document.documentElement.getAttribute("data-theme");
        var next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("theme", next);
        // Re-initialize icons after theme change (for sun/moon swap)
        lucide.createIcons();
    });

    // ---------- NAVBAR SCROLL EFFECT ----------
    var navbar = document.getElementById("navbar");

    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // ---------- MOBILE MENU TOGGLE ----------
    var hamburger = document.getElementById("hamburger");
    var navLinks = document.getElementById("navLinks");

    hamburger.addEventListener("click", function () {
        hamburger.classList.toggle("active");
        navLinks.classList.toggle("open");
    });

    // Close mobile menu when a link is clicked
    var navItems = navLinks.querySelectorAll("a");
    navItems.forEach(function (item) {
        item.addEventListener("click", function () {
            hamburger.classList.remove("active");
            navLinks.classList.remove("open");
        });
    });

    // ---------- SCROLL ANIMATIONS ----------
    // Show elements as they scroll into view
    var animatedElements = document.querySelectorAll(".animate-on-scroll");

    var observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    // Add a small delay for staggered effect
                    var delay = entry.target.dataset.delay || 0;
                    setTimeout(function () {
                        entry.target.classList.add("visible");
                    }, delay);
                }
            });
        },
        {
            threshold: 0.1,    // Trigger when 10% visible
            rootMargin: "0px 0px -40px 0px"
        }
    );

    // Add staggered delays to groups of elements
    var sections = document.querySelectorAll(".section, .hero");
    sections.forEach(function (section) {
        var items = section.querySelectorAll(".animate-on-scroll");
        items.forEach(function (item, index) {
            item.dataset.delay = index * 100; // 100ms stagger
        });
    });

    // Observe all animated elements
    animatedElements.forEach(function (el) {
        observer.observe(el);
    });

    // ---------- ACTIVE NAV LINK HIGHLIGHT ----------
    var sectionIds = ["hero", "about", "skills", "projects", "contact"];

    window.addEventListener("scroll", function () {
        var scrollPos = window.scrollY + 100;

        sectionIds.forEach(function (id) {
            var section = document.getElementById(id);
            if (!section) return;

            var top = section.offsetTop;
            var height = section.offsetHeight;

            var link = navLinks.querySelector('a[href="#' + id + '"]');
            if (!link) return;

            if (scrollPos >= top && scrollPos < top + height) {
                link.classList.add("active");
            } else {
                link.classList.remove("active");
            }
        });
    });

});
