document.addEventListener("DOMContentLoaded", function () {
  const toggleBtn = document.getElementById("theme-toggle");
  const printBtn = document.getElementById("print-btn");

  // 1. Load Saved Theme Safely
  try {
    if (localStorage.getItem("theme") === "dark") {
      document.body.classList.add("dark-mode");
      if (toggleBtn) toggleBtn.textContent = "☀️ Light Mode";
    }
  } catch (e) {}

  // 2. Toggle Dark / Light Mode
  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      document.body.classList.toggle("dark-mode");
      const isDark = document.body.classList.contains("dark-mode");
      toggleBtn.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";

      try {
        localStorage.setItem("theme", isDark ? "dark" : "light");
      } catch (e) {}
    });
  }

  // 3. Print Button
  if (printBtn) {
    printBtn.addEventListener("click", function () {
      window.print();
    });
  }

  // 4. Typing Effect on Home Page
  const typingEl = document.getElementById("typing-text");
  if (typingEl) {
    const roles = [
      "B.E. Computer Science Undergrad",
      "Aspiring Software Developer",
      "Java & Web Technology Enthusiast"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
      const currentRole = roles[roleIndex];
      typingEl.textContent = currentRole.substring(0, charIndex);

      if (!isDeleting && charIndex < currentRole.length) {
        charIndex++;
        setTimeout(typeEffect, 80);
      } else if (isDeleting && charIndex > 0) {
        charIndex--;
        setTimeout(typeEffect, 45);
      } else {
        isDeleting = !isDeleting;
        if (!isDeleting) roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeEffect, isDeleting ? 1200 : 400);
      }
    }
    typeEffect();
  }

  // 5. Animate Skill Progress Bars on Resume Page
  const bars = document.querySelectorAll(".progress-fill");
  if (bars.length > 0) {
    setTimeout(() => {
      bars.forEach((bar) => {
        bar.style.width = bar.getAttribute("data-level") + "%";
      });
    }, 200);
  }
});