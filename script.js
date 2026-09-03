(function () {
  "use strict";

  // Mobile menu toggle
  var toggle = document.getElementById("menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");

  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      var isOpen = mobileNav.classList.toggle("open");
      toggle.classList.toggle("is-active", isOpen);
      document.body.classList.toggle("nav-open", isOpen);
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.classList.remove("open");
        toggle.classList.remove("is-active");
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Dark Mode
  var themeToggle = document.getElementById("theme-toggle");
  var body = document.body;

  function setTheme(isDark) {
    body.classList.toggle("dark-mode", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }

  // Apply saved theme
  var savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
    setTheme(true);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      setTheme(body.classList.contains("dark-mode") ? false : true);
    });
  }

  // Practora "View project story" toggle
  var storyToggle = document.getElementById("story-toggle");
  var story = document.getElementById("practora-story");

  if (storyToggle && story) {
    storyToggle.addEventListener("click", function () {
      var isOpen = story.classList.toggle("open");
      story.hidden = false;
      storyToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      storyToggle.textContent = isOpen ? "Hide project story" : "View project story";

      if (isOpen) {
        setTimeout(function () {
          story.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, 180);
      } else {
        setTimeout(function () {
          story.hidden = true;
        }, 450);
      }
    });
  }

  // Active nav link on scroll (Robust Scroll Spy)
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));
  var targets = navLinks.map(function (link) {
    var href = link.getAttribute("href");
    return document.querySelector(href);
  }).filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (link) {
      var match = link.getAttribute("href") === "#" + id;
      link.classList.toggle("active", match);
    });
  }

  if ("IntersectionObserver" in window && targets.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-25% 0px -65% 0px",
        threshold: 0
      }
    );
    targets.forEach(function (target) {
      observer.observe(target);
    });
  }
})();
