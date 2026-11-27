/* ==========================================================
   Common JavaScript for GCET Jammu Website
   Features: Dark Mode (localStorage), Mobile Menu, Live Date/Time,
             Show/Hide Info, Interactive Gallery, Back to Top
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {
    // 1. Light Mode / Dark Mode Toggle (saved in localStorage)
    const themeBtn = document.getElementById("themeToggleBtn");
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        if (themeBtn) {
            themeBtn.textContent = "Light Mode";
        }
    }

    if (themeBtn) {
        themeBtn.addEventListener("click", function () {
            document.body.classList.toggle("dark-mode");
            const isDark = document.body.classList.contains("dark-mode");
            localStorage.setItem("theme", isDark ? "dark" : "light");
            themeBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
        });
    }

    // 2. Mobile Navigation Menu Toggle
    const menuToggleBtn = document.getElementById("menuToggleBtn");
    const navLinks = document.getElementById("navLinks");

    if (menuToggleBtn && navLinks) {
        menuToggleBtn.addEventListener("click", function () {
            navLinks.classList.toggle("open");
            menuToggleBtn.textContent = navLinks.classList.contains("open")
                ? "✕ Close Menu"
                : "☰ Menu";
        });
    }

    // 3. Display Current Date and Time on Homepage
    const dateTimeEl = document.getElementById("dateTimeDisplay");
    if (dateTimeEl) {
        function updateDateTime() {
            const now = new Date();
            dateTimeEl.textContent = "Current Date & Time: " + now.toLocaleString();
        }
        updateDateTime();
        setInterval(updateDateTime, 1000);
    }

    // 4. Show / Hide Additional College Information Button
    const toggleInfoBtn = document.getElementById("toggleInfoBtn");
    const extraInfoBox = document.getElementById("extraInfoBox");

    if (toggleInfoBtn && extraInfoBox) {
        toggleInfoBtn.addEventListener("click", function () {
            extraInfoBox.classList.toggle("visible");
            toggleInfoBtn.textContent = extraInfoBox.classList.contains("visible")
                ? "Hide Additional Info"
                : "Show More College Info";
        });
    }

    // 5. Interactive Photo Gallery (Click to Enlarge + Mouseover Effect)
    const galleryImages = document.querySelectorAll(".gallery-grid img");
    const lightbox = document.getElementById("galleryLightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const closeLightboxBtn = document.getElementById("closeLightboxBtn");

    if (galleryImages.length > 0 && lightbox) {
        galleryImages.forEach(function (img) {
            img.addEventListener("mouseover", function () {
                img.classList.add("img-hover");
            });

            img.addEventListener("mouseout", function () {
                img.classList.remove("img-hover");
            });

            img.addEventListener("click", function () {
                lightboxImg.src = img.src;
                lightboxCaption.textContent = img.alt;
                lightbox.classList.add("open");
            });
        });

        closeLightboxBtn.addEventListener("click", function () {
            lightbox.classList.remove("open");
        });

        lightbox.addEventListener("click", function (event) {
            if (event.target === lightbox) {
                lightbox.classList.remove("open");
            }
        });
    }

    // 6. Students Corner Interactive Sections (students.html)
    const cornerLinks = document.querySelectorAll(".corner-link");
    const cornerDisplay = document.getElementById("studentCornerInfo");

    if (cornerLinks.length > 0 && cornerDisplay) {
        const cornerData = {
            clubs: "<h3>Clubs & Societies</h3><p>GCET Jammu has active Coding Club, Robotics Society, NSS Unit, and Cultural Club open to all semesters.</p>",
            events: "<h3>Upcoming Events</h3><p>Annual Technical Fest, Hackathon, and Sports Meet are organized every academic session.</p>",
            achievements: "<h3>Student Achievements</h3><p>GCET Jammu students regularly win state and national hackathons, coding contests, and engineering exhibitions.</p>",
            notice: "<h3>Student Notice</h3><p>Mid-term examinations and lab assessments are scheduled as per the academic calendar. Check the Student Portal for details.</p>"
        };

        cornerLinks.forEach(function (link) {
            link.addEventListener("click", function (event) {
                event.preventDefault();
                const key = link.getAttribute("data-section");
                cornerDisplay.innerHTML = cornerData[key];
                cornerDisplay.style.display = "block";
            });
        });
    }

    // 7. Contact Page Help Button
    const helpBtn = document.getElementById("contactHelpBtn");
    const helpInfo = document.getElementById("contactHelpInfo");
    if (helpBtn && helpInfo) {
        helpBtn.addEventListener("click", function () {
            helpInfo.classList.toggle("visible");
        });
    }

    // 8. Back to Top Button
    const backToTopBtn = document.getElementById("backToTop");
    if (backToTopBtn) {
        window.addEventListener("scroll", function () {
            backToTopBtn.style.display = window.scrollY > 150 ? "block" : "none";
        });

        backToTopBtn.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
});
